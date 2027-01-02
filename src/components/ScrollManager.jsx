import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const posicoes = new Map();

// Página nova começa no topo, ou na seção do endereço. Ao voltar, retoma onde a pessoa parou.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const tipo = useNavigationType();
  const anterior = useRef(null);

  useLayoutEffect(() => {
    const mesmaPagina = anterior.current === pathname;
    anterior.current = pathname;
    const guardar = () => posicoes.set(key, window.scrollY);
    window.addEventListener('scroll', guardar, { passive: true });

    const alvo = hash && document.getElementById(hash.slice(1));
    if (tipo === 'POP' && posicoes.has(key)) window.scrollTo({ top: posicoes.get(key), behavior: 'instant' });
    else if (alvo) alvo.scrollIntoView({ behavior: mesmaPagina ? 'auto' : 'instant' });
    else if (!(mesmaPagina && tipo === 'REPLACE')) window.scrollTo({ top: 0, behavior: 'instant' });

    return () => window.removeEventListener('scroll', guardar);
  }, [pathname, hash, key, tipo]);

  return null;
}
