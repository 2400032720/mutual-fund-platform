import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>Create Account</h1>

        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="tel" placeholder="Contact Number" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <label>Select Role</label>
        <select>
          <option>Investor</option>
          <option>Admin</option>
          <option>Financial Advisor</option>
          <option>Data Analyst</option>
        </select>

        <button>Create Account</button>

        <p>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="login-link"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
