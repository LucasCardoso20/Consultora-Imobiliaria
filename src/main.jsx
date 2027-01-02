import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.jsx';
import NaoEncontradaPage from './pages/NaoEncontradaPage';
import './styles.css';

// Os e-mails de convite e de nova senha abrem a página inicial; o painel cuida deles.
if (/^#(invite|recovery)_token=/.test(window.location.hash) && window.location.pathname !== '/painel') {
  window.history.replaceState(null, '', `/painel${window.location.hash}`);
}

const falha = <NaoEncontradaPage titulo="Algo deu errado nesta página" texto="Recarregue a página ou volte aos imóveis." />;
const router = createBrowserRouter([{ path: '*', element: <App />, errorElement: falha }]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
