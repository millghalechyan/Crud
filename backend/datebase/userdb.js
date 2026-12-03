// Database connection (SQLite, built into Node – nothing to install)
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

// Creates the file "users.db" the first time you run the server.
const db = new DatabaseSync(path.join(__dirname, '..', '..', 'users.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    name  TEXT NOT NULL,
    email TEXT NOT NULL
  )
`);

module.exports = db;
