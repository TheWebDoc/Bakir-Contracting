import { createRoot, hydrateRoot } from 'react-dom/client';

import App from './App';

import './index.css';

const root = document.getElementById('root')!;
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
if (root.dataset.prerendered === 'true' && root.dataset.pagePath === currentPath) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
