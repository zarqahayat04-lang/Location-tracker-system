import { useEffect, useMemo } from "react";
import L from "leaflet";

import {
  MapContainer,
  CircleMarker,
  Polyline,
  Popup,
  Tooltip,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "./Map.css";

const locations = [
  { name: "Main Gate", position: [75, 700] },
  { name: "Iqra Auditorium", position: [330, 280] },
  { name: "Mass Communication Building", position: [300, 1050] },
  { name: "Library", position: [540, 420] },
  { name: "Book Shop", position: [470, 1080] },
  { name: "Cafeteria", position: [700, 1050] },
  { name: "Ganga Ram Building", position: [720, 850] },
  { name: "Girls Hostel", position: [850, 330] },
  { name: "Software Engineering Department", position: [850, 650] },
  { name: "Intermediate Building", position: [850, 820] },
  { name: "SE Lab", position: [930, 820] },
  { name: "Hockey Ground", position: [850, 1120] },
];

const connections = [
  ["Main Gate", "Iqra Auditorium"],
  ["Main Gate", "Mass Communication Building"],
  ["Mass Communication Building", "Book Shop"],
  ["Book Shop", "Cafeteria"],
  ["Cafeteria", "Ganga Ram Building"],
  ["Ganga Ram Building", "Intermediate Building"],
  ["Iqra Auditorium", "Library"],
  ["Iqra Auditorium", "Software Engineering Department"],
  ["Software Engineering Department", "Intermediate Building"],
  ["Intermediate Building", "SE Lab"],
  ["Software Engineering Department", "Girls Hostel"],
  ["Software Engineering Department", "Hockey Ground"],
];

function getRouteTime(start, end) {
  const route = [start, end].sort().join("|");

  const specialTimes = {
    ["Main Gate|Software Engineering Department"]: "20 minutes",
    ["Hockey Ground|Iqra Auditorium"]: "10 minutes",
    ["Book Shop|SE Lab"]: "15 minutes",
  };

  return specialTimes[route] || "About 10 minutes";
}

function findCampusPath(start, end) {
  const queue = [[start]];
  const visited = new Set([start]);

  while (queue.length > 0) {
    const path = queue.shift();
    const current = path[path.length - 1];

    if (current === end) return path;

    const neighbours = connections
      .filter(([a, b]) => a === current || b === current)
      .map(([a, b]) => (a === current ? b : a));

    for (const neighbour of neighbours) {
      if (!visited.has(neighbour)) {
        visited.add(neighbour);
        queue.push([...path, neighbour]);
      }
    }
  }

  return [];
}

function FitCampusMap() {
  const map = useMap();

  useEffect(() => {
    const bounds = L.latLngBounds(
      locations.map((location) => location.position)
    );

    map.invalidateSize();
    map.fitBounds(bounds, { padding: [55, 55] });
  }, [map]);

  return null;
}

function MapPage({ route }) {
  const start = route?.start || "";
  const end = route?.end || "";

  const routeLocations = useMemo(() => {
    if (!start || !end || start === end) return [];
    return findCampusPath(start, end);
  }, [start, end]);

  const routePositions = useMemo(() => {
    return routeLocations
      .map((name) => locations.find((item) => item.name === name)?.position)
      .filter(Boolean);
  }, [routeLocations]);

  const hasRoute = routePositions.length > 1;

  const walkingTime =
    start && end && start !== end
      ? getRouteTime(start, end)
      : "Select a route to see the estimate";

  return (
    <div className="map-page">

      <div className="map-heading">
        <p className="map-subtitle">CAMPUS NAVIGATION</p>
        <h1>Campus Map</h1>
        <p>Find campus buildings and follow your selected route.</p>
      </div>

      <section className="selected-route-card">
        <h2>Selected Route</h2>

        {start && end ? (
          <div className="route-details">
            <div>
              <span>Starting Point</span>
              <strong>{start}</strong>
            </div>

            <span className="route-arrow">→</span>

            <div>
              <span>Destination</span>
              <strong>{end}</strong>
            </div>
          </div>
        ) : (
          <p className="empty-route">
            Select your starting point and destination from Search.
          </p>
        )}

        {start && end && (
          <p className="route-status">
            {hasRoute
              ? "Your selected route is highlighted in red on the map."
              : "No connected route is available for this selection."}
          </p>
        )}
      </section>

      {/* Estimated walking time only */}
      <section className="route-estimates">
        <div className="route-estimate-item">
          <span className="estimate-icon">◷</span>
          <div>
            <span>Estimated Walking Time</span>
            <strong>{walkingTime}</strong>
          </div>
        </div>
      </section>

      <section className="map-section">
        <div className="map-section-heading">
          <h2>Campus Navigation Map</h2>
          <span>Illustrative layout</span>
        </div>

        <div className="campus-map-container">
          <MapContainer
            crs={L.CRS.Simple}
            center={[500, 700]}
            zoom={-1}
            minZoom={-2}
            maxZoom={2}
            scrollWheelZoom={true}
            className="campus-leaflet-map"
          >
            <FitCampusMap />

            {/* General campus paths */}
            {connections.map(([from, to], index) => {
              const first = locations.find((item) => item.name === from);
              const second = locations.find((item) => item.name === to);

              return (
                <Polyline
                  key={index}
                  positions={[first.position, second.position]}
                  pathOptions={{
                    color: "#94a3b8",
                    weight: 5,
                    opacity: 0.8,
                  }}
                />
              );
            })}

            {/* Selected route */}
            {hasRoute && (
              <Polyline
                positions={routePositions}
                pathOptions={{
                  color: "#e11d48",
                  weight: 8,
                  opacity: 1,
                }}
              />
            )}

            {/* Campus location markers */}
            {locations.map((location) => {
              const isStart = location.name === start;
              const isEnd = location.name === end;

              const markerColor = isStart
                ? "#16a34a"
                : isEnd
                ? "#dc2626"
                : "#2457c5";

              return (
                <CircleMarker
                  key={location.name}
                  center={location.position}
                  radius={isStart || isEnd ? 11 : 8}
                  pathOptions={{
                    color: "#ffffff",
                    weight: 3,
                    fillColor: markerColor,
                    fillOpacity: 1,
                  }}
                >
                  <Tooltip permanent direction="top" offset={[0, -8]}>
                    <strong>{location.name}</strong>
                  </Tooltip>

                  <Popup>
                    <strong>{location.name}</strong>
                    {isStart && <p>Starting Point</p>}
                    {isEnd && <p>Destination</p>}
                  </Popup>
                </CircleMarker>
              );
            })}
          </MapContainer>
        </div>

        <div className="map-legend">
          <span><i className="legend-dot green"></i> Starting Point</span>
          <span><i className="legend-dot red"></i> Destination</span>
          <span><i className="legend-dot blue"></i> Other Locations</span>
          <span><i className="legend-line red-line"></i> Selected Route</span>
          <span><i className="legend-line grey-line"></i> Campus Paths</span>
        </div>

        <p className="map-note">
          Note: This is an illustrative campus layout. Location positions
          and walking connections are not verified geographical measurements.
        </p>
      </section>
    </div>
  );
}

export default MapPage;