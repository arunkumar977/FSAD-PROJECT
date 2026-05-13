import Header from "../components/Header";
import Footer from "../components/Footer";
import "./StaticPages.css";

function About() {
  return (
    <div className="static-page">
      <Header />
      <main className="content">
        <h1>About the Online Blood Management System</h1>
        <p>The Online Blood Management System is a web-based platform designed to streamline...</p>

        <h3>📌 Project Purpose</h3>
        <p>In emergencies, every second counts. This system serves as a bridge...</p>

        <h3>⭐ Key Features</h3>
        <ul>
          <li>🔍 Search by blood group & location</li>
          <li>❤️ Register & manage availability</li>
          <li>📩 Request blood directly</li>
          <li>👤 Maintain profile with donor history</li>
        </ul>

        <h3>🛠️ Technologies Used</h3>
        <ul>
          <li>React, Node.js, MongoDB/MySQL, JWT/Sessions, CSS/Bootstrap</li>
        </ul>

        <h3>🎯 Vision</h3>
        <p>To build a national network of verified donors and reduce hospital shortages.</p>

        <h3>🤝 Get Involved</h3>
        <p>Email us: <a href="mailto:support@bloodconnect.org">support@bloodconnect.org</a></p>
      </main>
      <Footer />
    </div>
  );
}

export default About;
