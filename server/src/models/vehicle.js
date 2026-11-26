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

vehicleSchema.index({
  make: "text",
  model: "text",
});

const Vehicle = mongoose.model("Vehicle", vehicleSchema);

export default Vehicle;
