import { lazy, Suspense } from 'react';
import { Outlet, Route, Routes } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ScrollManager from './components/ScrollManager';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import HomePage from './pages/Home/HomePage';
import ImoveisPage from './pages/Imoveis/ImoveisPage';
import ImovelDetalhePage from './pages/Imoveis/ImovelDetalhePage';
import NaoEncontradaPage from './pages/NaoEncontradaPage';

const PainelPage = lazy(() => import('./pages/Painel/PainelPage'));

function Site() {
  return (
    <>
      <Header />
      <main><Outlet /></main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/painel" element={<Suspense fallback={null}><PainelPage /></Suspense>} />
        <Route element={<Site />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/imoveis" element={<ImoveisPage />} />
          <Route path="/imoveis/:slug" element={<ImovelDetalhePage />} />
          <Route path="*" element={<NaoEncontradaPage />} />
        </Route>
      </Routes>
    </>
  );
}
