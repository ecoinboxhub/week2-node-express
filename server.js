// server.js
require('dotenv').config(); // Load environment variables from .env

const express = require('express');
const path = require('path');

const app = express();

// ===== Custom Middleware: Request Logger =====
app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.url}`);
  next();
});

// ===== Built-in Middleware: JSON Parsing =====
app.use(express.json());

// ===== Serve Static Files (HTML, CSS, JS) =====
app.use(express.static(path.join(__dirname, 'public')));

// ===== Routes =====

// GET / - Serve static HTML (handled by express.static)
// Also respond with text if you hit it via curl
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST /user - Accepts { name, email, password }
app.post('/user', (req, res) => {
  const { name, email, password } = req.body;

  // Basic validation
  if (!name || !email || !password) {
    return res.status(400).json({
      error: 'All fields (name, email, password) are required'
    });
  }

  // In a real app, you'd save to DB here
  return res.status(201).send(`Hello, ${name}!`);
});

// GET /user/:id - "User [id] profile"
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.send(`User ${id} profile`);
});

// ===== Start Server =====
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
