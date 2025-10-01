import "./Navbar.css";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* ✅ Logo Section */}
      <Link to="/" className="logo">
        <img src="/pearl.png" alt="Pearl Logo" />
        
      </Link>

      {/* ✅ Navigation Links */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/products">Beauty Products</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <Link to="/login">
        <button className="login-btn">Login</button>
      </Link>
    </nav>
  );
}
