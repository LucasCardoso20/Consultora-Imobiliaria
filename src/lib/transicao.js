import { flushSync } from 'react-dom';

let limpeza;

// Avisa o CSS que só a lista muda, e a página em volta deve ficar parada.
export const marcarFiltro = () => {
  const raiz = document.documentElement;
  raiz.dataset.filtrando = '';
  clearTimeout(limpeza);
  limpeza = setTimeout(() => delete raiz.dataset.filtrando, 700);
};

// Anima uma mudança de estado na própria página, onde o navegador permite.
export const comTransicao = (mudar) => {
  if (!document.startViewTransition) return mudar();
  marcarFiltro();
  return document.startViewTransition(() => flushSync(mudar));
};
