import "./History.css";

function History({ history = [] }) {
  return (
    <section className="history-page">

      <div className="history-heading">
        <p className="history-subtitle">LOCATION TRACKER SYSTEM</p>
        <h1>Route History</h1>
        <p>View your previously searched campus routes.</p>
      </div>

      <div className="history-summary">
        <div className="history-summary-icon">↗</div>
        <div>
          <h2>{history.length}</h2>
          <p>Total Routes Searched</p>
        </div>
      </div>

      <div className="history-content">
        <h2>Recent Searches</h2>

        {history.length === 0 ? (
          <div className="history-empty">
            <div className="history-empty-icon">◷</div>
            <h3>No Route History Yet</h3>
            <p>
              Your searched routes will appear here after
              you start using campus navigation.
            </p>
          </div>
        ) : (
          <div className="history-list">
            {history.map((item, index) => (
              <div className="history-item" key={item.id || index}>
                <div className="history-route-icon">↗</div>

                <div className="history-route-details">
                  <h3>{item.start}</h3>
                  <p>To: {item.end}</p>
                  <span>
                    {item.time || "Walking time not available"}
                  </span>
                  {item.date && <small>{item.date}</small>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </section>
  );
}

export default History;