import express from "express";

import vehicleRouter from "./vehicles.js";
import reservationRouter from "./reservations.js";

const router = express.Router();

// API health check.
router.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Automarket API is running",
    timestamp: new Date().toISOString(),
  });
});

// Vehicle routes.
router.use("/vehicles", vehicleRouter);

// Reservation routes.
router.use("/reservations", reservationRouter);

export default router;
