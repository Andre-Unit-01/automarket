import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Calendar, User, Mail, Phone, Car } from "lucide-react";

import api from "../services/api.js";
import "./ReservationForm.css";

// Get today's date using the browser's local timezone.
function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function ReservationForm() {
  const navigate = useNavigate();

  // Get the vehicle ID from the URL.
  const { id } = useParams();

  // Store the customer's form information.
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    date: "",
  });

  // Store validation errors.
  const [errors, setErrors] = useState({});

  // Store errors returned by the backend.
  const [submitError, setSubmitError] = useState("");

  // Store the submission status.
  const [loading, setLoading] = useState(false);

  // Update form data whenever the customer types.
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    // Clear the error for the field being edited.
    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));

    setSubmitError("");
  }

  // Check that required fields have been entered.
  function validateForm() {
    const newErrors = {};

    // Make sure a vehicle ID was provided in the URL.
    if (!id) {
      newErrors.vehicle = "Please select a vehicle.";
    }

    if (!formData.customerName.trim()) {
      newErrors.customerName = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!formData.email.includes("@")) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    }

    if (!formData.date) {
      newErrors.date = "Please select a reservation date.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Handle form submission.
  async function handleSubmit(event) {
    event.preventDefault();

    setSubmitError("");

    // Stop if validation fails.
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Send the reservation information to the Express backend.
      const response = await api.post("/reservations", {
        vehicleId: id,
        customerName: formData.customerName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        date: formData.date,
      });

      // Get the reservation ID returned by Express.
      const reservationId = response.data?.data?.reservationId;

      // Make sure the backend successfully created the reservation.
      if (!response.data?.success || !reservationId) {
        throw new Error("The server did not return a reservation ID.");
      }

      // Navigate to the confirmation page using the saved reservation ID.
      navigate(
        `/reservation-confirmation/${encodeURIComponent(reservationId)}`,
      );
    } catch (error) {
      // Get the error message returned by the backend, if available.
      const message =
        error.response?.data?.error?.message ||
        error.response?.data?.message ||
        error.message ||
        "Reservation submission failed. Please try again.";

      setSubmitError(message);
    } finally {
      // Allow the customer to submit again.
      setLoading(false);
    }
  }

  return (
    <main className="reservation-page">
      <div className="reservation-container">
        {/* Page heading */}
        <div className="reservation-heading">
          <span>RESERVATION REQUEST</span>

          <h1>Reserve Your Vehicle</h1>

          <p>
            Enter your contact information and select your preferred reservation
            date.
          </p>
        </div>

        {/* Reservation form */}
        <form className="reservation-form" onSubmit={handleSubmit} noValidate>
          {/* Vehicle ID error */}
          {errors.vehicle && <p className="form-error">{errors.vehicle}</p>}

          {/* Customer name */}
          <div className="form-group">
            <label htmlFor="customerName">
              <User size={17} />
              Full Name
            </label>

            <input
              type="text"
              id="customerName"
              name="customerName"
              placeholder="Enter your full name"
              value={formData.customerName}
              onChange={handleChange}
              maxLength={100}
            />

            {errors.customerName && (
              <p className="form-error">{errors.customerName}</p>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">
              <Mail size={17} />
              Email Address
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              maxLength={254}
            />

            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="form-group">
            <label htmlFor="phone">
              <Phone size={17} />
              Phone Number
            </label>

            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              maxLength={25}
            />

            {errors.phone && <p className="form-error">{errors.phone}</p>}
          </div>

          {/* Reservation date */}
          <div className="form-group">
            <label htmlFor="date">
              <Calendar size={17} />
              Reservation Date
            </label>

            <input
              type="date"
              id="date"
              name="date"
              min={getTodayDate()}
              value={formData.date}
              onChange={handleChange}
            />

            {errors.date && <p className="form-error">{errors.date}</p>}
          </div>

          {/* Backend submission error */}
          {submitError && <p className="form-error">{submitError}</p>}

          {/* Submit button */}
          <button
            type="submit"
            className="reservation-submit"
            disabled={loading}
          >
            <Car size={19} />

            {loading ? "Submitting..." : "Submit Reservation Request"}
          </button>

          {/* Explain what submitting the form means. */}
          <p className="reservation-disclaimer">
            Submitting this form creates a reservation request. It does not
            complete a vehicle purchase or transfer ownership.
          </p>
        </form>
      </div>
    </main>
  );
}

export default ReservationForm;
