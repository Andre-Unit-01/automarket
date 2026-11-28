import axios from "axios";

// Get the backend URL from the Vite environment variable.
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

// Create an Axios instance.
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Retrieve vehicles from the backend.
export async function getVehicles(params = {}) {
  const response = await api.get("/vehicles", { params });
  return response.data;
}

// Retrieve one vehicle using its ID.
export async function getVehicleById(id) {
  const response = await api.get(`/vehicles/${encodeURIComponent(id)}`);

  return response.data;
}

// Send a VIN to the Express backend for decoding.
export async function decodeVehicleVin(vin) {
  try {
    // Send the VIN inside the POST request body.
    const response = await api.post("/vehicles/decode-vin", {
      vin,
    });

    // Return the data sent back by Express.
    return response.data;
  } catch (error) {
    // Get the error message returned by the backend, if available.
    const message =
      error.response?.data?.error?.message ||
      (error.request
        ? "Could not connect to the server. Check that your backend is running."
        : error.message || "Something went wrong.");

    // Pass the error message to the component.
    throw new Error(message);
  }
}

export default api;
