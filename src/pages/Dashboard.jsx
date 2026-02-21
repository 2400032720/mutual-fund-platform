import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">MUTUAL FUNDS</div>

        <ul className="nav-links">
          <li>Home</li>
          <li>Funds</li>
          <li>Compare</li>
          <li>Profile</li>
        </ul>

        <button className="logout-btn" onClick={() => navigate("/")}>
          Logout
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Smart Investment. Smarter Decisions.</h1>
        <p>
          Explore, compare, and analyze mutual funds with real-time insights,
          performance tracking, and risk analysis tools.
        </p>
        <button className="primary-btn">Explore Funds</button>
      </section>

      {/* STAKEHOLDER SECTION */}
      <section className="stakeholders">
        <h2>Designed for All Stakeholders</h2>

        <div className="stakeholder-grid">
          <div className="card">
            <h3>Investor</h3>
            <p>Browse and compare funds, track portfolio growth and returns.</p>
          </div>

          <div className="card">
            <h3>Admin</h3>
            <p>Manage fund listings, monitor activities and update data.</p>
          </div>

          <div className="card">
            <h3>Financial Advisor</h3>
            <p>Provide expert recommendations and strategic insights.</p>
          </div>

          <div className="card">
            <h3>Data Analyst</h3>
            <p>Analyze trends, performance metrics and risk indicators.</p>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <h2>Key Features</h2>

        <div className="feature-grid">
          <div className="feature-card">Fund Comparison Tool</div>
          <div className="feature-card">Risk Assessment Engine</div>
          <div className="feature-card">Real-time NAV Tracking</div>
          <div className="feature-card">Portfolio Management</div>
          <div className="feature-card">AI-based Recommendations</div>
          <div className="feature-card">Performance Analytics</div>
        </div>
      </section>

    </div>
  );
}

export default Dashboard;
