// ===== Entry point =====
const path = require('path');
const express = require('express');
const UserModel = require('./models/userModel');
const UserController = require('./controllers/userController');

const app = express();
app.use(express.json());                                        // read JSON request bodies
app.use(express.static(path.join(__dirname, '..', 'public'))); // serve the frontend

// Create the model, give it to the controller, mount the controller's routes
const userModel = new UserModel();
const userController = new UserController(userModel);
app.use('/api/users', userController.router);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
