import React, { useState } from 'react';
import { applyLeave } from '../services/leaveService';

const LeaveForm = ({ user, onApplied }) => {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!fromDate || !toDate || !reason) return setError('All fields required');

    setLoading(true);
    try {
      await applyLeave({ userId: user.id, fromDate, toDate, reason });
      setFromDate('');
      setToDate('');
      setReason('');
      setSuccess('Leave applied successfully');
      onApplied();
    } catch (err) {
      setError('Failed to apply leave');
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Apply for Leave</h5>
        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            <div className="col-6">
              <label className="form-label">From</label>
              <input className="form-control" type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
            </div>
            <div className="col-6">
              <label className="form-label">To</label>
              <input className="form-control" type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
            </div>
          </div>

          <div className="mb-3 mt-3">
            <label className="form-label">Reason</label>
            <textarea className="form-control" value={reason} onChange={(e) => setReason(e.target.value)} rows={3} />
          </div>

          <div className="d-flex justify-content-end gap-2">
            <button className="btn btn-outline-secondary" type="button" onClick={() => { setFromDate(''); setToDate(''); setReason(''); }}>Reset</button>
            <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Applying...' : 'Apply'}</button>
          </div>
        </form>

        {error && <div className="alert alert-danger mt-3 py-2">{error}</div>}
        {success && <div className="alert alert-success mt-3 py-2">{success}</div>}
      </div>
    </div>
  );
};

export default LeaveForm;
