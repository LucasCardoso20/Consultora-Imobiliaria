import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';

// Os e-mails de convite e de nova senha abrem a página inicial; o painel cuida deles.
if (/^#(invite|recovery)_token=/.test(window.location.hash) && window.location.pathname !== '/painel') {
  window.history.replaceState(null, '', `/painel${window.location.hash}`);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
