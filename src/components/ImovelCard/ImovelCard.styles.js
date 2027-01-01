import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { colors, fonts } from '../../theme';

export const Cartao = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
`;

export const Moldura = styled.div`
  overflow: hidden;
  border-radius: 4px;
  background: ${colors.nevoa};
  img {
    width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  ${Cartao}:hover & img { transform: scale(1.03); }
`;

export const Favorito = styled.button`
  position: absolute;
  z-index: 1;
  top: 12px;
  right: 12px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: ${colors.branco};
  svg { fill: none; stroke: ${colors.araucaria}; stroke-width: 1.8; }
  &[aria-pressed='true'] svg { fill: ${colors.ipe}; }
`;

export const Dados = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Topo = styled.p`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
  font-size: 15px;
  color: ${colors.cinza};
`;

export const Nome = styled(Link)`
  font: 500 22px / 1.2 ${fonts.titulo};
  text-decoration: none;
  /* O link cobre o cartão inteiro. */
  &::after { content: ''; position: absolute; inset: 0; }
  ${Cartao}:hover & { text-decoration: underline; text-underline-offset: 4px; }
`;

export const Resumo = styled.p`
  font-size: 16px;
  color: ${colors.cinza};
`;

export const Preco = styled.p`
  margin-top: 4px;
  font: 500 24px ${fonts.titulo};
`;
