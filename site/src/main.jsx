// Entry point: mounts the React app into <div id="root"> from index.html.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './effects.css';
import './now-ui.css';
import './site.css';
import { applyAccent, getAccent } from './lib/accent.js';

applyAccent(getAccent());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
