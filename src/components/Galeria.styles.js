import styled from 'styled-components';
import { curva } from '../motion';
import { colors } from '../theme';

export const FotoPrincipal = styled.div`
  position: relative;
  overflow: hidden;
  height: clamp(260px, 50vw, 640px);
  border-radius: 6px;
  background: ${colors.nevoa} center / cover;
  touch-action: pan-y pinch-zoom;
  view-transition-name: foto-imovel;
  img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
`;

export const Navegar = styled.button`
  position: absolute;
  top: 50%;
  ${(p) => (p.$direita ? 'right' : 'left')}: 14px;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-top: -24px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: ${colors.pedra};
  color: ${colors.araucaria};
  transition: background 0.2s, transform 0.3s ${curva};
  svg { width: 24px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transition: transform 0.3s ${curva}; }
  &:active { transform: scale(0.92); }
  @media (hover: hover) {
    &:hover { background: ${colors.ipe}; }
    &:hover svg { transform: translateX(${(p) => (p.$direita ? 3 : -3)}px); }
  }
`;

export const Contador = styled.span`
  position: absolute;
  right: 14px;
  bottom: 14px;
  padding: 4px 12px;
  border-radius: 4px;
  background: ${colors.basalto};
  color: ${colors.pedra};
  font-size: 15px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
`;

export const Miniaturas = styled.div`
  position: relative;
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 4px;
`;

export const Miniatura = styled.button`
  flex: 0 0 clamp(96px, 12vw, 150px);
  padding: 0;
  overflow: hidden;
  border: 3px solid transparent;
  border-radius: 6px;
  background: transparent;
  transition: border-color 0.25s, transform 0.3s ${curva};
  &[aria-pressed='true'] { border-color: ${colors.ipe}; }
  &:active { transform: scale(0.96); }
  img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; }
`;
