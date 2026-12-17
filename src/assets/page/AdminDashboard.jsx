
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  MapPin,
  Plane,
  FileText,
  Activity,
  Bell,
  UserCircle,
  Plus,
  Pencil,
  Trash2,
  X,
  Menu,
  Users,
  ClipboardList,
} from "lucide-react";
import { apiBaseUrl, fetchApi, fetchWithCsrf } from "../../api";
import AdminBookings from "./AdminBookings";
import AdminDestinations from "./AdminDestinations";
import AdminUpcomingTrips from "./AdminUpcomingTrips";
import AdminUsers from "./AdminUsers";
import "./AdminDashboard.css";

const initialForm = {
  type: "",
  country: "",
  fee: "",
  status: "Active",
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

function AdminDashboard({ user }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("bookings");
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [accountError, setAccountError] = useState("");
  const accountMenuRef = useRef(null);

  useEffect(() => {
    let active = true;

    async function loadServices() {
      try {
        const response = await fetchApi(`${apiBaseUrl}/api/admin/attestations`, {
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
          throw new Error(result.message || "Could not load attestation services.");
        }
        if (!Array.isArray(result)) {
          throw new Error("The API returned an invalid attestation service list.");
        }

        if (active) setServices(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load attestation services."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadServices();
    return () => {
      active = false;
    };
  }, [location.pathname, navigate]);

  useEffect(() => {
    if (!accountMenuOpen) return undefined;

    function closeMenuOnOutsideClick(event) {
      if (!accountMenuRef.current?.contains(event.target)) {
        setAccountMenuOpen(false);
      }
    }

    function closeMenuOnEscape(event) {
      if (event.key === "Escape") setAccountMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeMenuOnOutsideClick);
    document.addEventListener("keydown", closeMenuOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeMenuOnOutsideClick);
      document.removeEventListener("keydown", closeMenuOnEscape);
    };
  }, [accountMenuOpen]);

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const openAddModal = () => {
    resetForm();
    setError("");
    setMessage("");
    setShowModal(true);
  };

  const openEditModal = (service) => {
    setEditingId(service.id);
    setForm({
      type: service.type,
      country: service.country,
      fee: String(service.fee),
      status: service.status,
    });
    setError("");
    setMessage("");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const isEditing = editingId !== null;
      const response = await fetchWithCsrf(
        isEditing
          ? `/api/admin/attestations/${editingId}`
          : "/api/admin/attestations",
        {
          method: isEditing ? "PUT" : "POST",
          body: JSON.stringify({ ...form, fee: Number(form.fee) }),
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
        throw new Error(result.message || "Could not save attestation service.");
      }

      setServices((current) =>
        isEditing
          ? current.map((service) =>
              service.id === editingId ? result.data : service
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
          : "Could not save attestation service."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (service) => {
    if (!window.confirm(`Delete "${service.type}"? This cannot be undone.`)) {
      return;
    }

    setDeletingId(service.id);
    setError("");
    setMessage("");

    try {
      const response = await fetchWithCsrf(
        `/api/admin/attestations/${service.id}`,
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
        throw new Error(result.message || "Could not delete attestation service.");
      }

      setServices((current) =>
        current.filter((entry) => entry.id !== service.id)
      );
      setMessage(result.message);
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete attestation service."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    setAccountError("");

    try {
      const response = await fetchWithCsrf("/api/logout", {
        method: "POST",
        body: JSON.stringify({}),
      });
      const result = await response.json();

      if (response.status === 401) {
        navigate("/login", { replace: true });
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not sign out.");
      }

      navigate("/login", { replace: true });
    } catch (signOutError) {
      setAccountError(
        signOutError instanceof Error
          ? signOutError.message
          : "Could not sign out."
      );
    } finally {
      setSigningOut(false);
    }
  };

  const activeCount = services.filter((service) => service.status === "Active").length;
  const totalFees = services.reduce(
    (total, service) => total + Number(service.fee),
    0
  );
  const countryCount = new Set(
    services.map((service) => service.country.trim().toLowerCase())
  ).size;

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="admin-logo">
          <span className="admin-logo-brand">
            Mumbai Made
            <span>Admin</span>
          </span>
          <button className="sidebar-close" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="admin-navigation">
          <button
            className={`nav-item ${activeSection === "attestations" ? "active" : ""}`}
            onClick={() => {
              setActiveSection("attestations");
              setShowModal(false);
              setSidebarOpen(false);
            }}
          >
            <FileText size={19} />
            <span>DASHBOARD</span>
          </button>
          <button
            className={`nav-item ${activeSection === "bookings" ? "active" : ""}`}
            onClick={() => {
              setActiveSection("bookings");
              setShowModal(false);
              setSidebarOpen(false);
            }}
          >
            <ClipboardList size={19} />
            <span>Bookings</span>
          </button>
          <button
            className={`nav-item ${activeSection === "upcoming-trips" ? "active" : ""}`}
            onClick={() => {
              setActiveSection("upcoming-trips");
              setShowModal(false);
              setSidebarOpen(false);
            }}
          >
            <Plane size={19} />
            <span>Upcoming Trips</span>
          </button>
          <button
            className={`nav-item ${activeSection === "destinations" ? "active" : ""}`}
            onClick={() => {
              setActiveSection("destinations");
              setShowModal(false);
              setSidebarOpen(false);
            }}
          >
            <MapPin size={19} />
            <span>Destinations</span>
          </button>
          <button
            className={`nav-item ${activeSection === "users" ? "active" : ""}`}
            onClick={() => {
              setActiveSection("users");
              setShowModal(false);
              setSidebarOpen(false);
            }}
          >
            <Users size={19} />
            <span>Users</span>
          </button>
        </nav>

        <div className="admin-profile">
          <div className="profile-avatar">
            <UserCircle size={38} />
          </div>
          <div>
            <strong>{user.name}</strong>
            <small>{user.email}</small>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">

        <header className="admin-header">
          <div className="header-left">
            <button
              className="mobile-menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={23} />
            </button>
            <h3>
              {activeSection === "upcoming-trips"
                ? "Upcoming Trips"
                : activeSection === "users"
                  ? "Users"
                  : activeSection === "destinations"
                    ? "Destinations"
                    : activeSection === "bookings"
                      ? "Bookings"
                      : "DASHBOARD"}
            </h3>
          </div>

          <div className="header-actions">
            <Bell size={21} />
            <div className="header-account" ref={accountMenuRef}>
              <button
                type="button"
                className="header-user"
                aria-label="Open account menu"
                aria-expanded={accountMenuOpen}
                aria-controls="admin-account-menu"
                onClick={() => {
                  setAccountError("");
                  setAccountMenuOpen((open) => !open);
                }}
              >
                <UserCircle size={27} />
              </button>
              {accountMenuOpen && (
                <div className="admin-account-menu" id="admin-account-menu">
                  <div className="admin-account-details">
                    <strong>{user.name}</strong>
                    <small>{user.email}</small>
                  </div>
                  {accountError && (
                    <p className="admin-account-error" role="alert">
                      {accountError}
                    </p>
                  )}
                  <button
                    type="button"
                    className="admin-signout-button"
                    onClick={handleSignOut}
                    disabled={signingOut}
                  >
                    {signingOut ? "Signing out..." : "Sign out"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {activeSection === "bookings" ? (
          <div className="admin-content">
            <AdminBookings />
          </div>
        ) : activeSection === "attestations" ? (
        <div className="admin-content">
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

          {/* STATISTICS */}
          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon green">
                <FileText size={30} />
              </div>
              <div>
                <h2>{services.length}</h2>
                <p>Total Services</p>
                <small>Attestation services</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon blue">
                <FileText size={30} />
              </div>
              <div>
                <h2>{activeCount}</h2>
                <p>Active Services</p>
                <small>Currently active</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">
                <Activity size={30} />
              </div>
              <div>
                <h2>{formatCurrency(totalFees)}</h2>
                <p>Total Listed Fees</p>
                <small>Sum of service fees</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">
                <MapPin size={30} />
              </div>
              <div>
                <h2>{countryCount}</h2>
                <p>Total Countries</p>
                <small>Countries served</small>
              </div>
            </div>

          </section>

          {/* ATTESTATION TABLE */}
          <section className="attestation-card">

            <div className="section-heading">
              <div>
                <h2>Dashboard</h2>
                <p>Manage attestation services across document types and embassies.</p>
              </div>

              <button
                className="add-service-btn"
                onClick={openAddModal}
                disabled={submitting || deletingId !== null}
              >
                <Plus size={18} />
                Add Service
              </button>
            </div>

            <div className="table-wrapper">
              <table className="services-table">
                <thead>
                  <tr>
                    <th>Document Type</th>
                    <th>Country</th>
                    <th>Fee</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {loading && (
                    <tr>
                      <td colSpan="5" className="empty-state">
                        Loading attestation services...
                      </td>
                    </tr>
                  )}
                  {services.map((service) => (
                    <tr key={service.id}>
                      <td>{service.type}</td>
                      <td>{service.country}</td>
                      <td>{formatCurrency(Number(service.fee))}</td>
                      <td>
                        <span className={`status-badge ${service.status.toLowerCase()}`}>
                          {service.status}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="edit-btn"
                            onClick={() => openEditModal(service)}
                            disabled={submitting || deletingId !== null}
                          >
                            <Pencil size={15} /> Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(service)}
                            disabled={submitting || deletingId !== null}
                          >
                            <Trash2 size={15} />
                            {deletingId === service.id ? "Deleting..." : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {!loading && services.length === 0 && (
                    <tr>
                      <td colSpan="5" className="empty-state">
                        No services found. Click Add Service to create one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <p>
                {services.length === 0
                  ? "No attestation services"
                  : `Showing all ${services.length} attestation services`}
              </p>
            </div>

          </section>
        </div>
        ) : activeSection === "upcoming-trips" ? (
          <div className="admin-content">
            <AdminUpcomingTrips />
          </div>
        ) : activeSection === "destinations" ? (
          <div className="admin-content">
            <AdminDestinations />
          </div>
        ) : (
          <div className="admin-content">
            <AdminUsers />
          </div>
        )}
      </main>

      {/* ADD / EDIT MODAL */}
      {showModal && activeSection === "attestations" && (
        <div
          className="modal-overlay"
          onClick={() => !submitting && setShowModal(false)}
        >
          <div className="service-modal" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h2>{editingId !== null ? "Edit Service" : "Add New Service"}</h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                disabled={submitting}
                aria-label="Close dialog"
              >
                <X size={21} />
              </button>
            </div>

            {error && (
              <p className="admin-alert admin-alert-error" role="alert">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit}>
              <label htmlFor="attestation-type">Document Type</label>
              <input
                id="attestation-type"
                type="text"
                placeholder="Enter document type"
                maxLength={150}
                value={form.type}
                onChange={(e) =>
                  setForm((current) => ({ ...current, type: e.target.value }))
                }
                required
              />

              <label htmlFor="attestation-country">Country</label>
              <input
                id="attestation-country"
                type="text"
                placeholder="Enter country"
                maxLength={100}
                value={form.country}
                onChange={(e) =>
                  setForm((current) => ({ ...current, country: e.target.value }))
                }
                required
              />

              <label htmlFor="attestation-fee">Fee (₹)</label>
              <input
                id="attestation-fee"
                type="number"
                min="1"
                step="0.01"
                placeholder="Enter fee"
                value={form.fee}
                onChange={(e) =>
                  setForm((current) => ({ ...current, fee: e.target.value }))
                }
                required
              />

              <label htmlFor="attestation-status">Status</label>
              <select
                id="attestation-status"
                value={form.status}
                onChange={(e) =>
                  setForm((current) => ({ ...current, status: e.target.value }))
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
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
                      ? "Update Service"
                      : "Save Service"}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
