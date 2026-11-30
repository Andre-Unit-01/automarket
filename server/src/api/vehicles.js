import { Router } from "express";
import mongoose from "mongoose";
import Vehicle from "../models/vehicle.js";
import { decodeVin } from "../services/nhtsa.js";

const router = Router();

router.post("/decode-vin", async (req, res, next) => {
  try {
    // Check what Express received from the request.
    console.log("Request Content-Type:", req.headers["content-type"]);
    console.log("Parsed Request Body:", req.body);

    // Safely extract the VIN.
    const { vin } = req.body || {};

    // Make sure the VIN is a string.
    if (typeof vin !== "string") {
      return res.status(400).json({
        success: false,
        error: {
          message: "VIN must be provided as a string.",
        },
      });
    }

    //Remove accidental spaces and covert to uppercase.
    const cleanVin = vin.trim().toUpperCase();

    //A standard Vin must contain exactly 17 characters
    if (cleanVin.length !== 17) {
      return res.status(400).json({
        success: false,
        error: {
          message: "VIN must contain exactly 17 characters.",
        },
      });
    }

    //Standard VINs cannot contain I, O or Q
    const invalidCharacters = ["I", "O", "Q"];

    const hasInvalidCharacters = [...cleanVin].some((character) => {
      return (
        !(
          (character >= "A" && character <= "Z") ||
          (character >= "0" && character <= "9")
        ) || invalidCharacters.includes(character)
      );
    });

    if (hasInvalidCharacters) {
      return res.status(400).json({
        success: false,
        error: {
          message: "VIN contains invalid characters.",
        },
      });
    }

    //Send the validated VIN to the NHTSA
    const vehicle = await decodeVin(cleanVin);

    //Send the decoded vehicle information back the client
    return res.status(200).json({
      success: true,
      message: "VIN decoded successfully",
      data: vehicle,
    });
  } catch (error) {
    //Handle errors returned by the NHTSA service.
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        success: false,
        error: {
          message: error.message,
        },
      });
    }
    //Pass unexpected errors to Express error handling.
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const { search, make, minPrice, maxPrice, sort } = req.query;

    const filter = {
      status: "available",
    };

    // Build search and make expressions
    const expressions = [];

    // Validate and build search expression
    if (search !== undefined) {
      if (typeof search !== "string" || !search.trim()) {
        return res.status(400).json({
          success: false,
          error: {
            message: "Search must be a non-empty string.",
          },
        });
      }

      const searchTerm = search.trim().toLowerCase();

      expressions.push({
        $or: [
          {
            $gte: [
              {
                $indexOfCP: [{ $toLower: "$make" }, searchTerm],
              },
              0,
            ],
          },
          {
            $gte: [
              {
                $indexOfCP: [{ $toLower: "$model" }, searchTerm],
              },
              0,
            ],
          },
        ],
      });
    }

    // Validate and build make expression
    if (make !== undefined) {
      if (typeof make !== "string" || !make.trim()) {
        return res.status(400).json({
          success: false,
          error: {
            message: "Make must be a non-empty string.",
          },
        });
      }

      expressions.push({
        $eq: [{ $toLower: "$make" }, make.trim().toLowerCase()],
      });
    }

    // Apply search and make expressions
    if (expressions.length > 0) {
      filter.$expr = {
        $and: expressions,
      };
    }

    // Validate minimum price
    if (minPrice !== undefined) {
      const minimum = Number(minPrice);

      if (!Number.isFinite(minimum) || minimum < 0) {
        return res.status(400).json({
          success: false,
          error: {
            message: "Minimum price must be a valid non-negative number.",
          },
        });
      }

      filter.priceCents = {
        ...filter.priceCents,
        $gte: Math.round(minimum * 100),
      };
    }

    // Validate maximum price
    if (maxPrice !== undefined) {
      const maximum = Number(maxPrice);

      if (!Number.isFinite(maximum) || maximum < 0) {
        return res.status(400).json({
          success: false,
          error: {
            message: "Maximum price must be a valid non-negative number.",
          },
        });
      }

      filter.priceCents = {
        ...filter.priceCents,
        $lte: Math.round(maximum * 100),
      };
    }

    // Validate price range
    if (
      filter.priceCents?.$gte !== undefined &&
      filter.priceCents?.$lte !== undefined &&
      filter.priceCents.$gte > filter.priceCents.$lte
    ) {
      return res.status(400).json({
        success: false,
        error: {
          message: "Minimum price cannot exceed maximum price.",
        },
      });
    }

    // Validate sorting
    const sortOptions = {
      price_asc: { priceCents: 1 },
      price_desc: { priceCents: -1 },
    };

    if (sort !== undefined && !Object.hasOwn(sortOptions, sort)) {
      return res.status(400).json({
        success: false,
        error: {
          message: "Sort must be price_asc or price_desc.",
        },
      });
    }

    const sortOrder = sortOptions[sort] || { createdAt: -1 };

    // Retrieve vehicles
    const vehicles = await Vehicle.find(filter).sort(sortOrder);

    // Temporarily inspect the image URLs returned by MongoDB.
    console.log(
      "Vehicle image URLs:",
      vehicles.map((vehicle) => ({
        make: vehicle.make,
        model: vehicle.model,
        imageUrl: vehicle.imageUrl,
      })),
    );

    return res.status(200).json({
      success: true,
      count: vehicles.length,
      data: vehicles,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/vehicles/:id
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId without regex
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        success: false,
        error: {
          message: "Invalid vehicle ID.",
        },
      });
    }

    // Find vehicle by ID
    const vehicle = await Vehicle.findOne({
      _id: id,
      status: "available",
    });

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        error: {
          message: "Vehicle not found.",
        },
      });
    }

    return res.status(200).json({
      success: true,
      data: vehicle,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
