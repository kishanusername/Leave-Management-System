import React, { useEffect, useState, useCallback } from 'react';
import { getLeaves, updateLeaveStatus } from '../services/leaveService';

const LeaveHistory = ({ user }) => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaves = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getLeaves(user.id, user.isAdmin === 1);
      setLeaves(data || []);
    } catch (err) {
      setLeaves([]);
    } finally {
      setLoading(false);
    }
  }, [user.id, user.isAdmin]);

  useEffect(() => { fetchLeaves(); }, [fetchLeaves]);

  const handleAction = async (id, action) => {
    await updateLeaveStatus(id, action);
    fetchLeaves();
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Leave History</h5>
        {loading ? (
          <div className="py-4 text-center text-muted">Loading...</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Applied By</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Reason</th>
                  <th>Status</th>
                  {user.isAdmin === 1 && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {leaves.length === 0 && <tr><td colSpan={user.isAdmin === 1 ? 6 : 5} className="text-center text-muted py-3">No records</td></tr>}
                {leaves.map(l => (
                  <tr key={l.id}>
                    <td>{l.displayName}</td>
                    <td>{l.fromDate}</td>
                    <td>{l.toDate}</td>
                    <td>{l.reason}</td>
                    <td>
                      <span className={`badge ${l.status === 'Approved' ? 'bg-success' : l.status === 'Rejected' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                        {l.status}
                      </span>
                    </td>
                    {user.isAdmin === 1 && (
                      <td>
                        {l.status === 'Pending' ? (
                          <>
                            <button className="btn btn-sm btn-success me-1" onClick={() => handleAction(l.id, 'Approved')}>Approve</button>
                            <button className="btn btn-sm btn-danger" onClick={() => handleAction(l.id, 'Rejected')}>Reject</button>
                          </>
                        ) : (
                          <small className="text-muted">—</small>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaveHistory;
