import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { adapters } from './adapters';
import { store } from './store/store';
import { App } from './ui/App';
import { startEmailDelivery } from './ui/emailDelivery';
import { applyLanguage, initialLanguage } from './ui/language';
import { applyTheme, initialTheme } from './ui/theme';
import './ui/tokens.css';
import './ui/styles.css';

// /about is the address to share, but the app routes by hash: move the plain path to #/about.
// Cloudflare Pages serves index.html for unknown paths (there is no top-level 404.html).
if (/^\/about\/?$/.test(window.location.pathname)) window.history.replaceState(null, '', '/#/about');

applyTheme(initialTheme()); // before the first render: no flash of the other theme
applyLanguage(initialLanguage());
startEmailDelivery(store, adapters.email);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
