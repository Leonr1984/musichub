import React, { useState, useEffect } from "react";
import api from "../services/api";
import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get("/users/profile");
      setProfile(response.data);
      setFormData((prev) => ({
        ...prev,
        firstName: response.data.firstName,
        lastName: response.data.lastName,
      }));
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (formData.newPassword) {
      if (formData.newPassword !== formData.confirmNewPassword) {
        setError("New passwords do not match");
        return;
      }

      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d{4,})(?=.*[!@#$%^&*_-]).{8,}$/;
      if (!passwordRegex.test(formData.newPassword)) {
        setError("New password does not meet requirements");
        return;
      }
    }

    setSubmitting(true);
    try {
      const updateData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
      };

      if (formData.currentPassword && formData.newPassword) {
        updateData.currentPassword = formData.currentPassword;
        updateData.newPassword = formData.newPassword;
      }

      const response = await api.put("/users/profile", updateData);
      setProfile(response.data.user);
      setSuccess("Profile updated successfully!");
      setEditing(false);

      setFormData({
        ...formData,
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="loading">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      {success && <div className="success-message">{success}</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="profile-container">
        <div className="profile-avatar">
          <div className="avatar-circle">
            {profile?.firstName?.charAt(0)}
            {profile?.lastName?.charAt(0)}
          </div>
          <h2>
            {profile?.firstName} {profile?.lastName}
          </h2>
          <p>{profile?.email}</p>
          {profile?.isAdmin && <span className="admin-badge">Admin</span>}
        </div>

        <div className="profile-details">
          {!editing ? (
            <div className="profile-info">
              <div className="info-row">
                <label>First Name</label>
                <span>{profile?.firstName}</span>
              </div>
              <div className="info-row">
                <label>Last Name</label>
                <span>{profile?.lastName}</span>
              </div>
              <div className="info-row">
                <label>Email</label>
                <span>{profile?.email}</span>
              </div>
              <div className="info-row">
                <label>Role</label>
                <span>
                  {profile?.isAdmin ? "Administrator" : "Regular User"}
                </span>
              </div>
              <div className="info-row">
                <label>Member Since</label>
                <span>
                  {new Date(profile?.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>

              <button
                className="edit-profile-btn"
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </button>
            </div>
          ) : (
            <form className="profile-form" onSubmit={handleSubmit}>
              <h3>Edit Profile</h3>

              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <h3>Change Password (optional)</h3>

              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="Enter current password to change it"
                />
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="Enter new password"
                />
                <small>
                  Password must contain: at least 8 characters, 1 uppercase, 1
                  lowercase, 4 numbers, and 1 special character (!@#$%^&*-_)
                </small>
              </div>

              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  name="confirmNewPassword"
                  value={formData.confirmNewPassword}
                  onChange={handleChange}
                  placeholder="Confirm new password"
                />
              </div>

              <div className="form-actions">
                <button type="submit" disabled={submitting}>
                  {submitting ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setError("");
                    setSuccess("");
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
