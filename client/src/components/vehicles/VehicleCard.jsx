import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./VehicleCard.css";

// Local image used when a vehicle image cannot be displayed.
const FALLBACK_IMAGE = "/vehicle-placeholder.svg";

// Convert cents into a properly formatted US dollar amount.
function formatPrice(priceCents) {
  if (!Number.isFinite(priceCents)) {
    return "Price unavailable";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(priceCents / 100);
}

// Format mileage with commas.
function formatMileage(mileage) {
  if (!Number.isFinite(mileage)) {
    return "Mileage unavailable";
  }

  return `${new Intl.NumberFormat("en-US").format(mileage)} miles`;
}

function VehicleCard({ vehicle }) {
  const [imageFailed, setImageFailed] = useState(false);

  // Reset the image error when a different vehicle is displayed.
  useEffect(() => {
    setImageFailed(false);
  }, [vehicle._id, vehicle.imageUrl]);

  // Use the fallback image if the original image is missing or broken.
  const imageSource =
    imageFailed || !vehicle.imageUrl ? FALLBACK_IMAGE : vehicle.imageUrl;

  return (
    <article className="vehicle-card">
      <div className="vehicle-card-image">
        <img
          src={imageSource}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />

        <span className="vehicle-condition">{vehicle.condition || "Used"}</span>
      </div>

      <div className="vehicle-card-content">
        <p className="vehicle-card-year">
          {vehicle.year || "Year unavailable"}
        </p>

        <h2>
          {vehicle.make} {vehicle.model}
        </h2>

        {vehicle.trim && <p className="vehicle-card-trim">{vehicle.trim}</p>}

        <div className="vehicle-card-details">
          <span>{formatMileage(vehicle.mileage)}</span>
          <span>{vehicle.bodyStyle || "Body style unavailable"}</span>
        </div>

        <div className="vehicle-card-bottom">
          <strong className="vehicle-card-price">
            {formatPrice(vehicle.priceCents)}
          </strong>

          <Link
            to={`/vehicles/${encodeURIComponent(vehicle._id)}`}
            className="vehicle-card-link"
          >
            View Details
          </Link>

          {vehicle.status === "available" && (
            <Link to={`/reservation/${vehicle._id}`}>Reserve This Vehicle</Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default VehicleCard;
