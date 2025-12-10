import React from 'react';

const Dashboard = ({ user }) => {
  const totalLeaves = 20;
  const usedLeaves = 4;
  const balance = totalLeaves - usedLeaves;

  return (
    <div className="row g-3">
      <div className="col-sm-6 col-md-3">
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="mb-1">Leave Balance</h6>
                <h4 className="mb-0">{balance} days</h4>
              </div>
              <div className="text-end text-muted">
                <small>Total</small>
                <div>{totalLeaves}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-sm-6 col-md-3">
        <div className="card shadow-sm">
          <div className="card-body">
            <h6 className="mb-1">Used</h6>
            <h4 className="mb-0">{usedLeaves} days</h4>
          </div>
        </div>
      </div>

      <div className="col-md-6 d-none d-md-block">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h6 className="mb-1">Quick Actions</h6>
            <div className="d-flex gap-2 mt-2">
              <button className="btn btn-outline-primary btn-sm">Apply Leave</button>
              {user.isAdmin === 1 && <button className="btn btn-outline-success btn-sm">Admin Panel</button>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
