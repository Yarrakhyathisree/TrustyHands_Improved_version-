import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/Login.css";
import { API_URL } from "../../utils/api";
import {
  normalizeEmail,
  normalizePhone,
  saveUserSession,
} from "../../utils/authSession";

const dashboardRoutes = {
  customer: "/customer-dashboard",
  worker: "/worker-dashboard",
  admin: "/admin-dashboard",
};

const Login = () => {
  const [loginMode, setLoginMode] = useState("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  React.useEffect(() => {
    localStorage.removeItem("th_saved_admin");
    setEmail("");
    setPhone("");
    setPassword("");
    setRole("");
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrors([]);
    const newErrors = [];

    if (!role) newErrors.push("Please choose your login role.");

    if (loginMode === "email") {
      if (!email.trim()) newErrors.push("Email is required.");
      if (password.length < 8) {
        newErrors.push("Password must be at least 8 characters long.");
      }
    } else {
      const phoneDigits = normalizePhone(phone);
      if (phoneDigits.length < 10) {
        newErrors.push("Please enter a valid 10-digit phone number.");
      }
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response =
        loginMode === "phone"
          ? await axios.post(`${API_URL}/api/auth/login-phone`, {
              phone: normalizePhone(phone),
              role,
            })
          : await axios.post(`${API_URL}/api/auth/login`, {
              email: normalizeEmail(email),
              password,
              role,
            });

      const user = saveUserSession(response.data.user);
      navigate(dashboardRoutes[user.role] || "/");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Unable to sign in right now. Please try again.";
      setErrors([msg]);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-container" style={{ maxWidth: "550px" }}>
        <i className="fas fa-hands-helping login-decoration login-decoration-1"></i>
        <i className="fas fa-tools login-decoration login-decoration-2"></i>

        <div className="login-logo-container">
          <Link to="/" className="login-logo">
            <i className="fas fa-hands-helping"></i>
            <span>Trustyhands</span>
          </Link>
          <p className="login-logo-text">
            Premium service platform connecting customers with trusted
            professionals
          </p>
        </div>

        <div className="login-form-container">
          {errors.length > 0 && (
            <div className="login-error-message">
              {errors.map((err, idx) => (
                <p key={idx}>
                  <i className="fas fa-exclamation-circle"></i> {err}
                </p>
              ))}
            </div>
          )}

          <h1 className="login-form-title">Welcome Back</h1>

          <div className="login-mode-tabs">
            <button
              type="button"
              className={`login-mode-tab ${loginMode === "email" ? "active" : ""}`}
              onClick={() => setLoginMode("email")}
            >
              <i className="fas fa-envelope"></i> Email & Password
            </button>
            <button
              type="button"
              className={`login-mode-tab ${loginMode === "phone" ? "active" : ""}`}
              onClick={() => setLoginMode("phone")}
            >
              <i className="fas fa-mobile-alt"></i> Phone Only
            </button>
          </div>

          {loginMode === "phone" && (
            <div className="login-trial-banner">
              <i className="fas fa-gift"></i>
              <span>
                New members get <strong>6 months free trial</strong> when they
                sign up with a phone number.
              </span>
            </div>
          )}

          <form
            onSubmit={handleLogin}
            style={{ display: "flex", flexDirection: "column", gap: "15px" }}
          >
            <div
              className="login-input-group role-radio-group"
              style={{ marginBottom: "5px" }}
            >
              <label
                style={{
                  display: "block",
                  marginBottom: "10px",
                  fontWeight: "600",
                  color: "#4f5e3f",
                }}
              >
                Login As
              </label>
              <div className="login-role-options">
                {[
                  { value: "customer", label: "Customer" },
                  { value: "worker", label: "Worker" },
                  { value: "admin", label: "Admin" },
                ].map((option) => (
                  <label key={option.value} className="login-role-option">
                    <input
                      type="radio"
                      name="role"
                      value={option.value}
                      checked={role === option.value}
                      onChange={(e) => setRole(e.target.value)}
                      required
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {loginMode === "email" ? (
              <>
                <div className="login-input-group" style={{ marginBottom: "0" }}>
                  <label className="login-field-label">Email Address</label>
                  <div style={{ position: "relative" }}>
                    <i
                      className="fas fa-envelope input-icon"
                      style={{ zIndex: 2 }}
                    ></i>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "12px",
                        paddingLeft: "40px",
                      }}
                    />
                  </div>
                </div>

                <div className="login-input-group" style={{ marginBottom: "0" }}>
                  <label className="login-field-label">Password</label>
                  <div style={{ position: "relative" }}>
                    <i
                      className="fas fa-lock input-icon"
                      style={{ zIndex: 2 }}
                    ></i>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "12px",
                        paddingLeft: "40px",
                        paddingRight: "40px",
                      }}
                    />
                    <span
                      className="login-password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute",
                        right: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        cursor: "pointer",
                        zIndex: 2,
                      }}
                    >
                      <i
                        className={
                          showPassword ? "fas fa-eye-slash" : "fas fa-eye"
                        }
                      ></i>
                    </span>
                  </div>
                </div>

                <div className="login-recover" style={{ marginTop: "-5px" }}>
                  <Link to="/forgot-password">Forgot Password?</Link>
                </div>
              </>
            ) : (
              <div className="login-input-group" style={{ marginBottom: "0" }}>
                <label className="login-field-label">Phone Number</label>
                <div style={{ position: "relative" }}>
                  <i
                    className="fas fa-phone input-icon"
                    style={{ zIndex: 2 }}
                  ></i>
                  <input
                    type="tel"
                    placeholder="10-digit mobile number"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px",
                      paddingLeft: "40px",
                    }}
                  />
                </div>
                <p className="login-phone-hint">
                  No password needed — sign in with your registered phone
                  number only.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="login-submit-btn"
              disabled={isSubmitting}
              style={{ padding: "14px", fontSize: "1.05rem", marginTop: "5px" }}
            >
              {isSubmitting
                ? "Signing In..."
                : loginMode === "phone"
                  ? "Log In with Phone"
                  : "Log In Securely"}
            </button>
          </form>

          <div className="login-links" style={{ marginTop: "20px" }}>
            <p>Don't have an account yet?</p>
            <Link
              to="/register"
              className="login-switch-btn"
              style={{ fontSize: "1rem" }}
            >
              Sign Up Here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
