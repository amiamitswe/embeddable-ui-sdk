// src/index.js

import getConfig from './config.js';
import createShadowContainer from './shadow.js';
import applyTheme from './theme.js';
import connect from './connection.js';
import { init as initRenderer } from './renderer.js';

const init = () => {
  const script = document.currentScript;
  const merchantId = script?.getAttribute('data-merchant-id');

  if (!merchantId) {
    console.error('YourSdk: data-merchant-id is required');
    return;
  }

  const config = getConfig();

  const shadow = createShadowContainer();

  applyTheme(shadow, config.theme);
  initRenderer(shadow, config.labels);
  connect(merchantId);

  console.log('SDK initialized for merchant:', merchantId);
  console.log('Config:', config);
};

init();
