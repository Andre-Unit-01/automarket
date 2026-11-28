import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
  {
    // Reference to the vehicle being reserved.
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: [true, "A vehicle must be selected"],
    },

    // Customer's full name.
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
      maxlength: [100, "Customer name cannot exceed 100 characters"],
    },

    // Customer's email address.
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

    // Customer's phone number.
    customerPhone: {
      type: String,
      required: [true, "Customer phone number is required"],
      trim: true,
    },

    // Requested reservation date.
    reservationDate: {
      type: String,
      required: [true, "Reservation date is required"],
    },

    // Optional message from the customer.
    customerMessage: {
      type: String,
      trim: true,
      maxlength: [1000, "Message cannot exceed 1000 characters"],
      default: "",
    },

    // Price copied from the vehicle when the reservation is created.
    priceCents: {
      type: Number,
      required: [true, "Reservation price snapshot is required"],
      min: [0, "Price cannot be negative"],
      validate: {
        validator: Number.isInteger,
        message: "Price must be stored as integer cents",
      },
    },

    // Reservation request status.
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

// Create the Mongoose model.
const Reservation = mongoose.model("Reservation", reservationSchema);

// Export the actual model, not the schema.
export default Reservation;
