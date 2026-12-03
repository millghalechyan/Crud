// Model: database connection + all SQL for users.
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

class UserModel {
  constructor() {
    // Creates "users.db" in the project root the first time you run the server.
    this.db = new DatabaseSync(path.join(__dirname, '..', '..', 'users.db'));

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id    INTEGER PRIMARY KEY AUTOINCREMENT,
        name  TEXT NOT NULL,
        email TEXT NOT NULL
      )
    `);
  }

  findAll() {
    return this.db.prepare('SELECT * FROM users').all();
  }

  create(name, email) {
    const result = this.db.prepare('INSERT INTO users (name, email) VALUES (?, ?)').run(name, email);
    return { id: Number(result.lastInsertRowid), name, email };
  }

  // Returns the number of rows changed (0 = user not found)
  update(id, name, email) {
    return this.db.prepare('UPDATE users SET name = ?, email = ? WHERE id = ?').run(name, email, id).changes;
  }

  // Returns the number of rows deleted (0 = user not found)
  remove(id) {
    return this.db.prepare('DELETE FROM users WHERE id = ?').run(id).changes;
  }
}

module.exports = UserModel;
