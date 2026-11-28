import { Router } from "express";
import mongoose from "mongoose";

import Vehicle from "../models/vehicle.js";
import Reservation from "../models/reservation.js";

const router = Router();

// Temporary diagnostic: verify that Reservation is a Mongoose model.
console.log("Reservation model diagnostic:", {
  modelName: Reservation?.modelName,
  create: typeof Reservation?.create,
  findById: typeof Reservation?.findById,
});

// Check that an email has a basic valid structure.
// This is application-level validation, not a complete RFC email parser.
function isValidEmail(email) {
  const atIndex = email.indexOf("@");

  // An email must contain exactly one @ character.
  if (atIndex <= 0 || atIndex !== email.lastIndexOf("@")) {
    return false;
  }

  // Reject whitespace anywhere in the email.
  const containsWhitespace = email
    .split("")
    .some((character) => character.trim() === "");

  if (containsWhitespace) {
    return false;
  }

  const domain = email.slice(atIndex + 1);
  const dotIndex = domain.lastIndexOf(".");

  // The domain must contain text before and after its final dot.
  return dotIndex > 0 && dotIndex < domain.length - 1;
}

// Check that a phone number contains 7–15 digits.
// Common phone formatting characters are allowed.
function isValidPhone(phone) {
  let digitCount = 0;

  for (const character of phone) {
    if (character >= "0" && character <= "9") {
      digitCount++;
      continue;
    }

    if (!"+-(). ".includes(character)) {
      return false;
    }
  }

  return digitCount >= 7 && digitCount <= 15;
}

// Check that a date is a real calendar date in YYYY-MM-DD format.
function isValidDateOnly(value) {
  if (typeof value !== "string" || value.length !== 10) {
    return false;
  }

  const parts = value.split("-");

  if (
    parts.length !== 3 ||
    parts[0].length !== 4 ||
    parts[1].length !== 2 ||
    parts[2].length !== 2
  ) {
    return false;
  }

  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);

  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    year < 1900
  ) {
    return false;
  }

  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  return (
    parsedDate.getUTCFullYear() === year &&
    parsedDate.getUTCMonth() === month - 1 &&
    parsedDate.getUTCDate() === day
  );
}

