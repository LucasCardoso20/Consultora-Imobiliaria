import styled, { keyframes } from 'styled-components';
import Ligacao from '../../components/Ligacao';
import { comMovimento, curva, linhaTopo, tracarFilhos } from '../../motion';
import { colors, fonts } from '../../theme';

export const Voltar = styled(Ligacao)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-bottom: 20px;
  font-weight: 500;
  text-underline-offset: 4px;
`;

export const PrecoGrande = styled.p`
  font: 500 clamp(30px, 4vw, 44px) / 1.1 ${fonts.titulo};
`;

export const Corpo = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 48px 64px;
  padding-top: 16px;
`;

export const Principal = styled.div`
  flex: 1.7 1 min(460px, 100%);
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 44px;
`;

export const Lateral = styled.aside`
  flex: 1 1 320px;
  min-width: 0;
`;

export const ListaFatos = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
  gap: 20px;
  ${tracarFilhos}
`;

export const Fato = styled.div`
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 2px;
  padding-top: 15px;
  ${linhaTopo(colors.araucaria)}
  dt { font-size: 15px; color: ${colors.cinza}; }
  dd { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; font: 500 32px ${fonts.titulo}; }
  dd span { display: inline-flex; gap: 6px; }
`;

const rolar = keyframes`from { opacity: 0; transform: translateY(0.45em); }`;

export const Numero = styled.b`
  display: inline-block;
  font-weight: inherit;
  ${comMovimento`animation: ${rolar} 0.35s ${curva};`}
`;

export const Passo = styled.button`
  width: 44px;
  height: 44px;
  padding: 0;
  border: 2px solid ${colors.araucaria};
  border-radius: 4px;
  background: transparent;
  color: ${colors.araucaria};
  font: 500 24px/1 ${fonts.texto};
  transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.3s ${curva};
  &:active:not(:disabled) { transform: scale(0.9); }
  &:hover:not(:disabled) { background: ${colors.araucaria}; color: ${colors.pedra}; }
  &:disabled { border-color: ${colors.linha}; color: ${colors.borda}; cursor: default; }
`;

export const Opcoes = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(230px, 100%), 1fr));
  gap: 12px;
`;

export const OpcaoImovel = styled.button`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 72px;
  padding: 14px 16px;
  border: 1px solid ${colors.borda};
  border-radius: 4px;
  background: ${colors.branco};
  color: ${colors.basalto};
  text-align: left;
  transition: background 0.25s, color 0.25s, border-color 0.25s, transform 0.3s ${curva};
  &:active { transform: scale(0.98); }
  strong { font-weight: 600; }
  strong::first-letter { text-transform: uppercase; }
  &:hover { border-color: ${colors.araucaria}; }
  &[aria-pressed='true'] { border-color: ${colors.araucaria}; background: ${colors.araucaria}; color: ${colors.pedra}; }
`;

export const Custo = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${colors.linha};
  strong { white-space: nowrap; }
`;

export const Visita = styled.div`
  position: sticky;
  top: 96px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 28px;
  border-radius: 6px;
  background: ${colors.araucaria};
  color: ${colors.pedra};
  > p { font-size: 16px; color: ${colors.nevoa}; }
`;

export const VisitaTopo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const Dupla = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  button { padding: 8px 6px; line-height: 1.3; }
`;

export const Periodo = styled.span`
  display: block;
  font-size: 14px;
  font-weight: 500;
`;
