import { useState } from "react";
import {
  MapPin,
  Navigation,
  ArrowRight,
  Route,
  Clock,
  RotateCcw,
} from "lucide-react";

import "./Search.css";

function SearchPage({ onFindRoute }) {
  const [currentLocation, setCurrentLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [error, setError] = useState("");

  const locations = [
    "Main Gate",
    "Iqra Auditorium",
    "Mass Communication Building",
    "Library",
    "Book Shop",
    "Cafeteria",
    "Ganga Ram Building",
    "Girls Hostel",
    "Software Engineering Department",
    "Intermediate Building",
    "SE Lab",
    "Hockey Ground",
  ];

  const handleContinue = () => {
    if (!currentLocation || !destination) {
      setError("Please select both current location and destination.");
      return;
    }

    if (currentLocation === destination) {
      setError("Current location and destination cannot be the same.");
      return;
    }

    setError("");

    if (onFindRoute) {
      onFindRoute({
        start: currentLocation,
        end: destination,
      });
    }
  };

  const handleReset = () => {
    setCurrentLocation("");
    setDestination("");
    setError("");
  };

  return (
    <section className="search-page">

      <div className="search-heading">
        <span className="search-subtitle">
          LOCATION TRACKER SYSTEM
        </span>

        <h1>Find Your Route</h1>

        <p>
          Select your current location and destination
          to find your way around the university.
        </p>
      </div>

      <div className="route-search-card">

        <div className="route-card-heading">
          <div className="route-heading-icon">
            <Route size={25} />
          </div>

          <div>
            <h2>Plan Your Journey</h2>
            <p>Choose your starting point and destination.</p>
          </div>
        </div>

        {/* Current Location */}
        <div className="route-input-group">
          <label htmlFor="current-location">
            <MapPin size={18} />
            Current Location
          </label>

          <select
            id="current-location"
            value={currentLocation}
            onChange={(e) => {
              setCurrentLocation(e.target.value);
              setError("");
            }}
          >
            <option value="">Select your current location</option>

            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <div className="route-connector">
          <span></span>
          <Navigation size={19} />
        </div>

        {/* Destination */}
        <div className="route-input-group">
          <label htmlFor="destination">
            <MapPin size={18} />
            Destination
          </label>

          <select
            id="destination"
            value={destination}
            onChange={(e) => {
              setDestination(e.target.value);
              setError("");
            }}
          >
            <option value="">Select your destination</option>

            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className="route-error">
            {error}
          </p>
        )}

        {/* Buttons */}
        <div className="route-button-group">

          <button
            className="continue-route-button"
            onClick={handleContinue}
          >
            Continue
            <ArrowRight size={19} />
          </button>

          <button
            className="reset-route-button"
            onClick={handleReset}
          >
            <RotateCcw size={17} />
            Reset
          </button>

        </div>

      </div>

      {/* Information */}
      <div className="route-help-card">
        <div className="route-help-icon">
          <Clock size={23} />
        </div>

        <div>
          <h3>Campus Navigation</h3>
          <p>
            Select two different campus locations.
            Your route, estimated walking distance and
            travel time will be displayed on the campus map
            after route integration.
          </p>
        </div>
      </div>

    </section>
  );
}

export default SearchPage;