// POST /api/v1/reservations
// Submit a reservation request for an available vehicle.
router.post("/", async (req, res, next) => {
  try {
    // Safely read the information sent by React.
    const body =
      req.body && typeof req.body === "object" && !Array.isArray(req.body)
        ? req.body
        : {};

    const { vehicleId, customerName, email, phone, date } = body;

    // ----------------------------------------
    // 1. VALIDATE VEHICLE ID
    // ----------------------------------------

    if (
      typeof vehicleId !== "string" ||
      !mongoose.isObjectIdOrHexString(vehicleId)
    ) {
      return res.status(400).json({
        success: false,
        error: {
          message: "A valid vehicle ID is required.",
        },
      });
    }

    // ----------------------------------------
    // 2. VALIDATE CUSTOMER NAME
    // ----------------------------------------

    if (
      typeof customerName !== "string" ||
      !customerName.trim() ||
      customerName.trim().length > 100
    ) {
      return res.status(400).json({
        success: false,
        error: {
          message: "Enter a valid customer name.",
        },
      });
    }

    // ----------------------------------------
    // 3. VALIDATE EMAIL
    // ----------------------------------------

    if (
      typeof email !== "string" ||
      email.trim().length > 254 ||
      !isValidEmail(email.trim())
    ) {
      return res.status(400).json({
        success: false,
        error: {
          message: "Enter a valid email address.",
        },
      });
    }

    // ----------------------------------------
    // 4. VALIDATE PHONE
    // ----------------------------------------

    if (
      typeof phone !== "string" ||
      phone.trim().length > 25 ||
      !isValidPhone(phone.trim())
    ) {
      return res.status(400).json({
        success: false,
        error: {
          message: "Enter a valid phone number.",
        },
      });
    }

    // ----------------------------------------
    // 5. VALIDATE RESERVATION DATE
    // ----------------------------------------

    if (!isValidDateOnly(date)) {
      return res.status(400).json({
        success: false,
        error: {
          message: "Enter a valid reservation date.",
        },
      });
    }

    // ----------------------------------------
    // 6. FETCH VEHICLE FROM MONGODB
    // ----------------------------------------

    const vehicle = await Vehicle.findById(vehicleId);

    // Reject an ID that does not match a vehicle.
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        error: {
          message: "Vehicle not found.",
        },
      });
    }

    // Reject a vehicle that is already reserved.
    if (vehicle.status !== "available") {
      return res.status(409).json({
        success: false,
        error: {
          message: "This vehicle is no longer available.",
        },
      });
    }

    // ----------------------------------------
    // 7. ATOMICALLY RESERVE THE VEHICLE
    // ----------------------------------------

    // MongoDB updates the vehicle only if its status
    // is still "available" when this update executes.
    const reservedVehicle = await Vehicle.findOneAndUpdate(
      {
        _id: vehicleId,
        status: "available",
      },
      {
        $set: {
          status: "reserved",
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    // Another customer may have reserved the vehicle first.
    if (!reservedVehicle) {
      return res.status(409).json({
        success: false,
        error: {
          message: "This vehicle has already been reserved.",
        },
      });
    }

    // ----------------------------------------
    // 8. CREATE THE RESERVATION
    // ----------------------------------------

    let reservation;

    try {
      // These field names match your Reservation model.
      reservation = await Reservation.create({
        vehicle: reservedVehicle._id,
        customerName: customerName.trim(),
        customerEmail: email.trim().toLowerCase(),
        customerPhone: phone.trim(),
        reservationDate: date,

        // Always retrieve the price from MongoDB.
        priceCents: reservedVehicle.priceCents,

        // Your model allows pending, accepted, and cancelled.
        status: "pending",
      });
    } catch (creationError) {
      // ----------------------------------------
      // 9. RESTORE AVAILABILITY IF CREATION FAILS
      // ----------------------------------------

      try {
        const rollbackResult = await Vehicle.updateOne(
          {
            _id: reservedVehicle._id,
            status: "reserved",
          },
          {
            $set: {
              status: "available",
            },
          },
        );

        // Check whether the rollback actually succeeded.
        let availabilityRestored = rollbackResult.modifiedCount === 1;

        if (!availabilityRestored) {
          const latestVehicle = await Vehicle.findById(
            reservedVehicle._id,
          ).select("status");

          availabilityRestored = latestVehicle?.status === "available";
        }

        if (!availabilityRestored) {
          console.error(
            "Could not restore vehicle availability:",
            reservedVehicle._id,
          );

          return res.status(500).json({
            success: false,
            error: {
              message:
                "Reservation failed and vehicle availability could not be restored. Please contact support.",
            },
          });
        }
      } catch (rollbackError) {
        console.error("Vehicle rollback failed:", rollbackError);

        return res.status(500).json({
          success: false,
          error: {
            message:
              "Reservation failed and vehicle availability could not be restored. Please contact support.",
          },
        });
      }

      console.error("Reservation creation failed:", creationError);

      return res.status(500).json({
        success: false,
        error: {
          message:
            "Could not save the reservation. The vehicle is available again. Please try again.",
        },
      });
    }

    // ----------------------------------------
    // 10. RETURN A SAFE CONFIRMATION SUMMARY
    // ----------------------------------------

    return res.status(201).json({
      success: true,
      message:
        "Your reservation request has been submitted. This is not a completed vehicle purchase.",
      data: {
        reservationId: reservation._id,
        status: reservation.status,
        reservationDate: reservation.reservationDate,

        // Return vehicle details from MongoDB.
        vehicle: {
          _id: reservedVehicle._id,
          year: reservedVehicle.year,
          make: reservedVehicle.make,
          model: reservedVehicle.model,
          trim: reservedVehicle.trim || "",
        },

        // Return the saved price from the reservation.
        priceCents: reservation.priceCents,
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/reservations/:id
// Retrieve the safe confirmation summary.
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate the reservation ID.
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        success: false,
        error: {
          message: "Invalid reservation ID.",
        },
      });
    }

    // Retrieve only the information needed for confirmation.
    // Do not return customer name, email, or phone.
    const reservation = await Reservation.findById(id)
      .select("_id vehicle reservationDate priceCents status createdAt")
      .populate({
        path: "vehicle",
        select: "year make model trim",
      })
      .lean();

    if (!reservation) {
      return res.status(404).json({
        success: false,
        error: {
          message: "Reservation not found.",
        },
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        reservationId: reservation._id,
        status: reservation.status,
        reservationDate: reservation.reservationDate,
        vehicle: reservation.vehicle,
        priceCents: reservation.priceCents,
        submittedAt: reservation.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
