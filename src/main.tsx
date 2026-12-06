import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
const app = <App initialPath={window.location.pathname} />;

if (root.hasAttribute('data-prerendered')) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
