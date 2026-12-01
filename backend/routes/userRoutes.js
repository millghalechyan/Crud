// Routes: map URLs + HTTP methods to controller functions.
const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

router.get('/', userController.getUsers);        // READ
router.post('/', userController.createUser);     // CREATE
router.put('/:id', userController.updateUser);   // UPDATE
router.delete('/:id', userController.deleteUser); // DELETE

module.exports = router;
