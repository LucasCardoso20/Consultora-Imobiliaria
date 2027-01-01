import styled from 'styled-components';
import { colors } from '../../theme';

export const FloatingButton = styled.a`
  position: fixed;
  right: max(16px, env(safe-area-inset-right));
  bottom: max(16px, env(safe-area-inset-bottom));
  z-index: 10;
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border: 2px solid ${colors.pedra};
  border-radius: 50%;
  background: ${colors.araucaria};
  color: ${colors.pedra};
  font-size: 30px;
  &:hover { background: ${colors.basalto}; }
`;
