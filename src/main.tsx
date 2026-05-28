import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ThemeProvider } from './context/ThemeContext';
import { WishlistProvider } from './context/WishlistContext';
import { CheckoutProvider } from './context/CheckoutContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <WishlistProvider>
        <CheckoutProvider>
          <App />
        </CheckoutProvider>
      </WishlistProvider>
    </ThemeProvider>
  </StrictMode>,
);
