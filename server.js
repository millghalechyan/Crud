// ===== 1. Setup =====
const express = require('express');
const { DatabaseSync } = require('node:sqlite'); // built into Node, nothing to install

const app = express();
app.use(express.json());           // read JSON request bodies
app.use(express.static('public')); // serve index.html, script.js, style.css

// ===== 2. Database =====
// Creates the file "users.db" the first time you run the server.
const db = new DatabaseSync('users.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    name  TEXT NOT NULL,
    email TEXT NOT NULL
  )
`);

// ===== 3. READ – get all users =====
app.get('/api/users', (req, res) => {
  const users = db.prepare('SELECT * FROM users').all();
  res.json(users);
});

// ===== 4. CREATE – add a user =====
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });

  const result = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)').run(name, email);
  res.status(201).json({ id: Number(result.lastInsertRowid), name, email });
});

// ===== 5. UPDATE – change a user =====
app.put('/api/users/:id', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });

  const result = db.prepare('UPDATE users SET name = ?, email = ? WHERE id = ?').run(name, email, req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'User not found' });
  res.json({ id: Number(req.params.id), name, email });
});

// ===== 6. DELETE – remove a user =====
app.delete('/api/users/:id', (req, res) => {
  const result = db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'User not found' });
  res.status(204).end();
});

// ===== 7. Start =====
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
