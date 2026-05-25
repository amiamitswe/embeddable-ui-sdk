// src/theme.js

const applyTheme = (shadowRoot, theme) => {
  const style = shadowRoot.ownerDocument.createElement('style');

  style.textContent = `
    :host {
      /* Theme tokens — defined on :host so every widget inherits them. */
      --primary: ${theme.primary};
      --on-primary: ${theme.onPrimary};
      --background: ${theme.background};
      --text: ${theme.text};
      --border: ${theme.border};
      --font-family: ${theme.fontFamily};
      --border-radius: ${theme.borderRadius};
      --spacing: ${theme.spacing};
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: ${theme.fontFamily};
      line-height: normal;
      letter-spacing: normal;
    }

    button {
      cursor: pointer;
      border: none;
      outline: none;
      background: none;
      font-family: ${theme.fontFamily};
      font-size: 14px;
    }

    a {
      text-decoration: none;
      color: inherit;
    }
  `;

  shadowRoot.appendChild(style);
};

export default applyTheme;
