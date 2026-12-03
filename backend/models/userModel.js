// Model: talks to the database. Only SQL lives here.
const db = require('../datebase/userdb');

function findAll() {
  return db.prepare('SELECT * FROM users').all();
}

function create(name, email) {
  const result = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)').run(name, email);
  return { id: Number(result.lastInsertRowid), name, email };
}

// Returns the number of rows changed (0 = user not found)
function update(id, name, email) {
  const result = db.prepare('UPDATE users SET name = ?, email = ? WHERE id = ?').run(name, email, id);
  return result.changes;
}

// Returns the number of rows deleted (0 = user not found)
function remove(id) {
  const result = db.prepare('DELETE FROM users WHERE id = ?').run(id);
  return result.changes;
}

module.exports = { findAll, create, update, remove };
