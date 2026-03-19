/**
 * Main Entry Point
 * React application bootstrap with i18n and global styles
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Initialize i18n before rendering
import './context/i18n';

// Global styles
import './styles/variables.css';
import './styles/global.css';

// App component
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
