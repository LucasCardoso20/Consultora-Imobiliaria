import styled, { keyframes } from 'styled-components';
import { comMovimento, curva, mola } from '../../motion';
import { colors, fonts } from '../../theme';

const chegar = keyframes`from { opacity: 0; transform: scale(0.4); }`;

export const FloatingButton = styled.a`
  position: fixed;
  right: max(16px, env(safe-area-inset-right));
  bottom: max(16px, env(safe-area-inset-bottom));
  z-index: 10;
  display: flex;
  align-items: center;
  height: 58px;
  min-width: 58px;
  padding: 0 12px;
  border: 2px solid ${colors.pedra};
  border-radius: 29px;
  background: ${colors.araucaria};
  color: ${colors.pedra};
  font: 600 16px ${fonts.texto};
  text-decoration: none;
  view-transition-name: conversa;
  transition: background 0.2s;
  ${comMovimento`animation: ${chegar} 0.6s ${mola} 0.9s both;`}
  svg { flex: none; width: 30px; height: 30px; }
  /* O convite se abre ao lado do ícone. */
  span {
    display: grid;
    grid-template-columns: 0fr;
    opacity: 0;
    transition: grid-template-columns 0.45s ${curva}, opacity 0.25s;
  }
  b { overflow: hidden; white-space: nowrap; font-weight: 600; }
  i { display: inline-block; padding: 0 8px 0 12px; font-style: normal; }
  @media (hover: hover) {
    &:hover { background: ${colors.basalto}; }
    &:hover span { grid-template-columns: 1fr; opacity: 1; }
  }
  &:focus-visible span { grid-template-columns: 1fr; opacity: 1; }
`;
