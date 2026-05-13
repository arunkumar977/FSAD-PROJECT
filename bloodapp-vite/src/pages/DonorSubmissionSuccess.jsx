import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import "./DonorSubmissionSuccess.css";

function DonorSubmissionSuccess() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <Header />
      <main className="main-content">
        <h2>🎉 Thank You for Registering as a Donor!</h2>
        <p>Your contribution can save lives. We appreciate your support.</p>
        <div className="buttons">
          <button className="cta-button" onClick={() => navigate("/donor-details")}>
            View Donor Details
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default DonorSubmissionSuccess;
