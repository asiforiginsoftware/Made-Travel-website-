
import { useEffect, useRef, useState } from 'react';
import { fetchWithCsrf } from '../../api';
import './BookingForm.css';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  destination: '',
  travelDate: '',
  travelers: '1',
  packageType: 'Domestic'
};

function getTodayDate() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().split('T')[0];
}

function BookingPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const closeRef = useRef(null);

  // OPEN BOOKING POPUP AND SELECT PACKAGE
  useEffect(() => {
    function openPopup(event) {
      const selectedPackage = event.detail;

      if (selectedPackage) {
        setFormData(previous => ({
          ...previous,
          destination:
            selectedPackage.destination || previous.destination,
          packageType:
            selectedPackage.packageType || previous.packageType
        }));
      }

      setIsOpen(true);
      setSubmitted(false);
      setMessage('');
      setError(false);
    }

    window.addEventListener('open-booking', openPopup);

    return () => {
      window.removeEventListener('open-booking', openPopup);
    };
  }, []);

  // POPUP ACCESSIBILITY AND ESCAPE KEY
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeRef.current?.focus();

    function handleEscape(event) {
      if (event.key === 'Escape' && !loading) {
        setIsOpen(false);
      }
    }

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, loading]);

  function closePopup() {
    if (!loading) {
      setIsOpen(false);
    }
  }

  // HANDLE FORM INPUTS
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(previous => ({
      ...previous,
      [name]: value
    }));

    setMessage('');
    setError(false);
  }

  // SAVE BOOKING REQUEST THROUGH THE LARAVEL API
  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage('');
    setError(false);

    try {
      const response = await fetchWithCsrf('/api/bookings', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          destination: formData.destination,
          travel_date: formData.travelDate,
          travelers: formData.travelers,
          package_type: formData.packageType
        })
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Booking could not be saved.');
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Booking submission error:', err);
      setError(true);
      setMessage(
        err instanceof TypeError
          ? 'Could not connect to the booking service. Check that the Laravel API and MySQL are running.'
          : err instanceof Error
          ? err.message
          : 'We could not save your booking. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  // RESET BOOKING
  function resetBooking() {
    setFormData(initialFormData);
    setSubmitted(false);
    setMessage('');
    setError(false);
  }

  if (!isOpen) return null;

  return (
    <div className="booking-overlay" onClick={closePopup}>
      <div
        className="booking-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        onClick={event => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="popup-close"
          onClick={closePopup}
          disabled={loading}
          aria-label="Close booking popup"
        >
          &times;
        </button>

        {/* LEFT SIDE: BOOKING FORM */}

        <section className="booking-main">
          <div className="popup-header">
            <span className="popup-eyebrow">PLAN YOUR JOURNEY</span>
            <h2 id="booking-title">Book Your Dream Trip</h2>
            <p>Tell us a little about your next adventure.</p>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="booking-name">Full Name</label>
              <input
                id="booking-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                maxLength="80"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="booking-email">Email Address</label>
              <input
                id="booking-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="booking-phone">Phone Number</label>
              <input
                id="booking-phone"
                type="tel"
                name="phone"
                placeholder="Include country code"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9+(). -]{7,20}"
                title="Enter a valid phone number."
                autoComplete="tel"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="booking-destination">Destination</label>
              <select
                id="booking-destination"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                required
              >
                <option value="">Choose destination</option>
                {formData.destination &&
                  ![
                    'Bali',
                    'Dubai',
                    'Maldives',
                    'Goa',
                    'Kerala',
                    'Manali',
                    'Singapore',
                    'Thailand',
                    'Europe',
                    'Umrah'
                  ].includes(formData.destination) && (
                    <option value={formData.destination}>
                      {formData.destination}
                    </option>
                  )}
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
              <label htmlFor="booking-date">Travel Date</label>
              <input
                id="booking-date"
                type="date"
                name="travelDate"
                min={getTodayDate()}
                value={formData.travelDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="booking-travelers">
                Number of Travelers
              </label>
              <select
                id="booking-travelers"
                name="travelers"
                value={formData.travelers}
                onChange={handleChange}
              >
                <option value="1">1 Traveler</option>
                <option value="2">2 Travelers</option>
                <option value="3">3 Travelers</option>
                <option value="4">4 Travelers</option>
                <option value="5">5 Travelers</option>
                <option value="6">6+ Travelers</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label htmlFor="booking-package">Package Type</label>
              <select
                id="booking-package"
                name="packageType"
                value={formData.packageType}
                onChange={handleChange}
              >
                {formData.packageType &&
                  ![
                    'Domestic',
                    'International',
                    'Honeymoon',
                    'Family',
                    'Umrah'
                  ].includes(formData.packageType) && (
                    <option value={formData.packageType}>
                      {formData.packageType}
                    </option>
                  )}
                <option value="Domestic">Domestic Tour</option>
                <option value="International">International Tour</option>
                <option value="Honeymoon">Honeymoon Package</option>
                <option value="Family">Family Package</option>
                <option value="Umrah">Umrah Package</option>
              </select>
            </div>

            <p className="booking-note">
              Your details will only be used to respond to your travel enquiry.
            </p>

            {message && (
              <p
                className={`booking-message ${error ? 'error' : ''}`}
                role="alert"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="booking-submit"
              disabled={loading || submitted}
            >
              {loading
                ? 'Sending Request...'
                : submitted
                  ? 'Request Sent ✓'
                  : 'Submit Booking ↗'}
            </button>
          </form>
        </section>

        {/* RIGHT SIDE: TRIP INFORMATION / CONFIRMATION */}

        <aside
          className={`booking-side ${
            submitted ? 'booking-side-success' : ''
          }`}
        >
          {!submitted ? (
            <>
              <div className="side-decoration">
                <span className="side-plane">✈</span>
              </div>

              <span className="side-eyebrow">YOUR NEXT ADVENTURE</span>

              <h3>Make memories that last a lifetime.</h3>

              <p>
                From beautiful beaches to unforgettable city escapes,
                your next journey starts with a simple booking request.
              </p>

              <div className="side-benefits">
                <div><span>✓</span> Personalised travel assistance</div>
                <div><span>✓</span> Tailored holiday packages</div>
                <div><span>✓</span> Friendly booking support</div>
              </div>

              <div className="side-bottom">
                <span>TRAVELMATE</span>
                <p>Discover the world. Your way.</p>
              </div>
            </>
          ) : (
            <div className="booking-confirmation">
              <div className="confirmation-icon">✓</div>

              <span className="side-eyebrow">REQUEST RECEIVED</span>

              <h3>Thank you, {formData.name}!</h3>

              <p>
                Your travel enquiry has been sent successfully.
                Our team can follow up using your contact details.
              </p>

              <div className="booking-summary">
                <h4>Your Trip Details</h4>

                <div className="summary-row">
                  <span>Destination</span>
                  <strong>{formData.destination}</strong>
                </div>

                <div className="summary-row">
                  <span>Travel Date</span>
                  <strong>{formData.travelDate}</strong>
                </div>

                <div className="summary-row">
                  <span>Travelers</span>
                  <strong>{formData.travelers}</strong>
                </div>

                <div className="summary-row">
                  <span>Package</span>
                  <strong>{formData.packageType}</strong>
                </div>
              </div>

              <button
                type="button"
                className="booking-submit"
                onClick={closePopup}
              >
                Done
              </button>

              <button
                type="button"
                className="another-booking-btn"
                onClick={resetBooking}
              >
                Plan another trip
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default BookingPopup;
