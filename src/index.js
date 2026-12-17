import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/tokens.css';
import './styles/motion.css';
import './index.css';
import PortfolioHero from './app/Portfolio';

// Sync persisted theme before first paint to prevent light/dark flash
try {
  const savedTheme = window.localStorage.getItem('nico-portfolio-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
} catch (err) {
  // Ignore storage restrictions
}

// The browser fires this harmless notice when a layout (e.g. an animated accordion)
// settles over more than one frame. The dev overlay would show it as a crash, so ignore only it.
const RESIZE_OBSERVER_MESSAGES = [
  'ResizeObserver loop completed with undelivered notifications.',
  'ResizeObserver loop limit exceeded'
];
window.addEventListener(
  'error',
  (event) => {
    if (RESIZE_OBSERVER_MESSAGES.includes(event.message)) {
      event.stopImmediatePropagation();
      // Fallback: hide the dev overlay if it was already created
      const overlay = document.getElementById('webpack-dev-server-client-overlay');
      if (overlay) overlay.style.display = 'none';
    }
  },
  true
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <PortfolioHero />
  </React.StrictMode>
);
