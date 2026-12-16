import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { apiBaseUrl, fetchApi, fetchWithCsrf } from "../../api";

const initialForm = {
  name: "",
  email: "",
  mobile: "",
  password: "",
};

function AdminUsers() {
  const location = useLocation();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadUsers() {
      try {
        const response = await fetchApi(`${apiBaseUrl}/api/admin/users`, {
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
          throw new Error(result.message || "Could not load admin users.");
        }
        if (!Array.isArray(result)) {
          throw new Error("The API returned an invalid admin user list.");
        }

        if (active) setUsers(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load admin users."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadUsers();
    return () => {
      active = false;
    };
  }, [location.pathname, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const response = await fetchWithCsrf("/api/admin/users", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          mobile: form.mobile.trim() || null,
        }),
      });
      const result = await response.json();

      if (response.status === 401) {
        navigate("/login", {
          replace: true,
          state: { from: location.pathname },
        });
        return;
      }

      if (!response.ok || !result.success || !result.data?.id) {
        throw new Error(result.message || "Could not create admin user.");
      }

      setUsers((current) => [result.data, ...current]);
      setMessage(`Admin user created. User ID: ${result.data.id}`);
      setForm(initialForm);
      setShowModal(false);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not create admin user."
      );
    } finally {
      setSubmitting(false);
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
            <h2>Admin Users</h2>
            <p>Create staff accounts with access to the admin dashboard.</p>
          </div>
          <button
            className="add-service-btn"
            onClick={() => {
              setForm(initialForm);
              setError("");
              setMessage("");
              setShowModal(true);
            }}
            disabled={submitting}
          >
            <Plus size={18} />
            Create User
          </button>
        </div>

        <div className="table-wrapper">
          <table className="services-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan="5" className="empty-state">
                    Loading admin users...
                  </td>
                </tr>
              )}
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.mobile || "—"}</td>
                  <td>
                    {user.created_at
                      ? new Date(user.created_at).toLocaleDateString()
                      : "—"}
                  </td>
                </tr>
              ))}
              {!loading && users.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No admin users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <p>
            {users.length === 0
              ? "No admin users"
              : `Showing all ${users.length} admin users`}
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
              <h2>Create Admin User</h2>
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
              <label htmlFor="admin-user-name">Full name</label>
              <input
                id="admin-user-name"
                type="text"
                autoComplete="name"
                maxLength={255}
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({ ...current, name: event.target.value }))
                }
                required
              />

              <label htmlFor="admin-user-email">Email</label>
              <input
                id="admin-user-email"
                type="email"
                autoComplete="email"
                maxLength={254}
                value={form.email}
                onChange={(event) =>
                  setForm((current) => ({ ...current, email: event.target.value }))
                }
                required
              />

              <label htmlFor="admin-user-mobile">Mobile number (optional)</label>
              <input
                id="admin-user-mobile"
                type="tel"
                autoComplete="tel"
                maxLength={20}
                value={form.mobile}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    mobile: event.target.value,
                  }))
                }
              />

              <label htmlFor="admin-user-password">Initial password</label>
              <input
                id="admin-user-password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={72}
                value={form.password}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    password: event.target.value,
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
                  {submitting ? "Creating..." : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminUsers;
