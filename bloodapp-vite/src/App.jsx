import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import './styles/main.css';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SearchBlood from './pages/SearchBlood';
import Dashboard from './pages/Dashboard';
import DonateBlood from './pages/DonateBlood';
import BloodRequest from './pages/BloodRequest';
import DonorDetails from "./pages/DonorDetails";
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import ThankYou1 from './pages/ThankYou1';
import Hospitals from './pages/Hospitals';
import DonorRegistration from "./pages/DonorRegistration";
import DonorSubmissionSuccess from "./pages/DonorSubmissionSuccess";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<SearchBlood />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/donate" element={<DonateBlood />} />
        <Route path="/request" element={<BloodRequest />} />
        <Route path="/donor-details" element={<DonorDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
       <Route path="/thank-you" element={<ThankYou1 />} />
       <Route path="/hospitals" element={<Hospitals />} />
       <Route path="/donor-registration" element={<DonorRegistration />} />
       <Route path="/donor-submission-success" element={<DonorSubmissionSuccess />} />
      </Routes>
    </Router>
  );
}

export default App;