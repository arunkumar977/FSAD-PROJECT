import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BloodRequest.css';

function BloodRequest() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    reason: '',
    bloodGroup: '',
    unit: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can save data here if needed
    navigate('/thank-you');
  };

  return (
    <div className="page-container">
      <header className="header">
        <h1>Blood Bank Management System</h1>
      </header>

      <main className="blood-request-page">
        <h2>MAKE BLOOD REQUEST</h2>
        <form className="blood-request-form" onSubmit={handleSubmit}>
          <label>
            Patient Name
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </label>

          <label>
            Patient Age
            <input type="number" name="age" value={formData.age} onChange={handleChange} required />
          </label>

          <label>
            Reason
            <input type="text" name="reason" value={formData.reason} onChange={handleChange} required />
          </label>

          <label>
            Blood Group
            <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required>
              <option value="">Choose option</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
          </label>

          <label>
            Unit (in mL)
            <input type="number" name="unit" value={formData.unit} onChange={handleChange} required />
          </label>

          <button type="submit">Submit Request</button>
        </form>
      </main>

      <footer className="footer">
        <p>&copy; 2025 Blood Bank Management System</p>
      </footer>
    </div>
  );
}

export default BloodRequest;
