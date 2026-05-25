// src/config.js

const defaultConfig = {
  theme: {
    primary: '#6366f1',
    onPrimary: '#ffffff',
    background: '#ffffff',
    text: '#1f2937',
    border: '#e5e7eb',
    fontFamily: 'system-ui, sans-serif',
    borderRadius: '8px',
    spacing: '16px',
  },
  labels: {
    dismiss: 'Close',
    cta: 'Claim now',
  },
};

const getConfig = () => {
  const merchantConfig = window.YourSdk?.config || {};

  return {
    theme: { ...defaultConfig.theme, ...merchantConfig.theme },
    labels: { ...defaultConfig.labels, ...merchantConfig.labels },
  };
};

export default getConfig;