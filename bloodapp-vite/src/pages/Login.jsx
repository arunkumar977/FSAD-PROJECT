import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import axios from 'axios';

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");  // To display messages (success or error)
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Logging in:", form);

    try {
      // Sending the POST request to the backend login API
      const response = await axios.post('http://localhost:8083/api/donors/login', form);
      
      if (response.status === 200) {
        setMessage("Login Successful!");
        console.log("Response:", response.data);

        // Save user info to localStorage for use in dashboard
        localStorage.setItem("latestDonor", JSON.stringify(response.data));

        // Redirect to dashboard
        navigate("/dashboard");
      }
    } catch (error) {
      setMessage("Login Failed.");
      console.error("Error:", error.response ? error.response.data : error.message);
    }
  };

  return (
    <div className="page">
      <Header />
      <main className="main-content">
        <h2>Login</h2>
        <p>Access your account to manage donations.</p>
        <form className="form" onSubmit={handleSubmit}>
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>
        {message && <p>{message}</p>}
      </main>
      <Footer />
    </div>
  );
}

export default Login;
