// ===== Entry point =====
const path = require('path');
const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());           // read JSON request bodies
app.use(express.static(path.join(__dirname, '..', 'public'))); // serve index.html, script.js, style.css

app.use('/api/users', userRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
