import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import './Dashboard.css';

function Dashboard() {
  const latestDonor = JSON.parse(localStorage.getItem("latestDonor"));

  return (
    <div className="page">
      <Header />
      <div className="top-banner">💉 Blood Saves Lives - Donate Today!</div>

      <main className="main-content dashboard">
        <section className="dashboard-header">
          <h2>Welcome to the Blood Management Dashboard</h2>
          <p className="tagline">
            A platform to manage blood donations, requests, and lifesaving support.
          </p>
        </section>

        <section className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Search Blood</h3>
            <p>Find donors nearby by blood group and location.</p>
            <Link to="/search" className="dash-btn">🔍 Search Now</Link>
          </div>

          <div className="dashboard-card">
            <h3>Donate Blood</h3>
            <p>Register to donate and help someone in need.</p>
            <Link to="/donate" className="dash-btn">❤️ Donate Now</Link>
          </div>

          <div className="dashboard-card">
            <h3>Request Blood</h3>
            <p>Urgently need blood? Post a request immediately.</p>
            <Link to="/request" className="dash-btn">📩 Request Now</Link>
          </div>
        </section>

        {latestDonor && (
          <section className="user-info">
            <h3>👤 Logged in as: {latestDonor.name}</h3>
            <p>🩸 Blood Group: {latestDonor.bloodGroup}</p>
            <p>📧 Email: {latestDonor.email}</p>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;
