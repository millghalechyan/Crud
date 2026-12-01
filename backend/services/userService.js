// Service: business rules (validation, "not found" checks).
// Knows nothing about HTTP – it throws errors with a status code instead.
const User = require('../models/userModel');

function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function validate(name, email) {
  if (!name || !email) throw httpError(400, 'Name and email are required');
}

function getAllUsers() {
  return User.findAll();
}

function createUser(name, email) {
  validate(name, email);
  return User.create(name, email);
}

function updateUser(id, name, email) {
  validate(name, email);
  const changes = User.update(id, name, email);
  if (changes === 0) throw httpError(404, 'User not found');
  return { id: Number(id), name, email };
}

function deleteUser(id) {
  const changes = User.remove(id);
  if (changes === 0) throw httpError(404, 'User not found');
}

module.exports = { getAllUsers, createUser, updateUser, deleteUser };
