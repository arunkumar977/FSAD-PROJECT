// pages/Hospitals.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom'; // 🔹 Add this for navigation
import './Hospitals.css'; // Import the improved CSS

function Hospitals() {
  const navigate = useNavigate(); // 🔹 React Router hook for navigating

  const hospitals = [
    {
      name: 'Guntur Government Hospital',
      address: 'Kothapet, Guntur',
      phone: '0863-2233456',
      emergencyPhone: '0863-2233999',
      facilities: ['Emergency Services', 'ICU', 'Blood Bank', 'General Surgery'],
      hours: '24/7'
    },
    {
      name: 'Ramesh Hospitals',
      address: 'MG Road, Vijayawada',
      phone: '0866-2472000',
      emergencyPhone: '0866-2472020',
      facilities: ['Emergency Services', 'Cardiology', 'Blood Bank', 'Neurosciences'],
      hours: '24/7'
    },
    {
      name: 'NRI General Hospital',
      address: 'Chinakakani, Guntur',
      phone: '08645-230101',
      emergencyPhone: '08645-230111',
      facilities: ['Emergency Services', 'Orthopedics', 'Blood Bank', 'Dialysis'],
      hours: '24/7'
    },
    {
      name: 'Manipal Super Specialty Hospital',
      address: 'Tadepalli, Guntur',
      phone: '08645-234567',
      emergencyPhone: '08645-234599',
      facilities: ['Emergency Services', 'Urology', 'Blood Bank', 'Neurology'],
      hours: '24/7'
    },
    {
      name: 'Andhra Hospitals',
      address: 'Currency Nagar, Vijayawada',
      phone: '0866-2477777',
      emergencyPhone: '0866-2477000',
      facilities: ['Emergency Services', 'Pediatrics', 'Blood Bank', 'ENT'],
      hours: '24/7'
    },
    {
      name: 'Amaravati Institute of Medical Sciences',
      address: 'Karakatta Road, Guntur',
      phone: '0863-2223334',
      emergencyPhone: '0863-2223344',
      facilities: ['Emergency Services', 'Radiology', 'Blood Bank', 'Gastroenterology'],
      hours: '9 AM - 9 PM'
    },
    {
      name: 'Time Hospital',
      address: 'Benz Circle, Vijayawada',
      phone: '0866-6669999',
      emergencyPhone: '0866-5559999',
      facilities: ['Emergency Services', 'Surgery', 'Blood Bank', 'Critical Care'],
      hours: '24/7'
    },
    {
      name: 'Latha Super Speciality Hospital',
      address: 'Lakshmipuram, Guntur',
      phone: '0863-2234567',
      emergencyPhone: '0863-2245678',
      facilities: ['Emergency Services', 'Gynecology', 'Blood Bank', 'Nephrology'],
      hours: '8 AM - 8 PM'
    },
    {
      name: 'Sentini Hospitals',
      address: 'Governorpet, Vijayawada',
      phone: '0866-2558888',
      emergencyPhone: '0866-2558999',
      facilities: ['Emergency Services', 'Oncology', 'Blood Bank', 'Dermatology'],
      hours: '24/7'
    },
    {
      name: 'Care Hospitals',
      address: 'Ring Road, Guntur',
      phone: '0863-4000444',
      emergencyPhone: '0863-4000455',
      facilities: ['Emergency Services', 'Cardiac Surgery', 'Blood Bank', 'Physiotherapy'],
      hours: '24/7'
    }
  ];

  return (
    <div className="hospitals-page-container">
      <header className="hospitals-header">
        <h1>Nearby Hospitals</h1>
      </header>

      <main className="hospitals-main">
        <h2>Available Facilities and Contact Info</h2>
        <table className="hospitals-table">
          <thead>
            <tr>
              <th>Hospital Name</th>
              <th>Address</th>
              <th>Phone</th>
              <th>Emergency Phone</th>
              <th>Facilities</th>
              <th>Hours</th>
            </tr>
          </thead>
          <tbody>
            {hospitals.map((hospital, index) => (
              <tr key={index}>
                <td>{hospital.name}</td>
                <td>{hospital.address}</td>
                <td>{hospital.phone}</td>
                <td>{hospital.emergencyPhone}</td>
                <td>{hospital.facilities.join(', ')}</td>
                <td>{hospital.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 🔹 Go Back Button to Home */}
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#007BFF',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Go Back to Home
          </button>
        </div>
      </main>

      <footer className="hospitals-footer">
        <p>&copy; 2025 Blood Bank Management System | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default Hospitals;
