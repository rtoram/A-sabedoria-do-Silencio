
import React from 'react';
import * as ReactDOMClient from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Resilient way to get createRoot from the ESM module
const createRoot = (ReactDOMClient as any).createRoot || (ReactDOMClient as any).default?.createRoot;

if (typeof createRoot !== 'function') {
  throw new Error("createRoot is not a function. Check react-dom version and imports.");
}

const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
