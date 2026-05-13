import { useNavigate } from "react-router-dom"; // <-- Add this line
import Header from "../components/Header";
import Footer from "../components/Footer";

function DonateBlood() {
  const navigate = useNavigate(); // <-- Initialize navigate

  const requirements = [
    "You must be between 18 and 65 years old.",
    "You must weigh at least 50kg.",
    "You should be in good health and feel well.",
    "Your hemoglobin level must be 12.5 g/dL or higher.",
    "No blood donation in the last 3 months (men) or 4 months (women).",
    "No recent illness or infections.",
    "No major surgery in the last 6 months.",
    "Not currently pregnant or nursing.",
    "No alcohol or drug intake in the last 24 hours.",
    "No tattoos or body piercings in the last 6 months."
  ];

  return (
    <div className="page">
      <Header />
      <main className="main-content">
        <h2 className="title">Requirements to Donate Blood</h2>
        <p className="intro">
          Please ensure you meet the following criteria before donating:
        </p>
        <ul className="requirements-list">
          {requirements.map((item, index) => (
            <li key={index} className="requirement-item">✅ {item}</li>
          ))}
        </ul>
        <button className="cta-button"
          onClick={() => navigate("/donor-registration")}
        >
          I Meet the Requirements
        </button>
      </main>
      <Footer />
    </div>
  );
}

export default DonateBlood;
