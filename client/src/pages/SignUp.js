import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FaUser, FaEnvelope, FaLock, FaUserPlus } from "react-icons/fa";
import "./SignUp.css";

function SignUp() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d.*\d.*\d.*\d)(?=.*[!@#$%^&*_-]).{8,}$/;

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "firstName":
        if (!value) error = "First name is required";
        else if (value.length < 2)
          error = "First name must be at least 2 characters";
        break;

      case "lastName":
        if (!value) error = "Last name is required";
        else if (value.length < 2)
          error = "Last name must be at least 2 characters";
        break;

      case "email":
        if (!value) error = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(value))
          error = "Please enter a valid email";
        break;

      case "password":
        if (!value) {
          error = "Password is required";
        } else if (!passwordRegex.test(value)) {
          error =
            "Password must contain: 8+ chars, 1 uppercase, 1 lowercase, 4 numbers, 1 special (!@#$%^&*-_)";
        }
        break;

      case "confirmPassword":
        if (!value) error = "Please confirm your password";
        else if (value !== formData.password) error = "Passwords do not match";
        break;

      default:
        break;
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    const error = validateField(name, value);
    setErrors({ ...errors, [name]: error });
    setServerError("");
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors({ ...errors, [name]: error });
  };

  const isFormValid = () => {
    return (
      Object.keys(formData).every((key) => formData[key]) &&
      Object.keys(errors).every((key) => !errors[key])
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
      navigate("/");
    } catch (err) {
      setServerError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const renderField = (name, label, type, placeholder, icon) => (
    <div className="form-group">
      <label>{label}</label>
      <div
        className={`input-wrapper ${
          errors[name]
            ? "error"
            : formData[name] && !errors[name]
            ? "success"
            : ""
        }`}
      >
        {icon}
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={formData[name]}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {formData[name] && !errors[name] && (
          <span className="valid-icon">✓</span>
        )}
      </div>
      {errors[name] && <span className="field-error">{errors[name]}</span>}
      {name === "password" && !errors[name] && formData[name] && (
        <span className="field-success">✓ Password meets requirements</span>
      )}
    </div>
  );

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-header">
          <h1>Create Account</h1>
          <p>Join MusicHub today</p>
        </div>

        {serverError && <div className="server-error">{serverError}</div>}

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="form-row">
            {renderField(
              "firstName",
              "First Name",
              "text",
              "First name",
              <FaUser className="input-icon" />
            )}
            {renderField(
              "lastName",
              "Last Name",
              "text",
              "Last name",
              <FaUser className="input-icon" />
            )}
          </div>
          {renderField(
            "email",
            "Email",
            "email",
            "Enter your email",
            <FaEnvelope className="input-icon" />
          )}
          {renderField(
            "password",
            "Password",
            "password",
            "Create a password",
            <FaLock className="input-icon" />
          )}
          {renderField(
            "confirmPassword",
            "Confirm Password",
            "password",
            "Confirm your password",
            <FaLock className="input-icon" />
          )}

          <button
            type="submit"
            className="signup-button"
            disabled={loading || !isFormValid()}
          >
            <FaUserPlus />
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
