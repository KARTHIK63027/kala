const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// API route
app.post('/submit', (req, res) => {
  const { name, email, message } = req.body;
  console.log('Received:', name, email, message);
  res.json({ message: 'Form submitted successfully!, ENjoy pandagaw.' });
});

// Serve index.html on root access
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
