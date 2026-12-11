import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import AboutPage from './AboutPage';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', link: '/' },
    { name: 'Destinations', link: '/#destinations' },
    { name: 'Packages', link: '/#packages' },
    { name: 'About Us', link: '/about' },
    { name: 'Contact', link: '/#contact' },
  ];

  // Open Booking Popup
  const openBookingPopup = () => {
    setMenuOpen(false);

    window.dispatchEvent(new Event('open-booking'));
  };

  return (
    <header className="navbar">

      {/* Logo */}
      <Link
        to="/"
        className="navbar-logo"
        onClick={() => setMenuOpen(false)}
      >
        Mumbai<span> Made.</span>
        <small>TRAVEL & EXPLORE</small>
      </Link>

      {/* Navigation Links */}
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

        {/* Mobile button inside navigation */}
        <button
          className="mobile-book"
          onClick={() => window.dispatchEvent(new Event('open-booking'))}
        >
          Book a Trip ↗
        </button>

      </nav>

      {/* Desktop button outside navigation */}
      <div className="navbar-actions">
        <button
          className="desktop-book"
          onClick={() => window.dispatchEvent(new Event('open-booking'))}
        >
          Book a Trip ↗
        </button>
      </div>

    </header>
  );
}

export default Navbar;
