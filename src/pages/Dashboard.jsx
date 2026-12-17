import { useState, useEffect } from "react";

import SearchPage from "./Search.jsx";
import MapPage from "./Map.jsx";
import HistoryPage from "./History.jsx";
import ProfilePage from "./Profile.jsx";
import SettingsPage from "./Settings.jsx";

import {
  Home,
  Search,
  MapPin,
  History,
  User,
  Settings,
  Bell,
  Navigation,
  Compass,
  Clock,
  Menu,
  LogOut,
  GraduationCap,
} from "lucide-react";

import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "../firebase";

import "./Dashboard.css";

function Dashboard({ studentInfo = {}, onLogout }) {
  const [activePage, setActivePage] = useState("Home");
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [routeHistory, setRouteHistory] = useState([]);

  const studentName =
    studentInfo.fullName || studentInfo.name || "Student";

  // Load saved route history from Firestore
  useEffect(() => {
    const loadRouteHistory = async () => {
      const user = auth.currentUser;

      if (!user) return;

      try {
        const historyRef = collection(
          db,
          "users",
          user.uid,
          "routeHistory"
        );

        const historyQuery = query(
          historyRef,
          orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(historyQuery);

        const savedRoutes = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        setRouteHistory(savedRoutes);
      } catch (error) {
        console.error("Error loading route history:", error);
        alert("Could not load your saved route history.");
      }
    };

    loadRouteHistory();
  }, []);

  const navigationItems = [
    { name: "Home", icon: Home },
    { name: "Search", icon: Search },
    { name: "Map", icon: MapPin },
    { name: "History", icon: History },
    { name: "Profile", icon: User },
    { name: "Settings", icon: Settings },
  ];

  const openPage = (page) => {
    setActivePage(page);
  };

  // Save selected route in Firestore
  const handleFindRoute = async (route) => {
    const specialTimes = {
      "Main Gate|Software Engineering Department": "20 minutes",
      "Hockey Ground|Iqra Auditorium": "10 minutes",
      "Book Shop|SE Lab": "15 minutes",
    };

    const routeKey = [route.start, route.end].sort().join("|");
    const time = specialTimes[routeKey] || "About 10 minutes";

    const date = new Date().toLocaleString();

    const newRecord = {
      ...route,
      time,
      date,
    };

    setSelectedRoute(route);
    setActivePage("Map");

    // Update the visible history immediately
    const temporaryId = Date.now().toString();

    setRouteHistory((previous) => [
      { ...newRecord, id: temporaryId },
      ...previous,
    ]);

    const user = auth.currentUser;

    if (!user) {
      alert("Please log in again to save route history.");
      return;
    }

    try {
      const historyRef = collection(
        db,
        "users",
        user.uid,
        "routeHistory"
      );

      const documentRef = await addDoc(historyRef, {
        ...newRecord,
        createdAt: serverTimestamp(),
      });

      // Replace temporary ID with Firestore document ID
      setRouteHistory((previous) =>
        previous.map((record) =>
          record.id === temporaryId
            ? { ...record, id: documentRef.id }
            : record
        )
      );
    } catch (error) {
      console.error("Error saving route history:", error);
      alert("Your route was found, but its history could not be saved.");
    }
  };

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <h2 className="sidebar-logo">
          Location Tracker
        </h2>

        <nav>
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-link ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => openPage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <button
          className="logout-button"
          onClick={onLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>

      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        {/* HEADER */}
        <header className="dashboard-header">

          <button
            className="menu-button"
            aria-label="Menu"
          >
            <Menu />
          </button>

          <h2>Student Dashboard</h2>

          <button
            className="notification-button"
            aria-label="Notifications"
          >
            <Bell />
          </button>

        </header>

        {/* HOME PAGE */}
        {activePage === "Home" && (
          <div className="home-page">

            <section className="university-branding">

              <div className="university-brand-icon">
                <GraduationCap size={38} />
              </div>

              <div className="university-brand-text">
                <h1>
                  Lahore College for Women University
                </h1>

                <p className="university-motto">
                  DISCIPLINE ENSURES SUCCESS
                </p>

                <span className="university-system-name">
                  LOCATION TRACKER SYSTEM
                </span>
              </div>

            </section>

            <section className="welcome-section">

              <div>
                <p className="welcome-label">
                  STUDENT PORTAL
                </p>

                <h1>
                  Welcome, {studentName}!
                </h1>

                <p>
                  Find your way around campus easily
                  with the Location Tracker System.
                </p>
              </div>

              <div className="welcome-icon">
                <Navigation size={55} />
              </div>

            </section>

            <section className="student-card">

              <h2>Student Information</h2>

              <p>
                <strong>Name:</strong>{" "}
                {studentInfo.fullName ||
                  studentInfo.name ||
                  "Not provided"}
              </p>

              <p>
                <strong>Student ID:</strong>{" "}
                {studentInfo.studentId || "Not provided"}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {studentInfo.email || "Not provided"}
              </p>

              <p>
                <strong>Campus:</strong> Campus 1
              </p>

            </section>

            <section className="quick-actions">

              <h2>Quick Actions</h2>

              <p className="quick-actions-description">
                Choose an option to use the campus navigation system.
              </p>

              <div className="action-grid">

                <button
                  className="action-card"
                  onClick={() => openPage("Search")}
                >
                  <Search size={28} />
                  <h3>Find a Location</h3>
                  <p>
                    Search for campus buildings and facilities.
                  </p>
                </button>

                <button
                  className="action-card"
                  onClick={() => openPage("Map")}
                >
                  <Compass size={28} />
                  <h3>Explore Campus</h3>
                  <p>
                    View the campus map and available locations.
                  </p>
                </button>

                <button
                  className="action-card"
                  onClick={() => openPage("Search")}
                >
                  <Navigation size={28} />
                  <h3>Navigation</h3>
                  <p>
                    Select your starting point and destination.
                  </p>
                </button>

                <button
                  className="action-card"
                  onClick={() => openPage("History")}
                >
                  <Clock size={28} />
                  <h3>Recent History</h3>
                  <p>
                    View your previous location searches.
                  </p>
                </button>

              </div>

            </section>

          </div>
        )}

        {/* SEARCH PAGE */}
        {activePage === "Search" && (
          <SearchPage onFindRoute={handleFindRoute} />
        )}

        {/* MAP PAGE */}
        {activePage === "Map" && (
          <MapPage route={selectedRoute} />
        )}

        {/* HISTORY PAGE */}
        {activePage === "History" && (
          <HistoryPage history={routeHistory} />
        )}

        {/* PROFILE PAGE */}
        {activePage === "Profile" && (
          <ProfilePage studentInfo={studentInfo} />
        )}

        {/* SETTINGS PAGE */}
        {activePage === "Settings" && (
          <SettingsPage
            studentInfo={studentInfo}
            onLogout={onLogout}
          />
        )}

      </main>

    </div>
  );
}

export default Dashboard;