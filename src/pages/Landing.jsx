import { useNavigate } from "react-router-dom";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <h1 className="main-title">MUTUAL FUND</h1>
      <p className="tagline">Plan smart. Invest smarter.</p>

      <div className="welcome-section">
        <h2>WELCOME TO MUTUAL FUNDS</h2>
        <p>Plan smart. Invest smarter.</p>

        <button onClick={() => navigate("/roles")}>
          GET STARTED
        </button>
      </div>
    </div>
  );
}

export default Landing;
