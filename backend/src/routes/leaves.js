const express = require('express');
const router = express.Router();
const leaveModel = require('../models/leaveModel');

router.get('/', (req, res) => {
  if (req.query.all === '1') {
    return leaveModel.getAllLeaves((err, rows) => {
      if (err) return res.status(500).json({ message: 'db error' });
      res.json(rows);
    });
  }

  const userId = req.query.userId;
  if (!userId) return res.status(400).json({ message: 'userId required' });

  leaveModel.getLeavesByUser(userId, (err, rows) => {
    if (err) return res.status(500).json({ message: 'db error' });
    res.json(rows);
  });
});

router.post('/', (req, res) => {
  const { userId, fromDate, toDate, reason } = req.body;
  if (!userId || !fromDate || !toDate || !reason)
    return res.status(400).json({ message: 'missing fields' });

  leaveModel.createLeave({ userId, fromDate, toDate, reason }, (err, result) => {
    if (err) return res.status(500).json({ message: 'db error' });
    res.status(201).json(result);
  });
});

router.patch('/:id/status', (req, res) => {
  const { status } = req.body;
  if (!status) return res.status(400).json({ message: 'status required' });

  leaveModel.updateLeaveStatus(req.params.id, status, (err, result) => {
    if (err) return res.status(500).json({ message: 'db error' });
    res.json(result);
  });
});

module.exports = router;
