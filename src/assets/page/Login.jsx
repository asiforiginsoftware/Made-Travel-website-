import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchWithCsrf } from "../../api";
import "./Login.css";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  password: "",
};

function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function toggleMode() {
    const nextMode = mode === "login" ? "register" : "login";
    setMode(nextMode);
    setMessage("");
    setError(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");
    setError(false);

    try {
      const isRegistering = mode === "register";
      const response = await fetchWithCsrf(
        `/api/${isRegistering ? "register" : "login"}`,
        {
          method: "POST",
          body: JSON.stringify(
            isRegistering
              ? formData
              : { email: formData.email, password: formData.password }
          ),
        }
      );
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Request failed.");
      }

      if (!isRegistering && result.is_admin) {
        navigate(location.state?.from || "/admin", { replace: true });
        return;
      }

      setMessage(result.message);
      setFormData((current) => ({ ...current, password: "" }));
    } catch (submitError) {
      setMessage(
        submitError instanceof Error
          ? submitError.message
          : "Request failed. Please try again."
      );
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  const isRegistering = mode === "register";

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Mumbai Made.</h1>
        <p className="register-intro">
          {isRegistering ? "Create your account" : "Welcome back"}
        </p>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-fields">
            {isRegistering && (
              <>
                <div className="form-field">
                  <label htmlFor="firstName">First name</label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="Enter your first name"
                    maxLength={100}
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="lastName">Last name</label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Enter your last name"
                    maxLength={100}
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}

            <div className={`form-field ${isRegistering ? "" : "form-field-full"}`}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                maxLength={254}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {isRegistering && (
              <div className="form-field">
                <label htmlFor="mobile">Mobile number</label>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter your mobile number"
                  maxLength={20}
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="form-field form-field-full">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={isRegistering ? "new-password" : "current-password"}
                placeholder={isRegistering ? "At least 8 characters" : "Enter your password"}
                minLength={isRegistering ? 8 : undefined}
                maxLength={72}
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {message && (
            <p
              className={`register-message ${error ? "error" : "success"}`}
              role={error ? "alert" : "status"}
            >
              {message}
            </p>
          )}

          <button
            className="register-submit"
            type="submit"
            disabled={submitting}
          >
            {submitting
              ? isRegistering
                ? "Creating account..."
                : "Signing in..."
              : isRegistering
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        <p className="auth-switch">
          {isRegistering ? "Already have an account?" : "New to Mumbai Made?"}
          <button type="button" onClick={toggleMode} disabled={submitting}>
            {isRegistering ? "Sign in" : "Create account"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
