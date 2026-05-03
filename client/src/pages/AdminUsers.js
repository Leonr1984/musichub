import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import "./AdminUsers.css";

function AdminUsers() {
  const { isAdmin, isLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!isLoggedIn || !isAdmin) {
      navigate("/");
      return;
    }
    fetchUsers();
  }, [isLoggedIn, isAdmin, navigate]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/admin/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAdmin = async (userId, userName) => {
    if (!window.confirm(`Change admin status for ${userName}?`)) return;

    try {
      const response = await api.put(`/admin/users/${userId}/toggle-admin`);
      alert(response.data.message);
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update user");
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (
      !window.confirm(
        `Are you sure you want to delete user "${userName}"? This action cannot be undone.`
      )
    )
      return;

    try {
      await api.delete(`/admin/users/${userId}`);
      alert("User deleted successfully");
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete user");
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="admin-users-page">
        <div className="loading">Loading users...</div>
      </div>
    );
  }

  return (
    <div className="admin-users-page">
      <div className="admin-users-header">
        <h1>Manage Users</h1>
        <p>Total users: {users.length}</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Favorites</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user._id}>
                <td>
                  <div className="user-name">
                    <div className="user-avatar">
                      {user.firstName.charAt(0)}
                      {user.lastName.charAt(0)}
                    </div>
                    {user.firstName} {user.lastName}
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <span className={user.isAdmin ? "role-admin" : "role-user"}>
                    {user.isAdmin ? "Admin" : "User"}
                  </span>
                </td>
                <td>
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td>{user.favorites?.length || 0}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className={user.isAdmin ? "demote-btn" : "promote-btn"}
                      onClick={() =>
                        handleToggleAdmin(
                          user._id,
                          `${user.firstName} ${user.lastName}`
                        )
                      }
                    >
                      {user.isAdmin ? "Demote" : "Promote"}
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDeleteUser(
                          user._id,
                          `${user.firstName} ${user.lastName}`
                        )
                      }
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminUsers;
