import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Splash.css";
import bg from "../assets/splash1.png";

export default function Splash1({ onNext }) {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onNext) {
        onNext();
      } else {
        navigate("/language");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [onNext, navigate]);

  return (
    <div
      className="splash-container"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="splash-overlay"></div>

      <div className="splash-content">

        <div className="brand">
          <h1>
            Agri<span>Ora</span>
          </h1>

          <p>Fresh from farms, directly to you</p>
        </div>

        <div className="loading-section">
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>

          <p>Growing something better...</p>
        </div>

      </div>
    </div>
  );
}