import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import '@tabler/icons-webfont/dist/tabler-icons.min.css';
import './styles.css';
import { HospitalProvider } from './context/HospitalContext';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <HospitalProvider>
        <App />
      </HospitalProvider>
    </HashRouter>
  </React.StrictMode>
);
