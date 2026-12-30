import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import LocationFetcher from "../../components/LocationFetcher";
import { API_URL } from "../../utils/api";
import { normalizeEmail, saveUserSession } from "../../utils/authSession";
import { useToast } from "../../context/ToastContext";
import "../../styles/Register.css";

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Chandigarh",
  "Puducherry",
  "Other",
];

const CustomerDetails = () => {
  const [phone, setPhone] = useState("+91 ");
  const [line, setLine] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { addToast } = useToast();

  const step1 = JSON.parse(localStorage.getItem("signupData") || "null");

  useEffect(() => {
    if (!step1 || step1.role !== "customer") {
      navigate("/register");
    }
  }, [navigate, step1]);

  const handleSubmit = async () => {
    setErrors([]);
    const newErrors = [];

    if (!step1) newErrors.push("Registration session expired. Please start again.");
    if (!phone.trim() || phone.trim() === "+91") newErrors.push("Phone number is required.");
    if (!line.trim()) newErrors.push("Address line is required.");
    if (!city.trim()) newErrors.push("City is required.");
    if (!state.trim()) newErrors.push("State is required.");
    if (!pincode.trim()) newErrors.push("Pincode is required.");

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        ...step1,
        email: normalizeEmail(step1.email),
        phone: phone.trim(),
        address: {
          line: line.trim(),
          city: city.trim(),
          state: state.trim(),
          pincode: pincode.trim(),
        },
      };

      const response = await axios.post(`${API_URL}/api/auth/register`, payload);
      saveUserSession(response.data.user);
      localStorage.removeItem("signupData");
      addToast("Account created successfully. Welcome to TrustyHands!", "success");
      navigate("/customer-dashboard");
    } catch (err) {
      setErrors([err.response?.data?.message || "Registration failed. Please try again."]);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!step1) return null;

  return (
    <div className="register-page-wrapper">
      <div className="register-container register-container-wide">
        <div className="register-logo-container">
          <Link to="/" className="register-logo">
            <i className="fas fa-hands-helping"></i>
            <span>Trustyhands</span>
          </Link>
          <p className="register-logo-text">Complete your customer profile</p>
        </div>

        <div className="auth-step-indicator">
          <span className="auth-step completed">1. Account</span>
          <span className="auth-step active">2. Details</span>
        </div>

        <h2 className="register-form-title">Customer Details</h2>

        <div className="worker-summary">
          <p><strong>Name:</strong> {step1.fullName}</p>
          <p><strong>Email:</strong> {step1.email}</p>
          <p><strong>Role:</strong> Customer</p>
        </div>

        {errors.length > 0 && (
          <div className="register-error-message">
            {errors.map((err, idx) => (
              <p key={idx}>
                <i className="fas fa-exclamation-circle"></i> {err}
              </p>
            ))}
          </div>
        )}

        <form
          className="worker-details-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <div className="register-form-grid">
            <div className="register-input-group">
              <label className="register-field-label">
                Mobile Number <span className="required-mark">*</span>
              </label>
              <input
                type="text"
                value={phone}
                placeholder="+91 XXXXX XXXXX"
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="register-input-group">
              <label className="register-field-label">
                State / UT <span className="required-mark">*</span>
              </label>
              <select value={state} onChange={(e) => setState(e.target.value)} required>
                <option value="">-- Select State --</option>
                {indianStates.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div className="register-input-group">
              <label className="register-field-label">
                City <span className="required-mark">*</span>
              </label>
              <input
                type="text"
                value={city}
                placeholder="Enter City"
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>

            <div className="register-input-group">
              <label className="register-field-label">
                Pincode <span className="required-mark">*</span>
              </label>
              <input
                type="text"
                value={pincode}
                placeholder="e.g. 500001"
                onChange={(e) => setPincode(e.target.value)}
                required
              />
            </div>

            <div className="register-input-group register-input-full">
              <div className="register-field-row">
                <label className="register-field-label">
                  Address Line <span className="required-mark">*</span>
                </label>
                <LocationFetcher
                  onLocationFetched={(data) => {
                    const { address, display_name } = data;
                    if (address.city || address.town || address.village) {
                      setCity(address.city || address.town || address.village);
                    }
                    if (address.state) setState(address.state);
                    if (address.postcode) setPincode(address.postcode);
                    setLine(display_name);
                  }}
                />
              </div>
              <input
                type="text"
                value={line}
                placeholder="House Number, Street Name, Area"
                onChange={(e) => setLine(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-form-actions">
            <button
              type="button"
              className="register-back-btn"
              onClick={() => navigate("/register")}
            >
              Back
            </button>
            <button
              className="register-submit-btn"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? "Creating Account..." : "Complete Registration"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerDetails;
