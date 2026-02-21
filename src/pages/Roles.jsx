import { useNavigate } from "react-router-dom";
import "./Roles.css";

function Roles() {
  const navigate = useNavigate();

  const goToLogin = (role) => {
    navigate("/login", { state: { role } });
  };

  return (
    <div className="roles-container">
      <h1>Select Your Role</h1>

      <div className="role-grid">
        <div className="role-card" onClick={() => goToLogin("Admin")}>
          Admin
        </div>
        <div className="role-card" onClick={() => goToLogin("Investor")}>
          Investor
        </div>
        <div className="role-card" onClick={() => goToLogin("Financial Advisor")}>
          Financial Advisor
        </div>
        <div className="role-card" onClick={() => goToLogin("Data Analyst")}>
          Data Analyst
        </div>
      </div>
    </div>
  );
}

export default Roles;
