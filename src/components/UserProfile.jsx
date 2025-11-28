// src/components/UserProfile.jsx
import { useState } from 'react';

function UserProfile({ user, onLogin, onLogout }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    username: ''
  });

  const handleFormChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (!user) {
    return (
      <div className="user-profile">
        <h2>{isRegistering ? 'Create Account' : 'Login'}</h2>
        
        {isRegistering ? (
          <div className="auth-form">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleFormChange}
              className="form-input"
            />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleFormChange}
              className="form-input"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleFormChange}
              className="form-input"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleFormChange}
              className="form-input"
            />
            <button className="auth-btn primary">
               Register
            </button>
            <button 
              onClick={() => setIsRegistering(false)}
              className="auth-btn secondary"
            >
              ← Back to Login
            </button>
          </div>
        ) : (
          <div className="auth-section">
            <div className="demo-login">
              <p>Try demo login:</p>
              <button onClick={onLogin} className="login-btn demo">
                 Demo Login (johnd/m38rmF$)
              </button>
            </div>
            
            <div className="auth-options">
              <button 
                onClick={() => setIsRegistering(true)}
                className="auth-btn secondary"
              >
                Create New Account
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="user-profile">
      <h2>👤 Welcome, {user.name}!</h2>
      <div className="profile-details">
        <div className="detail-item">
          <strong>Username:</strong> {user.username}
        </div>
        <div className="detail-item">
          <strong>Email:</strong> {user.email}
        </div>
        <div className="detail-item">
          <strong>Status:</strong> <span className="status-online"> Online</span>
        </div>
        <div className="detail-item">
          <strong>Member Since:</strong> {new Date().toLocaleDateString()}
        </div>
      </div>
      
      <div className="profile-actions">
        <button className="profile-btn primary">
           My Orders
        </button>
        <button className="profile-btn secondary">
           Settings
        </button>
        <button onClick={onLogout} className="profile-btn danger">
          Logout
        </button>
      </div>
    </div>
  );
}

export default UserProfile;