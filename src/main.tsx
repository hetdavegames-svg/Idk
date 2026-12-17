import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx'
import LoginButton from './LoginButton';
import './index.css';
import { loadLiveProducts } from './data/liveProducts';

loadLiveProducts().finally(() => {
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <><App /><LoginButton /></>
  </StrictMode>
);
});
