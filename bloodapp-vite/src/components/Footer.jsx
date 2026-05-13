import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 Online Blood Management System</p>
      <div className="footer-links">
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/privacy">Privacy</Link>
      </div>
    </footer>
  );
}

export default Footer;