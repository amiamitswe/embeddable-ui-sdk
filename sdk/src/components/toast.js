// src/components/toast.js

import toastCss from '../styles/toast.css?inline';

const injectStyles = (shadowRoot) => {
  if (shadowRoot.querySelector('#toast-styles')) return;
  const style = shadowRoot.ownerDocument.createElement('style');
  style.id = 'toast-styles';
  style.textContent = toastCss;
  shadowRoot.appendChild(style);
};

const getOrCreateContainer = (shadowRoot) => {
  let container = shadowRoot.querySelector('.toast-container');
  if (!container) {
    container = shadowRoot.ownerDocument.createElement('div');
    container.className = 'toast-container';
    shadowRoot.appendChild(container);
  }
  return container;
};

const dismissToast = (toast) => {
  if (toast.classList.contains('hiding')) return;
  toast.classList.add('hiding');
  const remove = () => toast.remove();
  toast.addEventListener('animationend', remove, { once: true });
  // Fallback: if slideOut never fires an animationend (reduced motion, an
  // overridden animation, etc.) remove the node anyway so it can't get stuck.
  setTimeout(remove, 400);
};

const renderToast = (shadowRoot, payload, labels) => {
  injectStyles(shadowRoot);

  const doc = shadowRoot.ownerDocument;
  const container = getOrCreateContainer(shadowRoot);

  const toast = doc.createElement('div');
  toast.className = 'toast';

  toast.innerHTML = `
    <div class="toast-content">
      ${payload.title ? `<div class="toast-title">${payload.title}</div>` : ''}
      ${payload.body ? `<div class="toast-body">${payload.body}</div>` : ''}
      ${payload.cta ? `<a class="toast-cta" href="${payload.cta.url}">${payload.cta.label || labels.cta}</a>` : ''}
    </div>
    <button class="toast-dismiss">&times;</button>
  `;

  toast.querySelector('.toast-dismiss').addEventListener('click', () => {
    dismissToast(toast);
  });

  container.appendChild(toast);

  setTimeout(() => {
    if (toast.isConnected) dismissToast(toast);
  }, 5000);
};

export default renderToast;
