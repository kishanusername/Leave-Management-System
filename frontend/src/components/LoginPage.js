import React, { useState } from 'react';
import { login } from '../services/leaveService';
import { setAuthToken } from '../utils/api';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('user1');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await login(username.trim());
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setAuthToken(data.token);
      onLogin(data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="card shadow-sm login-card">
      <div className="card-body p-4">
        <h3 className="card-title mb-3">Sign in</h3>
        <p className="text-muted small">Use username <code>user1</code> or <code>admin</code> to demo.</p>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div className="d-grid">
            <button className="btn btn-primary" type="submit">Sign in</button>
          </div>
        </form>
        {error && <div className="alert alert-danger mt-3 py-2">{error}</div>}
      </div>
    </div>
  );
};

export default LoginPage;
