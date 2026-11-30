import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    year: {
      type: Number,
      required: [true, "Vehicle year is required"],
      min: [1886, "Invaild vehicle year"],
      max: [2100, "Invalid vehicle year"],
    },

    make: {
      type: String,
      required: [true, "Vehicle make is required"],
      trim: true,
    },

    trim: {
      type: String,
      trim: true,
      default: "",
    },

    vin: {
      type: String,
      trim: true,
      uppercase: true,
      sparse: true,
      unique: true,
      default: undefined,
    },
    priceCents: {
      type: Number,
      required: [true, "Vehicle price is required"],
      min: [0, "Price cannot be negative"],
      validate: {
        validator: Number.isInteger,
        message: "Price must be storedd as integer cents",
      },
    },

    model: {
      type: String,
      required: [true, "Vehicle model is required"],
      trim: true,
    },

    mileage: {
      type: Number,
      required: [true, "Vehicle mileage is required"],
      min: [0, "Mileage cannot be negative"],
      validate: {
        validator: Number.isInteger,
        message: "Mileage must be a whole number",
      },
    },

    condition: {
      type: String,
      required: true,
      enum: ["new", "used"],
      default: "used",
    },

    bodyStyle: {
      type: String,
      required: [true, "Body style is required"],
      trim: true,
    },

    transmission: {
      type: String,
      required: [true, "Transmission is required"],
      trim: true,
    },

    fuelType: {
      type: String,
      required: [true, "Fuel type is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Vehicle description is required"],
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },

    imageUrl: {
      type: String,
      required: [true, "Vehicle image URL is required"],
      trim: true,
    },

    status: {
      type: String,
      enum: ["available", "reserved"],
      default: "available",
    },
  },
  {
    timestamps: true,
  },
);

// Build a vehicle-specific image URL using CarImagesAPI.
function getVehicleImageUrl(vehicle) {
  const apiKey = process.env.CAR_IMAGES_API_KEY;

  if (!apiKey) {
    throw new Error("CAR_IMAGES_API_KEY is missing from server/.env");
  }

  const imageUrl = new URL("https://carimagesapi.com/image");

  // Match the image using the vehicle's actual database information.
  imageUrl.searchParams.set("make", vehicle.make);
  imageUrl.searchParams.set("model", vehicle.model);
  imageUrl.searchParams.set("year", String(vehicle.year));

  // Request a large front three-quarter image.
  imageUrl.searchParams.set("width", "1200");
  imageUrl.searchParams.set("view", "front34");
  imageUrl.searchParams.set("format", "webp");

  // Authenticate using the provider's public image URL key.
  imageUrl.searchParams.set("key", apiKey);

  return imageUrl.toString();
}

vehicleSchema.index({
  make: "text",
  model: "text",
});

const Vehicle = mongoose.model("Vehicle", vehicleSchema);

export default Vehicle;
