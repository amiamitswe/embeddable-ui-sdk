// src/connection.js

import render from './renderer.js';

const SERVER_URL = 'http://localhost:4000';

const connect = (merchantId) => {
  const es = new EventSource(`${SERVER_URL}/connect?merchantId=${merchantId}`);

  es.onopen = () => {
    console.log('SDK connected to server');
  };

  es.onmessage = (event) => {
    const data = JSON.parse(event.data);

    // Skip the initial connection confirmation event
    if (data.type === 'connected') {
      console.log('SSE connection confirmed');
      return;
    }

    render(data);
  };

  es.onerror = (err) => {
    console.error('SSE connection error:', err);
    es.close();
  };
};

export default connect;