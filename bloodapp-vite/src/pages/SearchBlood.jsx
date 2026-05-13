import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function SearchBlood() {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    const savedDonors = JSON.parse(localStorage.getItem("donors")) || [];
    setDonors(savedDonors);
  }, []);

  return (
    <div className="page">
      <Header />
      <main className="main-content">
        <h2>Search for Blood Donors</h2>
        {donors.length > 0 ? (
          <div>
            <h3>Available Donors:</h3>
            <ul>
              {donors.map((donor, index) => (
                <li key={index}>
                  <strong>{donor.name}</strong> — {donor.bloodGroup} — {donor.email}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p>No donors registered yet.</p>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default SearchBlood;
