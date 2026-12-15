
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', link: '/' },
    { name: 'Destinations', link: '/destinations' },
    { name: 'Packages', link: '/packages' },
    { name: 'About Us', link: '/about' },
    { name: 'Contact', link: '/contact' },
  ];

  const openBookingPopup = () => {
    setMenuOpen(false);
    window.dispatchEvent(new Event('open-booking'));
  };

  return (
    <header className="navbar">
      <Link
        to="/"
        className="navbar-logo"
        onClick={() => setMenuOpen(false)}
      >
        Mumbai<span> Made.</span>
        <small>TRAVEL & EXPLORE</small>
      </Link>

      <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
        {navLinks.map((item) => (
          <Link
            key={item.name}
            to={item.link}
            onClick={() => setMenuOpen(false)}
          >
            {item.name}
          </Link>
        ))}

        <button
          className="mobile-book"
          onClick={openBookingPopup}
        >
          Book a Trip ↗
        </button>
      </nav>

      <div className="navbar-actions">
        <button
          className="desktop-book"
          onClick={openBookingPopup}
        >
          Book a Trip ↗
        </button>
        <Link to="/login" className="login-nav-btn">
          Login
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
