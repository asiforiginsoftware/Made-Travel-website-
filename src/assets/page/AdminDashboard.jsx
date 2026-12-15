import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { apiBaseUrl, fetchWithCsrf } from "../../api";
import "./AdminDashboard.css";

const initialForm = {
  title: "",
  country: "",
  category: "",
  days: "1",
  price: "",
  old_price: "",
  image_url: "",
  description: "",
  is_published: true,
};

const suggestedCategories = [
  "Domestic",
  "International",
  "Honeymoon",
  "Family",
  "Umrah",
];

function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingPackageId, setEditingPackageId] = useState(null);
  const [deletingPackageId, setDeletingPackageId] = useState(null);
  const [accessDenied, setAccessDenied] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPackages() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/admin/packages`, {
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

        if (response.status === 403) {
          if (active) setAccessDenied(true);
          return;
        }

        if (!response.ok) {
          throw new Error(result.message || "Could not load packages.");
        }

        if (active) setPackages(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load packages."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPackages();
    return () => {
      active = false;
    };
  }, [location.pathname, navigate]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function startEditing(item) {
    setEditingPackageId(item.id);
    setFormData({
      title: item.title,
      country: item.country,
      category: item.category,
      days: String(item.days),
      price: String(item.price),
      old_price:
        item.old_price === null || item.old_price === undefined
          ? ""
          : String(item.old_price),
      image_url: item.image_url || "",
      description: item.description,
      is_published: item.is_published,
    });
    setError("");
    setMessage("");
  }

  function cancelEditing() {
    setEditingPackageId(null);
    setFormData(initialForm);
    setError("");
    setMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const isEditing = editingPackageId !== null;
      const response = await fetchWithCsrf(
        isEditing
          ? `/api/admin/packages/${editingPackageId}`
          : "/api/admin/packages",
        {
          method: isEditing ? "PUT" : "POST",
        body: JSON.stringify({
          ...formData,
          days: Number(formData.days),
          price: Number(formData.price),
          old_price: formData.old_price ? Number(formData.old_price) : null,
        }),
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
        const validationMessage = result.errors
          ? Object.values(result.errors).flat()[0]
          : result.message;
        throw new Error(
          validationMessage ||
            `Could not ${isEditing ? "update" : "create"} package.`
        );
      }

      if (isEditing) {
        setPackages((current) =>
          current.map((item) =>
            item.id === editingPackageId ? result.data : item
          )
        );
        setEditingPackageId(null);
      } else {
        setPackages((current) => [result.data, ...current]);
      }

      setFormData(initialForm);
      setMessage(result.message);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not save package."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete "${item.title}"? This cannot be undone.`)) {
      return;
    }

    setDeletingPackageId(item.id);
    setError("");
    setMessage("");

    try {
      const response = await fetchWithCsrf(
        `/api/admin/packages/${item.id}`,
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
        throw new Error(result.message || "Could not delete package.");
      }

      setPackages((current) => current.filter((entry) => entry.id !== item.id));
      if (editingPackageId === item.id) {
        setEditingPackageId(null);
        setFormData(initialForm);
      }
      setMessage(result.message);
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete package."
      );
    } finally {
      setDeletingPackageId(null);
    }
  }

  async function handleLogout() {
    setError("");

    try {
      const response = await fetchWithCsrf("/api/logout", {
        method: "POST",
        body: JSON.stringify({}),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not sign out.");
      }

      navigate("/login", { replace: true });
    } catch (logoutError) {
      setError(
        logoutError instanceof Error
          ? logoutError.message
          : "Could not sign out."
      );
    }
  }

  if (accessDenied) {
    return (
      <main className="admin-page">
        <section className="admin-panel admin-denied">
          <h1>Admin access required</h1>
          <p>This account cannot manage tour packages.</p>
          <Link to="/">Return to the website</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <section className="admin-panel">
        <header className="admin-header">
          <div>
            <p className="admin-eyebrow">MUMBAI MADE · ADMIN</p>
            <h1>Tour packages</h1>
            <p>Create packages to publish them on the website.</p>
          </div>
          <div className="admin-header-actions">
            <Link to="/#packages">View website</Link>
            <button type="button" onClick={handleLogout}>
              Sign out
            </button>
          </div>
        </header>

        {error && <p className="admin-alert admin-alert-error" role="alert">{error}</p>}
        {message && <p className="admin-alert admin-alert-success" role="status">{message}</p>}

        <div className="admin-content">
          <form className="admin-form" onSubmit={handleSubmit}>
            <h2>{editingPackageId ? "Edit package" : "Add a tour package"}</h2>

            <div className="admin-form-grid">
              <label>
                Package name
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  maxLength={150}
                  required
                />
              </label>

              <label>
                Destination / country
                <input
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </label>

              <label>
                Tour category
                <input
                  name="category"
                  list="tour-categories"
                  value={formData.category}
                  onChange={handleChange}
                  maxLength={80}
                  placeholder="Choose or enter a category"
                  required
                />
                <datalist id="tour-categories">
                  {[...new Set([
                    ...suggestedCategories,
                    ...packages.map((item) => item.category),
                  ])].map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </label>

              <label>
                Duration (days)
                <input
                  name="days"
                  type="number"
                  min="1"
                  max="365"
                  value={formData.days}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Price (₹)
                <input
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Previous price (₹, optional)
                <input
                  name="old_price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.old_price}
                  onChange={handleChange}
                />
              </label>

              <label className="admin-form-full">
                Image URL (optional)
                <input
                  name="image_url"
                  type="url"
                  value={formData.image_url}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </label>

              <label className="admin-form-full">
                Description
                <textarea
                  name="description"
                  rows="4"
                  maxLength={2000}
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <label className="admin-publish-toggle">
              <input
                name="is_published"
                type="checkbox"
                checked={formData.is_published}
                onChange={handleChange}
              />
              Publish on the website immediately
            </label>

            <button className="admin-submit" type="submit" disabled={submitting}>
              {submitting
                ? "Saving package..."
                : editingPackageId
                  ? "Save changes"
                  : "Add package"}
            </button>
            {editingPackageId !== null && (
              <button
                className="admin-cancel-edit"
                type="button"
                onClick={cancelEditing}
                disabled={submitting}
              >
                Cancel edit
              </button>
            )}
          </form>

          <section className="admin-package-list">
            <div className="admin-list-heading">
              <h2>Existing packages</h2>
              <span>{packages.length}</span>
            </div>

            {loading ? (
              <p className="admin-empty">Loading packages...</p>
            ) : packages.length === 0 ? (
              <p className="admin-empty">No packages yet. Add your first tour.</p>
            ) : (
              <ul>
                {packages.map((item) => (
                  <li key={item.id}>
                    <div className="admin-package-details">
                      <strong>{item.title}</strong>
                      <span>
                        {item.category} · {item.country} · {item.days} days
                      </span>
                    </div>
                    <span className={item.is_published ? "admin-status-live" : "admin-status-draft"}>
                      {item.is_published ? "Published" : "Draft"}
                    </span>
                    <div className="admin-package-actions">
                      <button
                        type="button"
                        className="admin-package-edit"
                        onClick={() => startEditing(item)}
                        disabled={submitting || deletingPackageId !== null}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="admin-package-delete"
                        onClick={() => handleDelete(item)}
                        disabled={deletingPackageId !== null || submitting}
                      >
                        {deletingPackageId === item.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}

export default AdminDashboard;
