import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <h1>Blood Management System</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/search">Search Blood</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
}

export default Header;