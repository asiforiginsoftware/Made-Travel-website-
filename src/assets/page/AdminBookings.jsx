import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiBaseUrl, fetchApi } from "../../api";

function formatTravelDate(value) {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString();
}

function AdminBookings() {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadBookings() {
      try {
        const response = await fetchApi(`${apiBaseUrl}/api/admin/bookings`, {
          credentials: "include",
          headers: { Accept: "application/json" },
        });

        if (response.status === 401) {
          navigate("/login", {
            replace: true,
            state: { from: location.pathname },
          });
          return;
        }

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Could not load bookings.");
        }
        if (!Array.isArray(result)) {
          throw new Error("The API returned an invalid booking list.");
        }

        if (active) setBookings(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load bookings."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBookings();
    return () => {
      active = false;
    };
  }, [location.pathname, navigate]);

  return (
    <section className="attestation-card">
      {error && (
        <p className="admin-alert admin-alert-error" role="alert">
          {error}
        </p>
      )}

      <div className="section-heading">
        <div>
          <h2>Customer Bookings</h2>
          <p>Travel requests submitted through the website.</p>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="services-table bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Destination</th>
              <th>Travel Date</th>
              <th>Travelers</th>
              <th>Package</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan="8" className="empty-state">
                  Loading bookings...
                </td>
              </tr>
            )}
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.full_name}</td>
                <td>{booking.email}</td>
                <td>{booking.phone}</td>
                <td>{booking.destination}</td>
                <td>{formatTravelDate(booking.travel_date)}</td>
                <td>{booking.travelers}</td>
                <td>{booking.package_type}</td>
              </tr>
            ))}
            {!loading && bookings.length === 0 && !error && (
              <tr>
                <td colSpan="8" className="empty-state">
                  No bookings have been submitted yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <p>
          {bookings.length === 0
            ? "No bookings"
            : `Showing all ${bookings.length} bookings`}
        </p>
      </div>
    </section>
  );
}

export default AdminBookings;
