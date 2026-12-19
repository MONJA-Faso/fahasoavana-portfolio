import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;

// La page est pré-rendue au build (meilleur référencement) : on « hydrate » le HTML existant.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
