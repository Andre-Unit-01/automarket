import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle,
  Car,
  Calendar,
  Receipt,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

import api from "../services/api.js";
import "./ReservationConfirmation.css";

// Format cents as USD currency.
function formatPrice(priceCents) {
  if (typeof priceCents !== "number") {
    return "Not available";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(priceCents / 100);
}

// Format a YYYY-MM-DD date without changing the calendar day.
function formatDate(dateString) {
  if (!dateString || typeof dateString !== "string") {
    return "Not provided";
  }

  const parts = dateString.split("-");

  if (parts.length !== 3) {
    return dateString;
  }

  const [year, month, day] = parts.map(Number);

  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function ReservationConfirmation() {
  // Get the reservation ID from the URL.
  const { id } = useParams();

  // Store the reservation returned by Express.
  const [reservation, setReservation] = useState(null);

  // Track whether the API request is running.
  const [loading, setLoading] = useState(true);

  // Store an error if the reservation cannot be retrieved.
  const [error, setError] = useState("");

  // Retrieve the saved reservation when the page loads.
  useEffect(() => {
    let active = true;

    async function fetchReservation() {
      setLoading(true);
      setError("");

      try {
        // Request the saved reservation using its MongoDB ID.
        const response = await api.get(
          `/reservations/${encodeURIComponent(id)}`,
        );

        const reservationData = response.data?.data;

        if (!response.data?.success || !reservationData) {
          throw new Error("Reservation information could not be found.");
        }

        if (active) {
          setReservation(reservationData);
        }
      } catch (requestError) {
        const message =
          requestError.response?.data?.error?.message ||
          requestError.response?.data?.message ||
          requestError.message ||
          "Unable to retrieve reservation information.";

        if (active) {
          setError(message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchReservation();

    // Prevent an outdated request from updating the page.
    return () => {
      active = false;
    };
  }, [id]);

  // Display a loading message while retrieving the reservation.
  if (loading) {
    return (
      <main className="confirmation-page">
        <div className="confirmation-container">
          <p>Loading your reservation confirmation...</p>
        </div>
      </main>
    );
  }

  // Display an error if the reservation could not be retrieved.
  if (error) {
    return (
      <main className="confirmation-page">
        <div className="confirmation-container">
          <AlertCircle size={55} />

          <h1>Unable to Load Reservation</h1>

          <p>{error}</p>

          <Link to="/vehicles" className="confirmation-button">
            Browse Vehicles
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  // Safely build the vehicle name from the populated vehicle data.
  const vehicleName = [
    reservation.vehicle?.year,
    reservation.vehicle?.make,
    reservation.vehicle?.model,
    reservation.vehicle?.trim,
  ]
    .filter(Boolean)
    .join(" ");

  // Display the reservation status.
  const statusMessage =
    reservation.status === "pending"
      ? "Reservation request submitted"
      : reservation.status;

  return (
    <main className="confirmation-page">
      <div className="confirmation-container">
        {/* Success message */}
        <div className="confirmation-success">
          <CheckCircle size={65} />
        </div>

        <span className="confirmation-label">RESERVATION RECEIVED</span>

        <h1>Thank You!</h1>

        <h2>Your Reservation Request Has Been Submitted.</h2>

        <p className="confirmation-description">
          Your reservation information has been saved. Keep the confirmation
          details below for your records.
        </p>

        {/* Saved reservation details */}
        <div className="reservation-details">
          <div className="reservation-detail">
            <Car size={22} />

            <div>
              <span>Vehicle</span>
              <strong>{vehicleName || "Vehicle details unavailable"}</strong>
            </div>
          </div>

          <div className="reservation-detail">
            <Calendar size={22} />

            <div>
              <span>Reservation Date</span>
              <strong>{formatDate(reservation.reservationDate)}</strong>
            </div>
          </div>

          <div className="reservation-detail">
            <Receipt size={22} />

            <div>
              <span>Reservation ID</span>
              <strong>{reservation.reservationId}</strong>
            </div>
          </div>

          <div className="reservation-detail">
            <Receipt size={22} />

            <div>
              <span>Vehicle Price</span>
              <strong>{formatPrice(reservation.priceCents)}</strong>
            </div>
          </div>
        </div>

        {/* Reservation status */}
        <strong>{statusMessage}</strong>

        <p className="confirmation-description">
          This is a reservation request, not a completed vehicle purchase or
          transfer of ownership.
        </p>

        {/* Return to inventory */}
        <Link to="/vehicles" className="confirmation-button">
          Continue Browsing
          <ArrowRight size={18} />
        </Link>

        <p className="confirmation-note">Thank you for choosing AutoMarket.</p>
      </div>
    </main>
  );
}

export default ReservationConfirmation;
