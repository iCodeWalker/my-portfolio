import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@fontsource/vt323/latin-400.css';
import './styles/index.scss';

const theme = document.createElement('meta');
theme.name = 'theme-color';
theme.content = getComputedStyle(document.documentElement).getPropertyValue('--page').trim();
document.head.append(theme);

createRoot(document.getElementById('root')).render(<App />);
