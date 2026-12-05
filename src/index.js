import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import PortfolioHero from './components/Portfolio';
import reportWebVitals from './reportWebVitals';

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

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
