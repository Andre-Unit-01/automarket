import axios from "axios";

// NHTSA API base URL.
const NHTSA_URL = "https://vpic.nhtsa.dot.gov/api/vehicles";

// Create an Axios instance with a 10-second timeout.
const nhtsaClient = axios.create({
  baseURL: NHTSA_URL,
  timeout: 10000,
});

// Convert empty or unavailable values into null.
function normalize(value) {
  if (
    value === undefined ||
    value === null ||
    String(value).trim() === "" ||
    String(value).trim().toLowerCase() === "not applicable"
  ) {
    return null;
  }

  return String(value).trim();
}

// Decode a vehicle identification number.
export async function decodeVin(vin) {
  try {
    // Request decoded vehicle information from NHTSA.
    const response = await nhtsaClient.get(
      `/DecodeVinValuesExtended/${encodeURIComponent(vin)}`,
      {
        params: {
          format: "json",
        },
      },
    );

    // Extract the first decoded vehicle.
    const vehicle = response.data?.Results?.[0];

    // Make sure NHTSA returned vehicle information.
    if (!vehicle) {
      const error = new Error("NHTSA returned no vehicle information.");

      error.statusCode = 502;
      throw error;
    }

    // Extract NHTSA decoding errors.
    const errorCodes = String(vehicle.ErrorCode || "0")
      .split(",")
      .map((code) => code.trim());

    // Code 0 means clean decoding.
    // Code 1 indicates a check-digit issue but may still decode.
    const invalidCodes = errorCodes.filter(
      (code) => !["0", "1"].includes(code),
    );

    if (invalidCodes.length > 0) {
      const error = new Error(
        vehicle.ErrorText || "NHTSA could not decode this VIN.",
      );

      error.statusCode = 422;
      throw error;
    }

    // Return a predictable vehicle object.
    return {
      vin,

      year: normalize(vehicle.ModelYear),

      make: normalize(vehicle.Make),

      model: normalize(vehicle.Model),

      manufacturer: normalize(vehicle.Manufacturer),

      bodyClass: normalize(vehicle.BodyClass),

      vehicleType: normalize(vehicle.VehicleType),

      engine: {
        displacement: normalize(vehicle.DisplacementL),
        cylinders: normalize(vehicle.EngineCylinders),
        model: normalize(vehicle.EngineModel),
        horsepower: normalize(vehicle.EngineHP),
        fuelType: normalize(vehicle.FuelTypePrimary),
      },

      source: "NHTSA",
    };
  } catch (error) {
    // Preserve errors we intentionally created.
    if (error.statusCode) {
      throw error;
    }

    // Handle request timeout.
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      const timeoutError = new Error(
        "NHTSA request timed out. Please try again.",
      );

      timeoutError.statusCode = 504;
      throw timeoutError;
    }

    // Handle an unsuccessful HTTP response.
    if (error.response) {
      const apiError = new Error(
        "NHTSA service returned an unsuccessful response.",
      );

      apiError.statusCode = 502;
      throw apiError;
    }

    // Handle connection failures.
    if (error.request) {
      const connectionError = new Error("Could not connect to NHTSA.");

      connectionError.statusCode = 502;
      throw connectionError;
    }

    // Pass unexpected programming errors upward.
    throw error;
  }
}
