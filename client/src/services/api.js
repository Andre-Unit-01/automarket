import axios from "axios";

//The address of our Express API use localhost:5000

const API_BASE_URL = "http://localhost/api/v1";

//Create an Axios instance.
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

//sends a VIN to our Express backend for decodingexport async function decodeVehicleVin(vin){
export async function decodeVehicleVin(vin) {
  try {
    //Sends a POST request with the VIN inside the request body.
    const response = await api.post("/vehicles/decode-vin", {
      vin,
    });

    // Return the data sent back by Express
    return response.data;
  } catch (error) {
    //Get the error message returned by our backend, if avaliable.
    const message =
      error.response?.data?.error?.message ||
      (error.request
        ? "Could not connect to the server. Check that your backend is running"
        : error.message || "Something went wrong");

    //Pass the error to the component that called this function
    throw new Error(message);
  }
}

export default api;
