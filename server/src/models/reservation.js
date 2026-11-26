import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: [true, "A vehicle must be selected"],
    },

    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
      maxlength: [100, "Customer name cannot exceed 100 characters"],
    },

    customerEmail: {
      type: String,
      required: [true, "Customer email is required"],
      trim: true,
      lowercase: true,
      validate: {
        validator(value) {
          return value.includes("@") && value.includes(".");
        },
        message: "Please provide a valid email address",
      },
    },
    customerPhone: {
      type: String,
      required: [true, "Customer phone number is required"],
      trim: true,
    },

    customerMessage: {
      type: String,
      trim: true,
      maxlength: [1000, "Message cannot exceed 1000 characters"],
      default: "",
    },

    priceCents: {
      type: Number,
      required: [true, "Reservation price snapshot is required"],
      min: [0, "Price cannot be negative"],
      validate: {
        validator: Number.isInteger,
        message: "Price must be stored as integer cents",
      },
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "cancelled"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

const Reservation = monogoose.model("Reservation", reservationSchema);

export default Reservation;
