import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Intro.css";

function Intro() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/welcome");
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="intro-container">
      <h1 className="intro-title">MUTUAL FUND</h1>
      <p className="intro-tagline">Plan smart. Invest smarter.</p>
    </div>
  );
}

export default Intro;
