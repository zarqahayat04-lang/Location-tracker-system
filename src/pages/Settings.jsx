import { useState } from "react";
import {
  Bell,
  Moon,
  MapPin,
  User,
  ShieldCheck,
  LogOut,
  Settings as SettingsIcon,
} from "lucide-react";

import "./Settings.css";

function Settings({ studentInfo = {}, onLogout }) {
  const [notifications, setNotifications] = useState(true);
  const [routeNotifications, setRouteNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [mapLabels, setMapLabels] = useState(true);

  return (
    <section className={`settings-page ${darkMode ? "settings-dark" : ""}`}>

      <div className="settings-heading">
        <p className="settings-subtitle">LOCATION TRACKER SYSTEM</p>
        <h1>Settings</h1>
        <p>Manage your account and application preferences.</p>
      </div>

      {/* ACCOUNT INFORMATION */}
      <div className="settings-card">
        <div className="settings-card-heading">
          <User size={22} />
          <div>
            <h2>Account Information</h2>
            <p>Your registered student information.</p>
          </div>
        </div>

        <div className="settings-account-info">
          <div>
            <label>Student Name</label>
            <p>{studentInfo.fullName || "Not provided"}</p>
          </div>

          <div>
            <label>Email Address</label>
            <p>{studentInfo.email || "Not provided"}</p>
          </div>

          <div>
            <label>Student ID</label>
            <p>{studentInfo.studentId || "Not provided"}</p>
          </div>
        </div>
      </div>

      {/* NOTIFICATION SETTINGS */}
      <div className="settings-card">
        <div className="settings-card-heading">
          <Bell size={22} />
          <div>
            <h2>Notifications</h2>
            <p>Control your application notification preferences.</p>
          </div>
        </div>

        <div className="setting-option">
          <div>
            <h3>Enable Notifications</h3>
            <p>Turn application notifications on or off.</p>
          </div>

          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="setting-option">
          <div>
            <h3>Route Updates</h3>
            <p>Enable or disable route-related notification preferences.</p>
          </div>

          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={routeNotifications}
              onChange={(e) => setRouteNotifications(e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      {/* MAP SETTINGS */}
      <div className="settings-card">
        <div className="settings-card-heading">
          <MapPin size={22} />
          <div>
            <h2>Map Preferences</h2>
            <p>Customize your campus map display preferences.</p>
          </div>
        </div>

        <div className="setting-option">
          <div>
            <h3>Show Location Labels</h3>
            <p>Choose whether to display location labels as a preference.</p>
          </div>

          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={mapLabels}
              onChange={(e) => setMapLabels(e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      {/* APPEARANCE SETTINGS */}
      <div className="settings-card">
        <div className="settings-card-heading">
          <Moon size={22} />
          <div>
            <h2>Appearance</h2>
            <p>Choose your preferred display mode.</p>
          </div>
        </div>

        <div className="setting-option">
          <div>
            <h3>Dark Mode</h3>
            <p>Switch between light and dark appearance on this page.</p>
          </div>

          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={(e) => setDarkMode(e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      {/* SECURITY INFORMATION */}
      <div className="settings-card">
        <div className="settings-card-heading">
          <ShieldCheck size={22} />
          <div>
            <h2>Account Security</h2>
            <p>Your account security information.</p>
          </div>
        </div>

        <p className="security-note">
          Your account password is managed through the account
          authentication system. Password changes are not available
          from this page yet.
        </p>
      </div>

      {/* LOGOUT */}
      <div className="settings-logout">
        <div>
          <h3>Logout from your account</h3>
          <p>End your current session.</p>
        </div>

        <button
          className="settings-logout-button"
          onClick={onLogout}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      <div className="settings-footer">
        <SettingsIcon size={15} />
        Location Tracker System
      </div>

    </section>
  );
}

export default Settings;