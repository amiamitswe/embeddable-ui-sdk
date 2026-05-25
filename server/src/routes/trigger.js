// src/routes/trigger.js

const router = require('express').Router();
const { sendEvent } = require('../sse');

router.post('/', (req, res) => {
  const { merchantId, component, payload } = req.body;

  if (!merchantId || !component || !payload) {
    return res.status(400).json({ error: 'merchantId, component and payload are required' });
  }

  const validComponents = ['toast', 'modal', 'banner'];

  if (!validComponents.includes(component)) {
    return res.status(400).json({ error: `component must be one of: ${validComponents.join(', ')}` });
  }

  sendEvent(merchantId, { component, payload });

  res.json({ ok: true, message: `${component} sent to ${merchantId}` });
});

module.exports = router;