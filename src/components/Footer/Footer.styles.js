import styled from 'styled-components';
import { colors, fonts, gutter } from '../../theme';
import petitPave from '../../assets/petit-pave.svg';

export const Rodape = styled.footer`
  background: ${colors.basalto};
  color: ${colors.pedra};
`;

export const Pave = styled.div`
  height: 110px;
  background: url("${petitPave}") center / auto 100% repeat-x;
`;

export const Conteudo = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 28px 60px;
  padding: 40px ${gutter} 96px;
`;

export const Nome = styled.p`
  font: 500 24px ${fonts.titulo};
  margin-bottom: 6px;
`;

export const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0 28px;
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-weight: 500;
    text-underline-offset: 4px;
  }
`;
