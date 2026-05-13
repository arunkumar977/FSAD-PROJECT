import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Home() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/register'); // This must match the route path below
  };

  return (
    <div className="page">
      <Header />
      <main className="main-content">
        <h2>Welcome to the Online Blood Management System</h2>
        <p>Find donors, register as one, and help save lives.</p>
        <button className="cta-button" onClick={handleGetStarted}>Get Started</button>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
