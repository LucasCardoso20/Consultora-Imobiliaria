import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Leva ao topo ao trocar de página, ou à seção indicada no endereço.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const alvo = hash && document.getElementById(hash.slice(1));
    if (alvo) alvo.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  return null;
}
