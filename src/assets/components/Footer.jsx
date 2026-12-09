
import { useState } from "react";
import "./Footer.css";

const galleryImages = [
  "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=500",
  "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=500",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
];

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    alert("Thank you for subscribing!");
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="travel-footer">

      {/* Newsletter Section */}
      <section className="footer-newsletter">
        <span className="footer-tag">EXPLORE MORE • TRAVEL MORE</span>

        <h2>
          SUBSCRIBE NOW FOR
          <br />
          UNBEATABLE TRAVEL OFFERS!
        </h2>

        <form
          className="subscribe-form"
          onSubmit={handleSubscribe}
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">
            Subscribe <span>↗</span>
          </button>
        </form>

        <p className="privacy-text">
          We are committed to protecting your privacy.
        </p>
      </section>

      {/* Image Gallery */}
      <section className="footer-gallery">
        <div className="gallery-track">
          {[...galleryImages, ...galleryImages].map((image, index) => (
            <div className="gallery-item" key={index}>
              <img src={image} alt={`Travel destination ${index + 1}`} />
              <div className="gallery-overlay">
                <span>EXPLORE NOW ↗</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Bottom */}
      <div className="footer-bottom">

        <p className="copyright">
          © Copyright 2026 Mumbai Made
        </p>

        <nav className="footer-links" style={{ alignItems: "center" }}>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/destination">Destination</a>
          <a href="/package">Packages</a>
          <a href="/contact">Contact</a>
        </nav>

        <div className="footer-socials">
          <a href="#" aria-label="Instagram">ig</a>
          <a href="#" aria-label="X">𝕏</a>
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="YouTube">▶</a>
        </div>

        <button
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          ↑
        </button>

      </div>
    </footer>
  );
}

export default Footer;
