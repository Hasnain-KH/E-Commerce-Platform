import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import SmoothScroll from './components/SmoothScroll';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SmoothScroll>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </SmoothScroll>
  </StrictMode>
);
