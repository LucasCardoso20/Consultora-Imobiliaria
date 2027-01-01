import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { colors, fonts, gutter } from '../../theme';

export const Barra = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 28px;
  padding: 14px ${gutter};
  background: ${colors.pedra};
`;

export const Inicio = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  font: 500 22px ${fonts.titulo};
  text-decoration: none;
`;

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0 clamp(16px, 2vw, 28px);
`;

export const NavItem = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 16px;
  font-weight: ${(p) => (p.$forte ? 700 : 500)};
  text-decoration: none;
  text-underline-offset: 6px;
  &:hover { text-decoration: underline; }
`;
