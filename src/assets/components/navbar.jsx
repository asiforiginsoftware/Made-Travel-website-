
import { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', link: '#home' },
    { name: 'Destinations', link: '#destinations' },
    { name: 'Packages', link: '#packages' },
    { name: 'About Us', link: '#about' },
    { name: 'Contact', link: '#contact' },
  ]

  return (
    <header className="navbar">

      {/* Logo */}
      <a href="#home" className="navbar-logo">
        Mumbai<span> Made.</span>
        <small style={{ textAlign: 'center' }}>TRAVEL & EXPLORE</small>
      </a>

      {/* Navigation Links */}
      <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>

        {navLinks.map((item) => (
          <a
            key={item.name}
            href={item.link}
            onClick={() => setMenuOpen(false)}
          >
            {item.name}
          </a>
        ))}

        <a href="#booking" className="mobile-book">
          Book a Trip
        </a>

      </nav>

      {/* Right Side */}
      <div className="navbar-actions">

        <a href="#booking" className="book-btn">
          Book a Trip <span>↗</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

    </header>
  )
}

export default Navbar
