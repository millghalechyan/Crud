// Controller: reads the request, calls the service, sends the response.
const userService = require('../services/userService');

// Turns errors thrown by the service into a JSON response
function handleError(res, err) {
  const status = err.status || 500;
  res.status(status).json({ error: status === 500 ? 'Something went wrong' : err.message });
  if (status === 500) console.error(err);
}

function getUsers(req, res) {
  try {
    res.json(userService.getAllUsers());
  } catch (err) {
    handleError(res, err);
  }
}

function createUser(req, res) {
  try {
    const { name, email } = req.body;
    res.status(201).json(userService.createUser(name, email));
  } catch (err) {
    handleError(res, err);
  }
}

function updateUser(req, res) {
  try {
    const { name, email } = req.body;
    res.json(userService.updateUser(req.params.id, name, email));
  } catch (err) {
    handleError(res, err);
  }
}

function deleteUser(req, res) {
  try {
    userService.deleteUser(req.params.id);
    res.status(204).end();
  } catch (err) {
    handleError(res, err);
  }
}

module.exports = { getUsers, createUser, updateUser, deleteUser };
