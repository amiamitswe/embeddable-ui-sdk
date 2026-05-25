// src/sse.js

const clients = new Map();

const addClient = (merchantId, res) => {
  clients.set(merchantId, res);
  console.log(`Client connected: ${merchantId}`);
};

const removeClient = (merchantId) => {
  clients.delete(merchantId);
  console.log(`Client disconnected: ${merchantId}`);
};

const sendEvent = (merchantId, data) => {
  const client = clients.get(merchantId);

  if (!client) {
    console.log(`No client found for: ${merchantId}`);
    return;
  }

  client.write(`data: ${JSON.stringify(data)}\n\n`);
};

module.exports = { addClient, removeClient, sendEvent };