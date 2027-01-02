import styled from 'styled-components';
import Ligacao from '../Ligacao';
import { curva } from '../../motion';
import { colors, fonts, gutter } from '../../theme';

export const Barra = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 28px;
  padding: 14px ${gutter};
  background: ${colors.pedra};
  position: sticky;
  z-index: 20;
  top: 0;
  box-shadow: 0 1px 0 transparent;
  view-transition-name: cabecalho;
  transition: transform 0.45s ${curva}, box-shadow 0.3s;
  &[data-solto='true'] { box-shadow: 0 1px 0 ${colors.linha}; }
  &[data-oculto='true']:not(:focus-within) { transform: translateY(-102%); }
`;

export const Inicio = styled(Ligacao)`
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  font: 500 22px ${fonts.titulo};
  text-decoration: none;
  img { transition: transform 0.7s ${curva}; }
  &:hover img { transform: rotate(45deg); }
`;

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0 clamp(16px, 2vw, 28px);
`;

export const NavItem = styled(Ligacao)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 16px;
  font-weight: ${(p) => (p.$forte ? 700 : 500)};
  position: relative;
  text-decoration: none;
  &::after {
    content: '';
    position: absolute;
    inset: auto 0 6px;
    height: 3px;
    background: ${colors.ipe};
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.35s ${curva};
  }
  &:hover::after, &[aria-current]::after { transform: scaleX(1); transform-origin: left; }
`;
