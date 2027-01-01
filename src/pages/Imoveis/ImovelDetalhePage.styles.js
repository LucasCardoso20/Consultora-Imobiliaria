import styled from 'styled-components';
import { colors, fonts } from '../../theme';

export const Voltar = styled.a`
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

export const FotoPrincipal = styled.div`
  overflow: hidden;
  border-radius: 6px;
  background: ${colors.nevoa};
  img { width: 100%; height: clamp(260px, 50vw, 640px); object-fit: cover; }
`;

export const Miniaturas = styled.div`
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 4px;
`;

export const Miniatura = styled.button`
  flex: 0 0 clamp(96px, 12vw, 150px);
  padding: 0;
  overflow: hidden;
  border: 3px solid transparent;
  border-radius: 6px;
  background: transparent;
  &[aria-pressed='true'] { border-color: ${colors.ipe}; }
  img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; }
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

export const Fatos = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 20px;
`;

export const Fato = styled.div`
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 2px;
  padding-top: 12px;
  border-top: 3px solid ${colors.araucaria};
  dt { font-size: 15px; color: ${colors.cinza}; }
  dd { font: 500 32px ${fonts.titulo}; }
`;

export const Custo = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${colors.linha};
  strong { white-space: nowrap; }
`;

export const Simulador = styled.section`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: clamp(20px, 4vw, 36px);
  border-radius: 6px;
  background: ${colors.nevoa};
  input { width: 100%; height: 44px; margin: 0; accent-color: ${colors.araucaria}; }
  small { font-size: 14px; color: #33433d; }
`;

export const Parcela = styled.strong`
  display: block;
  font: 500 clamp(34px, 5vw, 52px) / 1.15 ${fonts.titulo};
`;

export const Faixas = styled.span`
  display: flex;
  justify-content: space-between;
  gap: 12px;
`;

export const Visita = styled.div`
  position: sticky;
  top: 24px;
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
