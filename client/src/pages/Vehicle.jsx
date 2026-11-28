import { useEffect, useState } from "react";
import { getVehicles } from "../services/api.js";
import VehicleCard from "../components/vehicles/VehicleCard.jsx";
import VehicleFilters from "../components/vehicles/VehicleFilters.jsx";

import LoadingState from "../components/ui/LoadingState.jsx";
import ErrorState from "../components/ui/ErrorState.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";

import "./Vehicle.css";

// These are the initial values for all filters.
const INITIAL_FILTERS = {
  search: "",
  make: "",
  minPrice: "",
  maxPrice: "",
  sort: "",
};

function Vehicle() {
  // Store the vehicles retrieved from our backend.
  const [vehicles, setVehicles] = useState([]);

  // Store the values currently entered in the filter form.
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  // Store the filters that were actually submitted.
  const [appliedFilters, setAppliedFilters] = useState({});

  // Track whether the application is retrieving vehicles.
  const [loading, setLoading] = useState(true);

  // Store an error message when the API request fails.
  const [error, setError] = useState("");

  // Changing this value triggers another inventory request.
  const [retryCount, setRetryCount] = useState(0);

  // Retrieve vehicles whenever the submitted filters change.
  useEffect(() => {
    // Prevent an older request from updating the page
    // after a newer request has started or the page unmounts.
    let active = true;

    async function loadVehicles() {
      setLoading(true);
      setError("");

      try {
        // Ask Express for the available vehicles.
        const response = await getVehicles(appliedFilters);

        // Check that the backend returned the expected response.
        if (!response.success || !Array.isArray(response.data)) {
          throw new Error("The server returned an unexpected response.");
        }

        // Update the page only if this request is still active.
        if (active) {
          setVehicles(response.data);
        }
      } catch (requestError) {
        // Get a useful message from the backend when available.
        const message =
          requestError.response?.data?.error?.message ||
          requestError.response?.data?.message ||
          requestError.message ||
          "Unable to retrieve vehicles.";

        if (active) {
          setVehicles([]);
          setError(message);
        }
      } finally {
        // Stop the loading indicator.
        if (active) {
          setLoading(false);
        }
      }
    }

    loadVehicles();

    // Mark this request as inactive during cleanup.
    return () => {
      active = false;
    };
  }, [appliedFilters, retryCount]);

  // Apply filters after the user submits the form.
  function handleFilterSubmit(event) {
    event.preventDefault();

    // Create an object containing only filters with values.
    const searchParams = {};

    for (const [key, value] of Object.entries(filters)) {
      if (value.trim() !== "") {
        searchParams[key] = value.trim();
      }
    }

    // This triggers the useEffect and retrieves filtered vehicles.
    setAppliedFilters(searchParams);
  }

  // Clear all filters and retrieve the complete inventory.
  function handleFilterReset() {
    setFilters(INITIAL_FILTERS);
    setAppliedFilters({});
  }

  // Retry the most recent inventory request.
  function handleRetry() {
    setRetryCount((currentCount) => currentCount + 1);
  }

  return (
    <main className="inventory-page">
      <section className="inventory-container">
        {/* Introduction to the vehicle inventory. */}
        <header className="inventory-heading">
          <p className="inventory-eyebrow">AUTOMARKET</p>

          <h1>Explore Our Vehicles</h1>

          <p>Find your next vehicle by searching our available inventory.</p>
        </header>

        {/* Allow customers to search and filter vehicles. */}
        <VehicleFilters
          filters={filters}
          onChange={setFilters}
          onSubmit={handleFilterSubmit}
          onReset={handleFilterReset}
        />

        {/* Show the number of vehicles returned by the API. */}
        <div className="inventory-results-heading">
          <h2>Available Inventory</h2>

          {!loading && !error && (
            <span>
              {vehicles.length} {vehicles.length === 1 ? "vehicle" : "vehicles"}{" "}
              found
            </span>
          )}
        </div>

        {/* Display the appropriate page state. */}
        {loading ? (
          <LoadingState message="Loading available vehicles..." />
        ) : error ? (
          <ErrorState message={error} onRetry={handleRetry} />
        ) : vehicles.length === 0 ? (
          <EmptyState
            title="No vehicles found"
            message="Try changing your search or clearing your filters."
          />
        ) : (
          // Display one reusable card for every vehicle.
          <div className="vehicle-grid">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle._id} vehicle={vehicle} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Vehicle;
