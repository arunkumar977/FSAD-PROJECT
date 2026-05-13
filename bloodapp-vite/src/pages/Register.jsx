import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import axios from 'axios';

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", bloodGroup: "" });
  const [message, setMessage] = useState("");

  // Handle form input change
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  // Handle form submission
  const handleSubmit = async e => {
    e.preventDefault();
    console.log("Registering:", form);
    // Inside handleSubmit, after successful POST
localStorage.setItem("latestDonor", JSON.stringify(form));

 const existingDonors = JSON.parse(localStorage.getItem("donors")) || [];
existingDonors.push(form);
localStorage.setItem("donors", JSON.stringify(existingDonors));

    try {
      // Sending a POST request to the backend register API
      const response = await axios.post('http://localhost:8083/api/donors/register', form);
      setMessage("Registration Successful!");
      console.log("Response:", response.data);
    } catch (error) {
      setMessage("Registration Failed.");
      if (error.response) {
        console.error("Error response:", error.response.data); // Log error response
      } else {
        console.error("Error:", error.message); // Log network errors
      }
    }
  };

  return (
    <div className="page">
      <Header />
      <main className="main-content">
        <h2>Register as a Donor</h2>
        <p>Join us to save lives by registering as a donor.</p>
        <form className="form" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <select
            name="bloodGroup"
            onChange={handleChange}
            value={form.bloodGroup}
            required
          >
            <option value="" disabled>Select Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
          <button type="submit">Register</button>
        </form>
        {message && <p>{message}</p>}
      </main>
      <Footer />
    </div>
  );
}

export default Register;
