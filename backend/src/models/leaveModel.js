const db = require('../services/db');

const getLeavesByUser = (userId, cb) => {
  const q = `SELECT l.*, u.displayName FROM leaves l JOIN users u ON l.userId = u.id WHERE l.userId = ? ORDER BY appliedAt DESC`;
  db.all(q, [userId], cb);
};

const getAllLeaves = (cb) => {
  const q = `SELECT l.*, u.displayName FROM leaves l JOIN users u ON l.userId = u.id ORDER BY appliedAt DESC`;
  db.all(q, [], cb);
};

const createLeave = (leave, cb) => {
  const q = `INSERT INTO leaves (userId, fromDate, toDate, reason, status, appliedAt)
             VALUES (?, ?, ?, ?, 'Pending', datetime('now'))`;
  db.run(q, [leave.userId, leave.fromDate, leave.toDate, leave.reason], function (err) {
    if (err) return cb(err);
    cb(null, { id: this.lastID });
  });
};

const updateLeaveStatus = (id, status, cb) => {
  const q = `UPDATE leaves SET status = ? WHERE id = ?`;
  db.run(q, [status, id], function (err) {
    if (err) return cb(err);
    cb(null, { changes: this.changes });
  });
};

module.exports = {
  getLeavesByUser,
  getAllLeaves,
  createLeave,
  updateLeaveStatus
};
