import React, { useEffect, useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import LeaveForm from './components/LeaveForm';
import LeaveHistory from './components/LeaveHistory';
import { setAuthToken } from './utils/api';
import './assets/styles.css';

function App() {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setAuthToken(token);
  }, []);

  const handleLogin = (u) => setUser(u);
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthToken(null);
    setUser(null);
  };

  if (!user) return <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light"><LoginPage onLogin={handleLogin} /></div>;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h4 mb-0">Leave Management</h1>
        <div>
          <span className="me-3 text-muted">Hi, <strong>{user.displayName}</strong></span>
          <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <Dashboard user={user} />

      <div className="row mt-4 g-4">
        <div className="col-lg-5">
          <LeaveForm user={user} onApplied={() => window.location.reload()} />
        </div>
        <div className="col-lg-7">
          <LeaveHistory user={user} />
        </div>
      </div>
    </div>
  );
}

export default App;
