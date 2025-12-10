const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbFile = path.join(__dirname, '../../data/db.sqlite');

const db = new sqlite3.Database(dbFile);

// Initialize tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    displayName TEXT,
    isAdmin INTEGER DEFAULT 0
  );`);

  db.run(`CREATE TABLE IF NOT EXISTS leaves (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    fromDate TEXT,
    toDate TEXT,
    reason TEXT,
    status TEXT DEFAULT 'Pending',
    appliedAt TEXT,
    FOREIGN KEY(userId) REFERENCES users(id)
  );`);

  db.get(`SELECT * FROM users WHERE username = ?`, ['user1'], (err, row) => {
    if (!row) {
      db.run(`INSERT INTO users (username, displayName, isAdmin) VALUES ('user1', 'Demo User', 0)`);
    }
  });

  db.get(`SELECT * FROM users WHERE username = ?`, ['admin'], (err, row) => {
    if (!row) {
      db.run(`INSERT INTO users (username, displayName, isAdmin) VALUES ('admin', 'Admin User', 1)`);
    }
  });
});

module.exports = db;
