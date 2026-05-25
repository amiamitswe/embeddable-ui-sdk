// src/server.js

const express = require('express');
const cors = require('cors');

const connectRoute = require('./routes/connect');
const triggerRoute = require('./routes/trigger');

const app = express();
const PORT = 4000;

// ─── Middleware ───────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── Routes ──────────────────────────────────────────────
app.use('/connect', connectRoute);
app.use('/trigger', triggerRoute);

// ─── Health Check ─────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// ─── Start Server ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});