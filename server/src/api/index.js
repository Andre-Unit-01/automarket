import express from "express";
import vehicleRouter from "./vehicles.js";
const router = express.Router();

//API Health check
router.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Automarket API is running",
    timestamp: new Date().toISOString(),
  });
});

//Vehicle Routes
router.use("/vehicles", vehicleRouter);

export default router;
