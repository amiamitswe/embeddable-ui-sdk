// src/routes/connect.js

const router = require('express').Router();
const { addClient, removeClient } = require('../sse');

router.get('/', (req, res) => {
  const { merchantId } = req.query;

  if (!merchantId) {
    return res.status(400).json({ error: 'merchantId is required' });
  }

  // SSE required headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  // Store this client
  addClient(merchantId, res);

  // Send a confirmation event so SDK knows connection is alive
  res.write(`data: ${JSON.stringify({ type: 'connected' })}\n\n`);

  // When SDK disconnects, clean up
  req.on('close', () => removeClient(merchantId));
});

module.exports = router;