// src/components/modal.js

import modalCss from '../styles/modal.css?inline';

const injectStyles = (shadowRoot) => {
  if (shadowRoot.querySelector('#modal-styles')) return;
  const style = shadowRoot.ownerDocument.createElement('style');
  style.id = 'modal-styles';
  style.textContent = modalCss;
  shadowRoot.appendChild(style);
};

const dismissModal = (backdrop) => {
  if (backdrop.classList.contains('hiding')) return;
  backdrop.classList.add('hiding');
  const remove = () => backdrop.remove();
  backdrop.addEventListener('animationend', remove, { once: true });
  // Fallback in case the fadeOut animation never fires an animationend event.
  setTimeout(remove, 300);
};

const trapFocus = (modal, backdrop) => {
  // Inside a shadow tree, document.activeElement resolves to the shadow host;
  // the focused element is on the ShadowRoot, which is the modal's root node.
  const root = modal.getRootNode();
  const focusable = modal.querySelectorAll('button, a, input, [tabindex]');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  first?.focus();

  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dismissModal(backdrop);
      return;
    }
    if (e.key === 'Tab') {
      const active = root.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
};

const renderModal = (shadowRoot, payload, labels) => {
  injectStyles(shadowRoot);

  const doc = shadowRoot.ownerDocument;
  const backdrop = doc.createElement('div');
  backdrop.className = 'modal-backdrop';

  backdrop.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-header">
        ${payload.title ? `<div class="modal-title">${payload.title}</div>` : ''}
        <button class="modal-dismiss" aria-label="${labels.dismiss}">&times;</button>
      </div>
      ${payload.body ? `<div class="modal-body">${payload.body}</div>` : ''}
      ${payload.cta ? `
        <div class="modal-footer">
          <a class="modal-cta" href="${payload.cta.url}">
            ${payload.cta.label || labels.cta}
          </a>
        </div>
      ` : ''}
    </div>
  `;

  backdrop.querySelector('.modal-dismiss').addEventListener('click', () => {
    dismissModal(backdrop);
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) dismissModal(backdrop);
  });

  shadowRoot.appendChild(backdrop);

  const modal = backdrop.querySelector('.modal');
  trapFocus(modal, backdrop);
};

export default renderModal;
