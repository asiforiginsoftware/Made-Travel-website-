import { useState } from "react";
import "./Footer.css";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    alert("Thank you for subscribing to Mumbai Made!");
    setEmail("");
  };

  return (
    <footer className="travel-footer">
      <div className="footer-container">

        {/* Newsletter Section */}
        <div className="footer-newsletter">
          <div>
            <span className="footer-label">EXPLORE MORE</span>
            <h2>Make your next journey unforgettable.</h2>
            <p>
              Get travel inspiration, destination guides
              and exclusive travel updates.
            </p>
          </div>

          <form
            className="newsletter-form"
            onSubmit={handleSubscribe}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe ↗</button>
          </form>
        </div>

        <div className="footer-divider"></div>

        {/* Main Footer */}
        <div className="footer-main">

          <div className="footer-brand">
            <a href="/" className="footer-logo">
              Mumbai<span> Made.</span>
            </a>

            <p>
              Your journey. Your plan. Your world.
              Discover beautiful destinations and
              create memories that last forever.
            </p>

            <div className="footer-socials">
              <a href="https://instagram.com" aria-label="Instagram">IG</a>
              <a href="https://facebook.com" aria-label="Facebook">FB</a>
              <a href="https://youtube.com" aria-label="YouTube">YT</a>
              <a href="https://linkedin.com" aria-label="LinkedIn">IN</a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="/explore">Destinations</a>
            <a href="/experiences">Experiences</a>
            <a href="/map">Travel Map</a>
            <a href="/blog">Travel Stories</a>
          </div>

          <div className="footer-links">
            <h3>Plan Your Trip</h3>
            <a href="/create-trip">Create a Trip</a>
            <a href="/my-trips">My Trips</a>
            <a href="/wishlist">Wishlist</a>
            <a href="/toolkit">Travel Toolkit</a>
          </div>

          <div className="footer-links">
            <h3>Company</h3>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
            <a href="/community">Community</a>
            <a href="/faq">FAQs</a>
          </div>

          <div className="footer-links">
            <h3>Support</h3>
            <a href="/help">Help Center</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
            <a href="/feedback">Feedback</a>
          </div>

        </div>

        <div className="footer-divider"></div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Mumbai Made.
            All rights reserved.
          </p>

          <p>Made for travellers, by travellers. ✈</p>

          <a href="#top">Back to top ↑</a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
