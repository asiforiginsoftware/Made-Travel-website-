import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { apiBaseUrl, fetchApi, fetchWithCsrf } from "../../api";

const initialForm = {
  name: "",
  country: "",
  category: "",
  image_url: "",
  description: "",
  is_published: true,
};

function AdminDestinations() {
  const location = useLocation();
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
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

    async function loadDestinations() {
      try {
        const response = await fetchApi(
          `${apiBaseUrl}/api/admin/destinations`,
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
          throw new Error(result.message || "Could not load destinations.");
        }
        if (!Array.isArray(result)) {
          throw new Error("The API returned an invalid destination list.");
        }

        if (active) setDestinations(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load destinations."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDestinations();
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

  function openEditModal(destination) {
    setEditingId(destination.id);
    setForm({
      name: destination.name,
      country: destination.country,
      category: destination.category,
      image_url: destination.image_url,
      description: destination.description,
      is_published: destination.is_published,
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
          ? `/api/admin/destinations/${editingId}`
          : "/api/admin/destinations",
        {
          method: isEditing ? "PUT" : "POST",
          body: JSON.stringify(form),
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
        throw new Error(result.message || "Could not save destination.");
      }

      setDestinations((current) =>
        isEditing
          ? current.map((destination) =>
              destination.id === editingId ? result.data : destination
            )
          : [result.data, ...current]
      );
      setMessage(result.message);
      setShowModal(false);
      resetForm();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not save destination."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(destination) {
    if (
      !window.confirm(
        `Delete "${destination.name}"? This cannot be undone.`
      )
    ) {
      return;
    }

    setDeletingId(destination.id);
    setError("");
    setMessage("");

    try {
      const response = await fetchWithCsrf(
        `/api/admin/destinations/${destination.id}`,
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
        throw new Error(result.message || "Could not delete destination.");
      }

      setDestinations((current) =>
        current.filter((entry) => entry.id !== destination.id)
      );
      setMessage(result.message);
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete destination."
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
            <h2>Destinations</h2>
            <p>Manage the places visitors can browse and book on the website.</p>
          </div>
          <button
            className="add-service-btn"
            onClick={openAddModal}
            disabled={submitting || deletingId !== null}
          >
            <Plus size={18} />
            Create Destination
          </button>
        </div>

        <div className="table-wrapper">
          <table className="services-table">
            <thead>
              <tr>
                <th>Destination</th>
                <th>Country</th>
                <th>Category</th>
                <th>Status</th>
                <th>Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan="6" className="empty-state">
                    Loading destinations...
                  </td>
                </tr>
              )}
              {destinations.map((destination) => (
                <tr key={destination.id}>
                  <td>{destination.name}</td>
                  <td>{destination.country}</td>
                  <td>{destination.category}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        destination.is_published ? "active" : "inactive"
                      }`}
                    >
                      {destination.is_published ? "Published" : "Hidden"}
                    </span>
                  </td>
                  <td>
                    <img
                      className="admin-trip-thumbnail"
                      src={destination.image_url}
                      alt=""
                    />
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="edit-btn"
                        onClick={() => openEditModal(destination)}
                        disabled={submitting || deletingId !== null}
                      >
                        <Pencil size={15} /> Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(destination)}
                        disabled={submitting || deletingId !== null}
                      >
                        <Trash2 size={15} />
                        {deletingId === destination.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && destinations.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-state">
                    No destinations yet. Create one to make it available for
                    booking.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <p>
            {destinations.length === 0
              ? "No destinations"
              : `Showing all ${destinations.length} destinations`}
          </p>
        </div>
      </section>

      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => !submitting && setShowModal(false)}
        >
          <div
            className="service-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <h2>
                {editingId !== null ? "Edit Destination" : "Create Destination"}
              </h2>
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
              <label htmlFor="destination-name">Destination name</label>
              <input
                id="destination-name"
                type="text"
                maxLength={150}
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({ ...current, name: event.target.value }))
                }
                required
              />

              <label htmlFor="destination-country">Country or region</label>
              <input
                id="destination-country"
                type="text"
                maxLength={100}
                value={form.country}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    country: event.target.value,
                  }))
                }
                required
              />

              <label htmlFor="destination-category">Category</label>
              <input
                id="destination-category"
                type="text"
                maxLength={80}
                placeholder="e.g. Beaches, Mountains, Cities"
                value={form.category}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    category: event.target.value,
                  }))
                }
                required
              />

              <label htmlFor="destination-image">Image URL</label>
              <input
                id="destination-image"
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

              <label htmlFor="destination-description">Description</label>
              <textarea
                id="destination-description"
                maxLength={2000}
                rows="4"
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                required
              />

              <label htmlFor="destination-status">Website visibility</label>
              <select
                id="destination-status"
                value={form.is_published ? "published" : "hidden"}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    is_published: event.target.value === "published",
                  }))
                }
              >
                <option value="published">Published</option>
                <option value="hidden">Hidden</option>
              </select>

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
                      ? "Update Destination"
                      : "Save Destination"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminDestinations;
