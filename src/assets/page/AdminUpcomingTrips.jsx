import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { apiBaseUrl, fetchApi, fetchWithCsrf } from "../../api";

const initialForm = {
  title: "",
  location: "",
  price: "",
  image_url: "",
};

const formatCurrency = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price));

function AdminUpcomingTrips() {
  const location = useLocation();
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTrips() {
      try {
        const response = await fetchApi(
          `${apiBaseUrl}/api/admin/upcoming-trips`,
          {
            credentials: "include",
            headers: { Accept: "application/json" },
          }
        );

        if (response.status === 401) {
          navigate("/login", {
            replace: true,
            state: { from: location.pathname },
          });
          return;
        }

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Could not load upcoming trips.");
        }
        if (!Array.isArray(result)) {
          throw new Error("The API returned an invalid upcoming trips list.");
        }

        if (active) setTrips(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load upcoming trips."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadTrips();
    return () => {
      active = false;
    };
  }, [location.pathname, navigate]);

  function resetForm() {
    setForm(initialForm);
    setEditingId(null);
  }

  function openAddModal() {
    resetForm();
    setError("");
    setMessage("");
    setShowModal(true);
  }

  function openEditModal(trip) {
    setEditingId(trip.id);
    setForm({
      title: trip.title,
      location: trip.location,
      price: String(trip.price),
      image_url: trip.image_url,
    });
    setError("");
    setMessage("");
    setShowModal(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const isEditing = editingId !== null;
      const response = await fetchWithCsrf(
        isEditing
          ? `/api/admin/upcoming-trips/${editingId}`
          : "/api/admin/upcoming-trips",
        {
          method: isEditing ? "PUT" : "POST",
          body: JSON.stringify({ ...form, price: Number(form.price) }),
        }
      );
      const result = await response.json();

      if (response.status === 401) {
        navigate("/login", {
          replace: true,
          state: { from: location.pathname },
        });
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not save upcoming trip.");
      }

      setTrips((current) =>
        isEditing
          ? current.map((trip) => (trip.id === editingId ? result.data : trip))
          : [result.data, ...current]
      );
      setMessage(result.message);
      setShowModal(false);
      resetForm();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not save upcoming trip."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(trip) {
    if (!window.confirm(`Delete "${trip.title}"? This cannot be undone.`)) {
      return;
    }

    setDeletingId(trip.id);
    setError("");
    setMessage("");

    try {
      const response = await fetchWithCsrf(
        `/api/admin/upcoming-trips/${trip.id}`,
        {
          method: "DELETE",
          body: JSON.stringify({}),
        }
      );
      const result = await response.json();

      if (response.status === 401) {
        navigate("/login", {
          replace: true,
          state: { from: location.pathname },
        });
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not delete upcoming trip.");
      }

      setTrips((current) => current.filter((entry) => entry.id !== trip.id));
      setMessage(result.message);
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete upcoming trip."
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <>
      <section className="attestation-card">
        {error && (
          <p className="admin-alert admin-alert-error" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="admin-alert admin-alert-success" role="status">
            {message}
          </p>
        )}

        <div className="section-heading">
          <div>
            <h2>Upcoming Trips</h2>
            <p>Trips saved here are shown on the public website.</p>
          </div>
          <button
            className="add-service-btn"
            onClick={openAddModal}
            disabled={submitting || deletingId !== null}
          >
            <Plus size={18} />
            Add Trip
          </button>
        </div>

        <div className="table-wrapper">
          <table className="services-table">
            <thead>
              <tr>
                <th>Trip</th>
                <th>Location</th>
                <th>Price</th>
                <th>Website Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan="5" className="empty-state">
                    Loading upcoming trips...
                  </td>
                </tr>
              )}
              {trips.map((trip) => (
                <tr key={trip.id}>
                  <td>{trip.title}</td>
                  <td>{trip.location}</td>
                  <td>{formatCurrency(trip.price)}</td>
                  <td>
                    <img
                      className="admin-trip-thumbnail"
                      src={trip.image_url}
                      alt=""
                    />
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="edit-btn"
                        onClick={() => openEditModal(trip)}
                        disabled={submitting || deletingId !== null}
                      >
                        <Pencil size={15} /> Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(trip)}
                        disabled={submitting || deletingId !== null}
                      >
                        <Trash2 size={15} />
                        {deletingId === trip.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && trips.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No upcoming trips yet. Add one to show it on the website.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <p>
            {trips.length === 0
              ? "No upcoming trips"
              : `Showing all ${trips.length} upcoming trips`}
          </p>
        </div>
      </section>

      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => !submitting && setShowModal(false)}
        >
          <div className="service-modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId !== null ? "Edit Trip" : "Add Upcoming Trip"}</h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                disabled={submitting}
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>

            {error && (
              <p className="admin-alert admin-alert-error" role="alert">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit}>
              <label htmlFor="trip-title">Trip name</label>
              <input
                id="trip-title"
                type="text"
                maxLength={150}
                placeholder="e.g. Island Escape"
                value={form.title}
                onChange={(event) =>
                  setForm((current) => ({ ...current, title: event.target.value }))
                }
                required
              />

              <label htmlFor="trip-location">Location</label>
              <input
                id="trip-location"
                type="text"
                maxLength={150}
                placeholder="e.g. Maldives"
                value={form.location}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    location: event.target.value,
                  }))
                }
                required
              />

              <label htmlFor="trip-price">Price (₹)</label>
              <input
                id="trip-price"
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter trip price"
                value={form.price}
                onChange={(event) =>
                  setForm((current) => ({ ...current, price: event.target.value }))
                }
                required
              />

              <label htmlFor="trip-image">Image URL</label>
              <input
                id="trip-image"
                type="url"
                maxLength={2048}
                placeholder="https://..."
                value={form.image_url}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    image_url: event.target.value,
                  }))
                }
                required
              />

              <div className="modal-buttons">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button type="submit" className="save-btn" disabled={submitting}>
                  {submitting
                    ? "Saving..."
                    : editingId !== null
                      ? "Update Trip"
                      : "Save Trip"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminUpcomingTrips;
