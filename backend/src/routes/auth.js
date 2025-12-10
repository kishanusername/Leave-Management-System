const express = require('express');
const router = express.Router();
const db = require('../services/db');

router.post('/login', (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ message: 'username required' });

  db.get(`SELECT * FROM users WHERE username = ?`, [username], (err, row) => {
    if (err) return res.status(500).json({ message: 'db error' });
    if (!row) return res.status(404).json({ message: 'user not found' });

    const token = `mock-token-${row.id}`;
    res.json({ user: row, token });
  });
});

module.exports = router;
