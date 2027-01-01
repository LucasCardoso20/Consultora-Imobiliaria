import styled from 'styled-components';
import { colors } from '../../theme';

export const Filtros = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(165px, 100%), 1fr));
  gap: 16px;
  padding: 20px;
  border-radius: 6px;
  background: ${colors.nevoa};
`;

export const Acoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
`;

export const Vazio = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
  padding: clamp(32px, 6vw, 72px);
  border-radius: 6px;
  background: ${colors.araucaria};
  color: ${colors.pedra};
`;
