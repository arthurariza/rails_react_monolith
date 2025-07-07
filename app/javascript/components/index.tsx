import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

document.addEventListener('DOMContentLoaded', () => {
  const node = document.getElementById('root')
  if (node) {
    createRoot(node).render(<App />)
  }
});