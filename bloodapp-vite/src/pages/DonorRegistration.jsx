import { useState } from "react";
import { useNavigate } from "react-router-dom"; // Added for redirection
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./DonorRegistration.css";

function DonorRegistration() {
  const navigate = useNavigate(); // Initialize navigate

  const [form, setForm] = useState({
    name: "",
    age: "",
    weight: "",
    email: "",
    bloodGroup: "",
    healthConsent: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.healthConsent) {
      alert("Please confirm you meet all health criteria.");
      return;
    }
    console.log("Form submitted:", form);

    // Redirect to the success page after submission
    navigate("/donor-submission-success");
  };

  return (
    <div className="page">
      <Header />
      <main className="main-content">
        <h2 className="form-title">📝 Blood Donor Registration Form</h2>
        <form className="donor-form" onSubmit={handleSubmit}>
          <label>
            Full Name:
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
            />
          </label>

          <label>
            Age:
            <input
              type="number"
              name="age"
              required
              value={form.age}
              onChange={handleChange}
            />
          </label>

          <label>
            Weight (kg):
            <input
              type="number"
              name="weight"
              required
              value={form.weight}
              onChange={handleChange}
            />
          </label>

          <label>
            Email:
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
            />
          </label>

          <label>
            Blood Group:
            <select
              name="bloodGroup"
              required
              value={form.bloodGroup}
              onChange={handleChange}
            >
              <option value="">--Select--</option>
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

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="healthConsent"
              checked={form.healthConsent}
              onChange={handleChange}
            />
            I confirm that I meet all health requirements for donating blood.
          </label>

          <button type="submit" className="cta-button1">
            Submit
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
}

export default DonorRegistration;
