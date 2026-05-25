// src/components/banner.js

import bannerCss from '../styles/banner.css?inline';

const injectStyles = (shadowRoot) => {
  if (shadowRoot.querySelector('#banner-styles')) return;
  const style = shadowRoot.ownerDocument.createElement('style');
  style.id = 'banner-styles';
  style.textContent = bannerCss;
  shadowRoot.appendChild(style);
};

const dismissBanner = (banner) => {
  if (banner.classList.contains('hiding')) return;
  banner.classList.add('hiding');
  const remove = () => banner.remove();
  banner.addEventListener('animationend', remove, { once: true });
  // Fallback in case the slide-out animation never fires an animationend event.
  setTimeout(remove, 400);
};

const renderBanner = (shadowRoot, payload, labels) => {
  injectStyles(shadowRoot);

  const doc = shadowRoot.ownerDocument;

  const existing = shadowRoot.querySelector('.banner');
  if (existing) existing.remove();

  const position = payload.position || 'top';

  const banner = doc.createElement('div');
  banner.className = `banner ${position}`;

  banner.innerHTML = `
    <div class="banner-content">
      ${payload.title ? `<span class="banner-title">${payload.title}</span>` : ''}
      ${payload.body ? `<span class="banner-body">${payload.body}</span>` : ''}
      ${payload.cta ? `
        <a class="banner-cta" href="${payload.cta.url}">
          ${payload.cta.label || labels.cta}
        </a>
      ` : ''}
    </div>
    <button class="banner-dismiss" aria-label="${labels.dismiss}">&times;</button>
  `;

  banner.querySelector('.banner-dismiss').addEventListener('click', () => {
    dismissBanner(banner);
  });

  shadowRoot.appendChild(banner);
};

export default renderBanner;
