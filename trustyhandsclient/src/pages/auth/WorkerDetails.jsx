import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import LocationFetcher from "../../components/LocationFetcher";
import { API_URL } from "../../utils/api";
import {
  fetchServicesCatalog,
  getWorkerSkillsFromCatalog,
} from "../../utils/servicesCatalog";
import { normalizeEmail } from "../../utils/authSession";
import { useToast } from "../../context/ToastContext";
import { compressImage } from "../../utils/imageUtils";
import "../../styles/Register.css";

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Chandigarh", "Puducherry", "Other",
];

const WorkerDetails = () => {
  const [phone, setPhone] = useState("+91 ");
  const [line, setLine] = useState("");
  const [city, setCity] = useState("");
  const [addressState, setAddressState] = useState("");
  const [pincode, setPincode] = useState("");
  const [skill, setSkill] = useState("");
  const [experience, setExperience] = useState("");
  const [workerSkills, setWorkerSkills] = useState([]);
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [serviceArea, setServiceArea] = useState("");
  const [idProofData, setIdProofData] = useState("");
  const [idProofName, setIdProofName] = useState("");
  const [profilePhotoData, setProfilePhotoData] = useState("");
  const [profilePhotoName, setProfilePhotoName] = useState("");
  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { addToast } = useToast();
  const step1 = JSON.parse(localStorage.getItem("signupData") || "null");

  useEffect(() => {
    if (!step1 || step1.role !== "worker") {
      navigate("/register");
    }
  }, [navigate, step1]);

  useEffect(() => {
    fetchServicesCatalog()
      .then((catalog) => setWorkerSkills(getWorkerSkillsFromCatalog(catalog)))
      .finally(() => setSkillsLoading(false));
  }, []);

  const onIdProofChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIdProofName(file.name);
      const compressed = file.type.startsWith("image/")
        ? await compressImage(file, 900, 0.72)
        : await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
          });
      setIdProofData(compressed);
    } catch {
      setErrors(["Unable to process ID proof file. Please try another image or PDF."]);
    }
  };

  const onProfilePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setProfilePhotoName(file.name);
      const compressed = await compressImage(file, 300, 0.7);
      setProfilePhotoData(compressed);
    } catch {
      setErrors(["Unable to process profile photo. Please try another image."]);
    }
  };

  const handleSubmit = async () => {
    setErrors([]);
    const newErrors = [];

    if (!step1) newErrors.push("Registration session expired. Please start again.");
    if (!phone.trim() || phone.trim() === "+91") newErrors.push("Phone number is required.");
    if (!line.trim()) newErrors.push("Address line is required.");
    if (!city.trim()) newErrors.push("City is required.");
    if (!addressState.trim()) newErrors.push("State is required.");
    if (!pincode.trim()) newErrors.push("Pincode is required.");
    if (!skill.trim()) newErrors.push("Please select a certified service.");
    if (!experience.trim()) newErrors.push("Experience is required.");
    if (!idProofData) newErrors.push("ID proof upload is required.");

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
          state: addressState.trim(),
          pincode: pincode.trim(),
        },
        workerDetails: {
          skill: skill.trim(),
          experience: experience.trim(),
          serviceArea: serviceArea.trim(),
          idProof: idProofData,
          profilePhoto: profilePhotoData,
        },
      };

      await axios.post(`${API_URL}/api/auth/register`, payload);
      localStorage.removeItem("signupData");
      addToast(
        "Registration submitted. Please wait for admin approval before logging in.",
        "success",
      );
      navigate("/login");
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
          <p className="register-logo-text">Complete your service provider profile</p>
        </div>

        <div className="auth-step-indicator">
          <span className="auth-step completed">1. Account</span>
          <span className="auth-step active">2. Professional Details</span>
        </div>

        <h2 className="register-form-title">Worker Profile Details</h2>

        <div className="worker-summary">
          <p><strong>Name:</strong> {step1.fullName}</p>
          <p><strong>Email:</strong> {step1.email}</p>
          <p><strong>Role:</strong> Service Provider</p>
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
            <select
              value={addressState}
              onChange={(e) => setAddressState(e.target.value)}
              required
            >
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
                Full Address Line <span className="required-mark">*</span>
              </label>
              <LocationFetcher
                onLocationFetched={(data) => {
                  const { address, display_name } = data;
                  if (address.city || address.town || address.village) {
                    setCity(address.city || address.town || address.village);
                  }
                  if (address.state) setAddressState(address.state);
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

          <div className="form-section-divider register-input-full" />

          <div className="register-input-group">
            <label className="register-field-label">
              Primary Certified Service <span className="required-mark">*</span>
            </label>
            <select
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              required
              disabled={skillsLoading}
            >
              <option value="">
                {skillsLoading ? "Loading services..." : "-- Select Official Service --"}
              </option>
              {workerSkills.map((service) => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
          </div>

          <div className="register-input-group">
            <label className="register-field-label">
              Years of Experience <span className="required-mark">*</span>
            </label>
            <input
              placeholder="e.g. 5 Years"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              required
            />
          </div>

          <div className="register-input-group">
            <label className="register-field-label">Service Area Radius (km)</label>
            <input
              placeholder="e.g. 10"
              value={serviceArea}
              onChange={(e) => setServiceArea(e.target.value)}
            />
          </div>

          <div className="form-section-divider register-input-full" />

          <div className="register-input-group">
            <label className="register-file-label register-field-label">
              Upload ID Proof (Aadhaar/PAN) <span className="required-mark">*</span>
              <input type="file" accept="image/*,.pdf" onChange={onIdProofChange} required />
            </label>
            {idProofName && <small className="file-selected-note">Selected: {idProofName}</small>}
          </div>

          <div className="register-input-group">
            <label className="register-file-label register-field-label">
              Upload Profile Photo
              <input type="file" accept="image/*" onChange={onProfilePhotoChange} />
            </label>
            {profilePhotoName && (
              <small className="file-selected-note">Selected: {profilePhotoName}</small>
            )}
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
            disabled={isSubmitting || skillsLoading}
            onClick={handleSubmit}
          >
            {isSubmitting ? "Submitting..." : "Submit for Approval"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkerDetails;
