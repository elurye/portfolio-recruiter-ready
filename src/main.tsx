import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import CustomCursor from './CustomCursor';
const legacyPath = window.location.hash.slice(1);

if (
  window.location.pathname === '/' &&
  ['/', '/work/estee', '/work/byot', '/work/pricepilot']
    .includes(legacyPath)
) {
  window.history.replaceState(
    null,
    '',
    legacyPath + window.location.search
  );
}
createRoot(document.getElementById('root')!).render(
<React.StrictMode>
    <App />
    <CustomCursor />
</React.StrictMode>);
