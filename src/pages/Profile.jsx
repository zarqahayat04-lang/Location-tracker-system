import "./Profile.css";

function Profile({ studentInfo = {} }) {
  const fullName = studentInfo.name || studentInfo.fullName || "Not provided";
  const email = studentInfo.email || "Not provided";
  const studentId = studentInfo.studentId || "Not provided";
  const campus = studentInfo.campus || "Not provided";

  return (
    <section className="profile-page">
      <div className="profile-heading">
        <p className="profile-subtitle">LOCATION TRACKER SYSTEM</p>
        <h1>My Profile</h1>
        <p>View your personal and student information.</p>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          {fullName !== "Not provided"
            ? fullName.charAt(0).toUpperCase()
            : "S"}
        </div>

        <h2>{fullName}</h2>
        <p className="profile-role">University Student</p>

        <div className="profile-divider"></div>

        <div className="profile-information">
          <div className="profile-info-item">
            <span className="profile-info-icon">👤</span>
            <div>
              <label>Full Name</label>
              <p>{fullName}</p>
            </div>
          </div>

          <div className="profile-info-item">
            <span className="profile-info-icon">🆔</span>
            <div>
              <label>Student ID</label>
              <p>{studentId}</p>
            </div>
          </div>

          <div className="profile-info-item">
            <span className="profile-info-icon">✉️</span>
            <div>
              <label>Email Address</label>
              <p>{email}</p>
            </div>
          </div>

          <div className="profile-info-item">
            <span className="profile-info-icon">🏫</span>
            <div>
              <label>Campus</label>
              <p>{campus}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;