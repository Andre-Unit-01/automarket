import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Car,
  Fuel,
  Gauge,
  Settings,
  AlertCircle,
} from "lucide-react";
import api from "../services/api.js";
import "./VehicleDetails.css";

// Fallback image used when a vehicle image is unavailable.
const FALLBACK_IMAGE = "/images/vehicle-placeholder.png";

// Format cents as USD currency.
function formatPrice(priceCents) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(priceCents / 100);
}

function VehicleDetails() {
  // Get the vehicle ID from the URL.
  const { id } = useParams();

  // Store the vehicle returned by the backend.
  const [vehicle, setVehicle] = useState(null);

  // Track whether the API request is running.
  const [loading, setLoading] = useState(true);

  // Store an error message if the request fails.
  const [error, setError] = useState("");

  // Retrieve vehicle information when the page loads.
  useEffect(() => {
    let active = true;

    async function fetchVehicle() {
      setLoading(true);
      setError("");

      try {
        // Request one vehicle using its MongoDB ID.
        const response = await api.get(`/vehicles/${id}`);

        // The backend returns the vehicle inside response.data.data.
        const vehicleData = response.data?.data;

        if (!response.data?.success || !vehicleData) {
          throw new Error("Vehicle information could not be found.");
        }

        if (active) {
          setVehicle(vehicleData);
        }
      } catch (requestError) {
        const message =
          requestError.response?.data?.error?.message ||
          requestError.response?.data?.message ||
          requestError.message ||
          "Unable to retrieve vehicle information.";

        if (active) {
          setError(message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchVehicle();

    // Prevent an outdated request from updating the page.
    return () => {
      active = false;
    };
  }, [id]);

  // Display loading information while the API request runs.
  if (loading) {
    return (
      <main className="vehicle-details-page">
        <div className="details-message">
          <p>Loading vehicle information...</p>
        </div>
      </main>
    );
  }

  // Display an error if the vehicle request fails.
  if (error) {
    return (
      <main className="vehicle-details-page">
        <div className="details-message">
          <AlertCircle size={40} />

          <h2>Unable to Load Vehicle</h2>

          <p>{error}</p>

          <Link to="/vehicles" className="details-button">
            <ArrowLeft size={18} />
            Back to Inventory
          </Link>
        </div>
      </main>
    );
  }

  // Display a message if no vehicle was returned.
  if (!vehicle) {
    return (
      <main className="vehicle-details-page">
        <div className="details-message">
          <h2>Vehicle Not Found</h2>

          <Link to="/vehicles" className="details-button">
            Back to Inventory
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="vehicle-details-page">
      <div className="vehicle-details-container">
        {/* Return to vehicle inventory */}
        <Link to="/vehicles" className="back-link">
          <ArrowLeft size={18} />
          Back to Inventory
        </Link>

        <div className="vehicle-details-grid">
          {/* Vehicle image */}
          <div className="details-image-container">
            <img
              src={vehicle.imageUrl || FALLBACK_IMAGE}
              alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
              className="details-image"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = FALLBACK_IMAGE;
              }}
            />
          </div>

          {/* Vehicle information */}
          <section className="details-information">
            <span className="details-condition">
              {vehicle.condition || "Vehicle"}
            </span>

            <h1>
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h1>

            {vehicle.trim && <p className="details-trim">{vehicle.trim}</p>}

            <p className="details-price">{formatPrice(vehicle.priceCents)}</p>

            <p className="details-description">{vehicle.description}</p>

            {/* Vehicle specifications */}
            <div className="specifications">
              <div className="specification">
                <Gauge size={22} />

                <div>
                  <span>Mileage</span>
                  <strong>
                    {Number(vehicle.mileage).toLocaleString("en-US")} miles
                  </strong>
                </div>
              </div>

              <div className="specification">
                <Car size={22} />

                <div>
                  <span>Body Style</span>
                  <strong>{vehicle.bodyStyle}</strong>
                </div>
              </div>

              <div className="specification">
                <Settings size={22} />

                <div>
                  <span>Transmission</span>
                  <strong>{vehicle.transmission}</strong>
                </div>
              </div>

              <div className="specification">
                <Fuel size={22} />

                <div>
                  <span>Fuel Type</span>
                  <strong>{vehicle.fuelType}</strong>
                </div>
              </div>

              <div className="specification">
                <Calendar size={22} />

                <div>
                  <span>Year</span>
                  <strong>{vehicle.year}</strong>
                </div>
              </div>
            </div>

            {/* Reserve this vehicle */}
            {vehicle.status === "available" ? (
              <Link
                to={`/reservation/${vehicle._id}`}
                className="reserve-button"
              >
                Reserve This Vehicle
              </Link>
            ) : (
              <p className="unavailable-message">
                This vehicle is currently unavailable.
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default VehicleDetails;
