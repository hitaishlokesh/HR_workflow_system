import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import 'reactflow/dist/style.css';
import { worker } from './api/mocks/handlers';

if (import.meta.env.DEV) {
  worker.start();
}

createRoot(document.getElementById('root')!).render(<App />);
