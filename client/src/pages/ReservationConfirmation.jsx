import { Link, useLocation } from "react-router-dom";
import { CheckCircle, Car, Calendar, User, ArrowRight } from "lucide-react";
import "./ReservationConfirmation.css";

function ReservationConfirmation() {
  // Retrieve reservation information passed from the reservation form.
  const location = useLocation();

  // Get reservation data from React Router state.
  const reservation = location.state?.reservation;

  // Display a message if someone visits this page without submitting a reservation.
  if (!reservation) {
    return (
      <main className="confirmation-page">
        <div className="confirmation-container">
          <h1>No Reservation Found</h1>

          <p>
            You need to complete a reservation before viewing the confirmation
            page.
          </p>

          <Link to="/vehicles" className="confirmation-button">
            Browse Vehicles
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="confirmation-page">
      <div className="confirmation-container">
        {/* Success message */}
        <div className="confirmation-success">
          <CheckCircle size={65} />
        </div>

        <span className="confirmation-label">RESERVATION RECEIVED</span>

        <h1>Thank You!</h1>

        <h2>Your Reservation Has Been Submitted.</h2>

        <p className="confirmation-description">
          Your reservation information has been received. Please keep the
          details below for your records.
        </p>

        {/* Reservation details */}
        <div className="reservation-details">
          <div className="reservation-detail">
            <Car size={22} />

            <div>
              <span>Vehicle</span>
              <strong>{reservation.vehicleName || "Vehicle"}</strong>
            </div>
          </div>

          <div className="reservation-detail">
            <User size={22} />

            <div>
              <span>Customer</span>
              <strong>{reservation.customerName || "Not provided"}</strong>
            </div>
          </div>

          <div className="reservation-detail">
            <Calendar size={22} />

            <div>
              <span>Reservation Date</span>
              <strong>{reservation.date || "Not provided"}</strong>
            </div>
          </div>
        </div>

        {/* Return to inventory */}
        <Link to="/vehicles" className="confirmation-button">
          Continue Browsing
          <ArrowRight size={18} />
        </Link>
        <strong>
          {reservation.status === "pending"
            ? "Reservation request submitted"
            : reservation.status}
        </strong>
        <p className="confirmation-note">Thank you for choosing AutoMarket.</p>
      </div>
    </main>
  );
}

export default ReservationConfirmation;
