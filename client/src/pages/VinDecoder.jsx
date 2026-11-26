import { useState } from "react";
import { decodeVehicleVin } from "../services/api.js";
import "../../public/VinDecoder.css";

//Letters that are not allowed in standard VINs.
const invalidCharacters = ["I", "O", "Q"];

function getVinError(vin) {
  //Make sure the VIN contains exactly 17 characters.
  if (vin.length !== 17) {
    return "A Vin must contain exactly 17 characters";
  }
  //Check every character in the VIN
  const hasInvalidCharacters = [...vin].some((character) => {
    return (
      !(
        (character >= "A" && character <= "Z") ||
        (character >= "0" && character <= "9")
      ) || invalidCharacters.includes(character)
    );
  });

  if (hasInvalidCharacters) {
    return "VIN contains invalid characters. I, O, and Q are not allowed";
  }

  //An empty string means the VIN passed these checks.
  return "";
}

function VinDecoder() {
  //Store the VIN entered by the user.
  const [vin, setVin] = useState("");

  //Store the vehicle information returned by our backend;
  const [vehicle, setVehicle] = useState("");

  //Track whether the VIN is currently being decoded.
  const [error, setError] = useState("");

  //Track wether the VIN is currently being decoded.
  const [loading, setLoading] = useState(false);

  //Handle changes to the VIN input.
  function handleVinChange(event) {
    //Covert the entered VIN to uppercase
    const value = event.target.value.toUpperCase();

    setVin(value);

    //Clear old results and errors when the user changes the VIN.
    setVehicle(null);
    setError("");
  }

  //Handle the form submission
  async function handleSubmit(event) {
    //Prevent the browser from refreshing the page.
    event.preventDefault();

    //Clean up the VIN before sending it.
    const cleanVin = vin.trim().toUpperCase();

    //Validate the VIN before making an API request.
    const validationError = getVinError(cleanVin);

    if (validationError) {
      setError(validationError);
      setVehicle(null);
      return;
    }

    try {
      //Show the loading message.
      setLoading(true);

      //Clear previous errors and results
      setError("");
      setVehicle(null);

      //Sends the VIN to our Express backend
      const response = await decodeVehicleVin(cleanVin);

      //Make sure the server returned the expected information.
      if (!response.success || !response.data) {
        throw new Error("The server return an unexpected response");
      }

      //Save the decoded vehicle information.
      //React will automatically update the interface,
      setVehicle(response.data);
    } catch (error) {
      //Dispaly the error message to the user.
      setError(error.message);
    } finally {
      //Stop displaying the loading message.
      setLoading(false);
    }
  }

  //Prepare the vehicle information for display.
  const vehicleFields = vehicle
    ? [
        { label: "VIN", value: vehicle.vin },
        { label: "Model Year", value: vehicle.year },
        { label: "Make", value: vehicle.make },
        { label: "Model", value: vehicle.model },
        { label: "Manufacturer", value: vehicle.manufacturer },
        { label: "Body Class", value: vehicle.bodyClass },
        { label: "Vehicle Type", value: vehicle.vehicleType },
        {
          label: "Engine Displacement",
          value: vehicle.engine?.displacement,
        },
        {
          label: "Engine Cylinders",
          value: vehicle.engine?.cylinders,
        },
        {
          label: "Engine Model",
          value: vehicle.engine?.model,
        },
        {
          label: "Horsepower",
          value: vehicle.engine?.horsepower,
        },
        {
          label: "Fuel Type",
          value: vehicle.engine?.fuelType,
        },
      ]
    : [];

  return (
    <main className="vin-page">
      <section className="vin-card">
        {/* Page heading */}
        <div className="vin-heading">
          <p className="vin-eyebrow">AUTOMARKET</p>
          <h1>VIN Decoder</h1>
          <p>
            Enter a vehicle identification number to retrieve vehicle
            information from the NHTSA database.
          </p>
        </div>

        {/* VIN input form */}
        <form onSubmit={handleSubmit} className="vin-form">
          <label htmlFor="vin">Vehicle Identification Number</label>

          <input
            id="vin"
            name="vin"
            type="text"
            value={vin}
            onChange={handleVinChange}
            placeholder="Example: 1HGCM82633A004352"
            maxLength={17}
            autoComplete="off"
            spellCheck={false}
            disabled={loading}
            className="vin-input"
          />

          <p className="vin-hint">
            Enter 17 characters. Letters I, O, and Q are not permitted.
          </p>

          {/* Display an error when validation or decoding fails. */}
          {error && (
            <div className="vin-error" role="alert">
              {error}
            </div>
          )}

          {/* Submit the VIN to our backend. */}
          <button
            type="submit"
            disabled={loading || !vin.trim()}
            className="vin-button"
          >
            {loading ? "Decoding VIN..." : "Decode VIN"}
          </button>
        </form>

        {/* Display vehicle information after successful decoding. */}
        {vehicle && (
          <section className="vin-results">
            <div className="vin-results-heading">
              <div>
                <p className="vin-eyebrow">DECODE COMPLETE</p>
                <h2>Vehicle Information</h2>
              </div>
              <span className="vin-source">NHTSA</span>
            </div>

            <div className="vin-results-grid">
              {vehicleFields.map((field) => (
                <div className="vin-result-field" key={field.label}>
                  <span>{field.label}</span>

                  <strong>{field.value ?? "Not provided by NHTSA"}</strong>
                </div>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default VinDecoder;
