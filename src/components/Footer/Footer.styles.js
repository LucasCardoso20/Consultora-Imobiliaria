import styled, { keyframes } from 'styled-components';
import { comMovimento } from '../../motion';
import { colors, fonts, gutter } from '../../theme';
import petitPave from '../../assets/petit-pave.svg';

export const Rodape = styled.footer`
  background: ${colors.basalto};
  color: ${colors.pedra};
`;

// A calçada anda um desenho enquanto o rodapé entra na tela.
const andar = keyframes`from { background-position-x: calc(50% + 110px); } to { background-position-x: 50%; }`;

export const Pave = styled.div`
  height: 110px;
  background: url("${petitPave}") center / auto 100% repeat-x;
  ${comMovimento`
    @supports (animation-timeline: view()) {
      animation: ${andar} linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 50%;
    }
  `}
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
    transition: text-underline-offset 0.2s, color 0.2s;
    &:hover { color: ${colors.ipe}; text-underline-offset: 7px; }
  }
`;
