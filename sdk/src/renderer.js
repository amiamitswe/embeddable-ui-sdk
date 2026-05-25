// src/renderer.js

import renderToast from './components/toast.js';
import renderModal from './components/modal.js';
import renderBanner from './components/banner.js';

let shadowRoot = null;
let sdkLabels = null;

export const init = (shadow, labels) => {
  shadowRoot = shadow;
  sdkLabels = labels;
};

const render = (data) => {
  const { component, payload } = data;

  if (!shadowRoot) {
    console.error('Renderer not initialized');
    return;
  }

  switch (component) {
    case 'toast':
      renderToast(shadowRoot, payload, sdkLabels);
      break;
    case 'modal':
      renderModal(shadowRoot, payload, sdkLabels);
      break;
    case 'banner':
      renderBanner(shadowRoot, payload, sdkLabels);
      break;
    default:
      console.warn(`Unknown component: ${component}`);
  }
};

export default render;