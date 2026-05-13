// pages/ThankYou.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Thankyou.css'; // Importing shared CSS file

function ThankYou() {
  const navigate = useNavigate();

  const handleViewHospitals = () => {
    // Navigate to hospitals page
    navigate('/hospitals');
  };

  return (
    <div className="page-container">
      <header className="header">
        <h1>Blood Bank Management System</h1>
      </header>

      <main className="thank-you-page">
        <h2 style={{ textAlign: 'center', color: '#333' }}>
          Thank you! Your response is saved.
        </h2>
        <button onClick={handleViewHospitals} className="view-hospitals-btn">
          View Nearby Hospitals
        </button>
      </main>

      <footer className="footer">
        <p>&copy; 2025 Blood Bank Management System</p>
      </footer>
    </div>
  );
}

export default ThankYou;
