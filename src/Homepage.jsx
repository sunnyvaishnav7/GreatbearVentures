import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, User, Mail, Phone, MapPin } from 'lucide-react';
import './CrudApp.css';

const CrudApp = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: ''
  });

  // API key
  const API_BASE = 'https://crudcrud.com/api/ded4c268b2fe4e588bd936dd2bdb96c5/users';

  // Fetch all users
  const fetchUsers = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(API_BASE);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError('Failed to fetch users. Please check your API endpoint.');
      console.error('Fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Create new user
  const createUser = async (userData) => {
    setIsLoading(true);
    try {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      await fetchUsers(); // Refresh the list
      setIsFormOpen(false);
      resetForm();
    } catch (err) {
      setError('Failed to create user');
      console.error('Create error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Update user
  const updateUser = async (id, userData) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      await fetchUsers(); // Refresh the list
      setEditingUser(null);
      resetForm();
    } catch (err) {
      setError('Failed to update user');
      console.error('Update error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      await fetchUsers(); // Refresh the list
    } catch (err) {
      setError('Failed to delete user');
      console.error('Delete error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Form handlers
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      updateUser(editingUser._id, formData);
    } else {
      createUser(formData);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', phone: '', city: '' });
    setIsFormOpen(false);
    setEditingUser(null);
  };

  const openEditForm = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      city: user.city
    });
    setEditingUser(user);
    setIsFormOpen(true);
  };

  // Load users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="crud-app">
      <div className="crud-app-container">
        {/* Header */}
        <div className="header-card">
          <div className="header-content">
            <div className="header-text">
              <h1>User Management System</h1>
              <p>Complete CRUD operations with crudcrud.com API</p>
            </div>
            <button
              onClick={() => setIsFormOpen(true)}
              className="add-button"
            >
              <Plus size={20} />
              Add User
            </button>
          </div>
        </div>

        {/* API Setup Notice */}
        {API_BASE.includes('YOUR_UNIQUE_ID') && (
          <div className="alert alert-warning">
            <strong>Setup Required:</strong> Please replace 'YOUR_UNIQUE_ID' in the API_BASE constant with your actual crudcrud.com endpoint ID.
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {/* Form Modal */}
        {isFormOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h2>
                  {editingUser ? 'Edit User' : 'Add New User'}
                </h2>
                <button
                  onClick={resetForm}
                  className="close-button"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                
                  <div className="form-buttons">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="save-button"
                    >
                      <Save size={18} />
                      {isLoading ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="cancel-button"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Users List */}
        <div className="users-card">
          <div className="users-header">
            <h2>
              Users List ({users.length})
            </h2>
          </div>
          
          {isLoading && users.length === 0 ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p className="loading-text">Loading users...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="empty-state">
              <User size={48} className="empty-state-icon" />
              <h3>No users found</h3>
              <p>Click "Add User" to create your first user</p>
            </div>
          ) : (
            <div className="users-table">
              <table className="table">
                <thead className="table-header">
                  <tr>
                    <th>User</th>
                    <th>Contact</th>
                    <th>Location</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody className="table-body">
                  {users.map((user) => (
                    <tr key={user._id} className="table-row">
                      <td className="table-cell">
                        <div className="user-info">
                          <div className="user-avatar">
                            <User size={20} className="user-avatar-icon" />
                          </div>
                          <div>
                            <div className="user-name">
                              {user.name}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="table-cell">
                        <div className="contact-info">
                          <div className="contact-item">
                            <Mail size={16} className="contact-icon" />
                            {user.email}
                          </div>
                          {user.phone && (
                            <div className="contact-item secondary">
                              <Phone size={16} className="contact-icon" />
                              {user.phone}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="table-cell">
                        {user.city && (
                          <div className="location-info">
                            <MapPin size={16} className="location-icon" />
                            {user.city}
                          </div>
                        )}
                      </td>
                      <td className="table-cell actions-cell">
                        <div className="actions-buttons">
                          <button
                            onClick={() => openEditForm(user)}
                            className="action-button edit-button"
                            title="Edit user"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() => deleteUser(user._id)}
                            className="action-button delete-button"
                            title="Delete user"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="footer">
          <p>
            Built with React + crudcrud.com API • Perfect for technical interviews
          </p>
        </div>
      </div>
    </div>
  );
};

export default CrudApp;