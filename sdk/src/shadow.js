// src/shadow.js

import baseCss from './styles/base.css?inline';

// Creates the SDK's shadow-DOM container and returns the ShadowRoot that
// components render into. Synchronous — no iframe load to wait for.
const createShadowContainer = () => {
  const host = document.createElement('div');
  host.id = 'your-sdk-root';
  document.body.appendChild(host);

  const shadowRoot = host.attachShadow({ mode: 'open' });

  // Inject the isolation layer before anything renders so there is no flash of
  // host-styled content.
  const style = document.createElement('style');
  style.textContent = baseCss;
  shadowRoot.appendChild(style);

  return shadowRoot;
};

export default createShadowContainer;
