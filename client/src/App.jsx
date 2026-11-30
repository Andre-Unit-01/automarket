import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layout components
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";

// Page components
import Home from "./pages/Home.jsx";
import Vehicle from "./pages/Vehicle.jsx";
import VehicleDetails from "./pages/VehicleDetails.jsx";
import VinDecoder from "./pages/VinDecoder.jsx";
import ReservationForm from "./pages/ReservationForm.jsx";
import ReservationConfirmation from "./pages/ReservationConfirmation.jsx";
import NotFound from "./pages/NotFound.jsx";

import "./App.css";
import "./redesign.css";

function App() {
  return (
    // BrowserRouter enables page navigation without refreshing the browser.
    <BrowserRouter>
      {/* Main container for the entire application. */}
      <div className="app-shell">
        {/* Display the navigation on every page. */}
        <Navbar />

        {/* Decide which page to display based on the URL. */}
        <Routes>
          {/* Main homepage. */}
          <Route path="/" element={<Home />} />

          {/* Vehicle listing page. */}
          <Route path="/vehicles" element={<Vehicle />} />

          {/* Individual vehicle details page. */}
          <Route path="/vehicles/:id" element={<VehicleDetails />} />

          {/* VIN decoder page. */}
          <Route path="/vin-decoder" element={<VinDecoder />} />

          {/* Reservation form for a specific vehicle. */}
          <Route path="/reservation/:id" element={<ReservationForm />} />

          {/* Confirmation page using the saved reservation ID. */}
          <Route
            path="/reservation-confirmation/:id"
            element={<ReservationConfirmation />}
          />

          {/* Display this page when no route matches. */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* Display the footer on every page. */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
