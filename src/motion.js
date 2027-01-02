import { css, keyframes } from 'styled-components';

// Um só ritmo para o site: entra rápido e pousa com calma.
export const curva = 'cubic-bezier(0.2, 0.7, 0.2, 1)';
export const mola = 'cubic-bezier(0.3, 1.9, 0.5, 1)';

// Quem pediu menos movimento no aparelho vê tudo parado e no lugar.
export const comMovimento = (...estilos) => css`
  @media screen and (prefers-reduced-motion: no-preference) { ${css(...estilos)} }
`;

export const surgirQuadros = keyframes`from { opacity: 0; transform: translateY(18px); }`;
export const tracarQuadros = keyframes`from { transform: scaleX(0); }`;

let voltouEm = -Infinity;
window.addEventListener('popstate', () => { voltouEm = performance.now(); });

const observador = 'IntersectionObserver' in window && new IntersectionObserver(
  (entradas) => entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.dataset.visivel = '';
    observador.unobserve(e.target);
  }),
  { rootMargin: '0px 0px -10% 0px' },
);

// Use como ref. Ao voltar de página, tudo já aparece pronto, sem repetir a entrada.
export const revelar = (el) => {
  if (!el) return undefined;
  if (!observador || performance.now() - voltouEm < 1000) {
    el.dataset.visivel = '';
    return undefined;
  }
  observador.observe(el);
  return () => observador.unobserve(el);
};

const atrasos = [1, 2, 3, 4, 5, 6].map((n) => `> :nth-child(${n}) { transition-delay: ${(n - 1) * 80}ms; }`).join('\n');

// Os filhos sobem em sequência quando o grupo entra na tela.
export const surgirFilhos = comMovimento`
  > * { transition: opacity 0.6s ${curva}, transform 0.7s ${curva}; }
  ${atrasos}
  &:not([data-visivel]) > * { opacity: 0; transform: translateY(24px); }
`;

// Linha no topo de cada filho, desenhada da esquerda para a direita, na ordem de leitura.
export const linhaTopo = (cor) => css`
  position: relative;
  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 3px;
    background: ${cor};
    transform-origin: left;
  }
`;
export const tracarFilhos = comMovimento`
  > *::before { transition: transform 0.9s ${curva}; }
  ${[1, 2, 3, 4, 5, 6].map((n) => `> :nth-child(${n})::before { transition-delay: ${(n - 1) * 180}ms; }`).join('\n')}
  &:not([data-visivel]) > *::before { transform: scaleX(0); }
`;
