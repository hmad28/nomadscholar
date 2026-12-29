import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Aplikasi } from './desain/Aplikasi';
import './desain/gaya.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root tidak ditemukan di index.html.');
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <Aplikasi />
    </BrowserRouter>
  </StrictMode>,
);
