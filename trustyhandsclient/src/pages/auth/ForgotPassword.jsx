import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/Login.css";
import { API_URL } from "../../utils/api";
import { normalizeEmail } from "../../utils/authSession";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await axios.post(`${API_URL}/api/auth/check-email`, {
        email: normalizeEmail(email),
      });
      navigate("/reset-password", { state: { email: normalizeEmail(email) } });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "No account found with this email address.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-container" style={{ maxWidth: "500px" }}>
        <div className="login-logo-container">
          <Link to="/" className="login-logo">
            <i className="fas fa-hands-helping"></i>
            <span>Trustyhands</span>
          </Link>
          <p className="login-logo-text">Secure your account and reset your access</p>
        </div>

        <div className="login-form-container">
          {error && (
            <div className="login-error-message">
              <p><i className="fas fa-exclamation-circle"></i> {error}</p>
            </div>
          )}

          <h1 className="login-form-title">Forgot Password?</h1>
          <p className="login-helper-text">
            Enter your registered email address to continue to password reset.
          </p>

          <form onSubmit={handleSubmit} className="login-form-stack">
            <div className="login-input-group">
              <label className="login-field-label">Email Address</label>
              <div style={{ position: "relative" }}>
                <i className="fas fa-envelope input-icon" style={{ zIndex: 2 }}></i>
                <input
                  type="email"
                  placeholder="name@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: "100%", padding: "12px", paddingLeft: "40px" }}
                />
              </div>
            </div>

            <button
              type="submit"
              className="login-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? "Checking..." : "Continue to Reset"}
            </button>
          </form>

          <div className="login-links" style={{ marginTop: "24px" }}>
            <Link to="/login" className="login-switch-btn">
              <i className="fas fa-arrow-left"></i> Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
