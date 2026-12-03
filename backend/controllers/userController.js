// Controller: routes + request handling for users.
const express = require('express');

class UserController {
  constructor(userModel) {
    this.userModel = userModel;
    this.router = express.Router();

    // ===== Routes =====
    this.router.get('/', this.getAll.bind(this));          // READ
    this.router.post('/', this.create.bind(this));         // CREATE
    this.router.put('/:id', this.update.bind(this));       // UPDATE
    this.router.delete('/:id', this.remove.bind(this));    // DELETE
  }

  getAll(req, res) {
    res.json(this.userModel.findAll());
  }

  create(req, res) {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });

    res.status(201).json(this.userModel.create(name, email));
  }

  update(req, res) {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });

    if (this.userModel.update(req.params.id, name, email) === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ id: Number(req.params.id), name, email });
  }

  remove(req, res) {
    if (this.userModel.remove(req.params.id) === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(204).end();
  }
}

module.exports = UserController;
