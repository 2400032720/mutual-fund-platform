import { useNavigate } from "react-router-dom";
import "./Funds.css";

function Funds() {
  const navigate = useNavigate();

  const funds = [
    { id: 1, name: "SBI Bluechip Fund", type: "Equity", risk: "High" },
    { id: 2, name: "HDFC Balanced Advantage", type: "Hybrid", risk: "Moderate" },
    { id: 3, name: "Axis Small Cap Fund", type: "Equity", risk: "High" },
    { id: 4, name: "ICICI Prudential Debt Fund", type: "Debt", risk: "Low" }
  ];

  return (
    <div className="funds-page">
      <h1>Available Mutual Funds</h1>

      <div className="fund-grid">
        {funds.map((fund) => (
          <div
            key={fund.id}
            className="fund-card"
            onClick={() => navigate(`/funds/${fund.id}`)}
          >
            <h3>{fund.name}</h3>
            <p>Type: {fund.type}</p>
            <p>Risk: {fund.risk}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Funds;