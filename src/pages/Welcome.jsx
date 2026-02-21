import { useNavigate } from "react-router-dom";
import "./Welcome.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <h1>WELCOME TO MUTUAL FUNDS</h1>
      <p>Plan smart. Invest smarter.</p>

      <button onClick={() => navigate("/roles")}>
        GET STARTED
      </button>
    </div>
  );
}

export default Welcome;
