
import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import './BookingForm.css';

function BookingPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    travelDate: '',
    travelers: '1',
    packageType: 'Domestic'
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    function openPopup() {
      setIsOpen(true);
    }

    window.addEventListener('open-booking', openPopup);

    return () => {
      window.removeEventListener('open-booking', openPopup);
    };
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    setMessage('');
    setError(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setMessage('');
    setError(false);

    try {
      const result = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        }
      );

      console.log('Email sent:', result);

      setMessage(
        `Thank you ${formData.name}! Your booking request has been sent successfully.`
      );

      setFormData({
        name: '',
        email: '',
        phone: '',
        destination: '',
        travelDate: '',
        travelers: '1',
        packageType: 'Domestic'
      });

    } catch (err) {
      console.error('Email error:', err);

      setError(true);
      setMessage(
        'Sorry! Booking submission failed. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="booking-overlay"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="booking-popup"
        onClick={e => e.stopPropagation()}
      >
        <div className="popup-header">
          <div>
            <span>PLAN YOUR JOURNEY</span>
            <h2>Book Your Dream Trip</h2>
            <p>Let's plan your perfect holiday.</p>
          </div>

          <button
            type="button"
            className="popup-close"
            onClick={() => setIsOpen(false)}
          >
            &times;
          </button>
        </div>

        <form
          className="booking-form"
          onSubmit={handleSubmit}
        >

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              placeholder="Phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Destination</label>
            <select
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              required
            >
              <option value="">Select Destination</option>
              <option value="Bali">Bali</option>
              <option value="Dubai">Dubai</option>
              <option value="Maldives">Maldives</option>
              <option value="Goa">Goa</option>
              <option value="Kerala">Kerala</option>
              <option value="Manali">Manali</option>
              <option value="Singapore">Singapore</option>
              <option value="Thailand">Thailand</option>
              <option value="Europe">Europe</option>
              <option value="Umrah">Umrah</option>
            </select>
          </div>

          <div className="form-group">
            <label>Travel Date</label>
            <input
              type="date"
              name="travelDate"
              min={new Date().toISOString().split('T')[0]}
              value={formData.travelDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Travelers</label>
            <select
              name="travelers"
              value={formData.travelers}
              onChange={handleChange}
            >
              <option value="1">1 Traveler</option>
              <option value="2">2 Travelers</option>
              <option value="3">3 Travelers</option>
              <option value="4">4 Travelers</option>
              <option value="5">5 Travelers</option>
              <option value="6+">6+ Travelers</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label>Package Type</label>
            <select
              name="packageType"
              value={formData.packageType}
              onChange={handleChange}
            >
              <option value="Domestic">Domestic Tour</option>
              <option value="International">International Tour</option>
              <option value="Honeymoon">Honeymoon Package</option>
              <option value="Family">Family Package</option>
              <option value="Umrah">Umrah Package</option>
            </select>
          </div>

          <button
            type="submit"
            className="booking-submit"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Submit Booking ↗'}
          </button>

          {message && (
            <p
              className="booking-success"
              style={{
                color: error ? 'red' : 'green'
              }}
            >
              {message}
            </p>
          )}

        </form>
      </div>
    </div>
  );
}

export default BookingPopup;
