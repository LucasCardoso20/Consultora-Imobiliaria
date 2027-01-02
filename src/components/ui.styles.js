import styled, { css } from 'styled-components';
import { curva, surgirFilhos } from '../motion';
import { colors, fonts, gutter } from '../theme';
import Ligacao from './Ligacao';

export const Faixa = styled.section`
  padding: clamp(48px, 7vw, 96px) ${gutter};
  background: ${(p) => p.$fundo || colors.pedra};
  color: ${(p) => p.$cor || colors.basalto};
  scroll-margin-top: 0;
`;

export const Pilha = styled.div`
  display: flex;
  flex-direction: column;
  align-items: ${(p) => p.$alinhar || 'stretch'};
  gap: ${(p) => p.$gap || 16}px;
  min-width: 0;
`;

export const Linha = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: ${(p) => p.$alinhar || 'end'};
  gap: 16px 40px;
`;

export const TituloPagina = styled.h1`
  font: 500 clamp(34px, 5vw, 60px) / 1.05 ${fonts.titulo};
  text-wrap: balance;
`;

export const Titulo = styled.h2`
  font: 500 ${(p) => (p.$menor ? '32px' : 'clamp(30px, 4vw, 48px)')} / 1.08 ${fonts.titulo};
  text-wrap: balance;
`;

export const Texto = styled.p`
  max-width: 36em;
  font-size: ${(p) => p.$tamanho || 17}px;
  line-height: 1.6;
  color: ${(p) => p.$cor || 'inherit'};
  text-wrap: pretty;
  white-space: pre-line;
`;

const base = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 0 26px;
  border-radius: 4px;
  font: 600 17px ${fonts.texto};
  text-align: center;
  text-decoration: none;
  transition: background 0.2s, color 0.2s, transform 0.3s ${curva};
  &:active { transform: scale(0.97); }
`;

const cheio = css`
  ${base}
  border: 0;
  background: ${colors.ipe};
  color: ${colors.basalto};
  &:hover { background: #ffcb2e; }
`;

export const Botao = styled.button`${cheio}`;
export const BotaoLink = styled.a`${cheio}`;
export const BotaoRota = styled(Ligacao)`${cheio}`;

export const BotaoContorno = styled(Ligacao)`
  ${base}
  border: 2px solid ${colors.araucaria};
  color: ${colors.araucaria};
  &:hover { background: ${colors.araucaria}; color: ${colors.pedra}; }
`;

export const BotaoTexto = styled.button`
  min-height: 44px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: 500 16px ${fonts.texto};
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: text-underline-offset 0.2s;
  &:hover { text-underline-offset: 6px; }
`;

export const Rotulo = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-size: 14px;
  font-weight: 600;
`;

const campo = css`
  width: 100%;
  min-height: 50px;
  padding: 0 12px;
  border: 1px solid ${colors.borda};
  border-radius: 4px;
  background: ${colors.branco};
  color: ${colors.basalto};
  font: 500 16px ${fonts.texto};
`;

export const Selecao = styled.select`${campo}`;
export const AreaTexto = styled.textarea`
  ${campo}
  padding: 12px;
  resize: vertical;
`;

export const Opcao = styled.button`
  min-height: 48px;
  padding: 0 18px;
  border: 1px solid ${colors.nevoa};
  border-radius: 4px;
  background: transparent;
  color: ${colors.pedra};
  font: 600 16px ${fonts.texto};
  transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.3s ${curva};
  &:active { transform: scale(0.96); }
  &:hover { background: rgba(255, 255, 255, 0.1); }
  &[aria-pressed='true'] {
    border-color: ${colors.ipe};
    background: ${colors.ipe};
    color: ${colors.basalto};
  }
`;

export const Grade = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
  gap: 48px 28px;
  ${surgirFilhos}
`;


export const Avatar = styled.img`
  flex: none;
  width: ${(p) => p.$tamanho}px;
  height: ${(p) => p.$tamanho}px;
  border-radius: 50%;
  object-fit: cover;
`;
