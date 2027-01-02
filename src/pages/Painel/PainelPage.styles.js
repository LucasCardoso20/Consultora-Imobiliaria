import styled from 'styled-components';
import { comMovimento, curva, surgirQuadros } from '../../motion';
import { colors, fonts, gutter } from '../../theme';

export const Topo = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 24px;
  padding: 14px ${gutter};
  background: ${colors.araucaria};
  color: ${colors.pedra};
  a, button { display: inline-flex; align-items: center; min-height: 44px; }
`;

export const Marcado = styled.strong`
  display: flex;
  align-items: center;
  gap: 12px;
  font: 500 20px ${fonts.titulo};
`;

export const Corpo = styled.main`
  padding: 32px ${gutter} 72px;
`;

export const Estreito = styled.div`
  display: grid;
  gap: 20px;
  max-width: ${(p) => p.$largura || 760}px;
  margin: 0 auto;
`;

export const Abas = styled.nav`
  display: flex;
  gap: 28px;
  border-bottom: 1px solid ${colors.linha};
  button {
    min-height: 52px;
    padding: 0;
    border: 0;
    border-bottom: 4px solid transparent;
    background: none;
    font: 500 20px ${fonts.titulo};
  }
  button[aria-pressed='true'] { border-color: ${colors.ipe}; }
`;

export const Itens = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Item = styled.li`
  border-bottom: 1px solid ${colors.linha};
  button {
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    padding: 14px 0;
    border: 0;
    background: none;
    text-align: left;
  }
  button:hover strong { text-decoration: underline; text-underline-offset: 3px; }
  img { flex: none; width: 96px; aspect-ratio: 3 / 2; border-radius: 4px; object-fit: cover; }
  strong { display: block; font: 500 19px/1.25 ${fonts.titulo}; }
  span { min-width: 0; overflow-wrap: anywhere; }
  small { display: block; margin-top: 2px; font-size: 15px; color: ${colors.cinza}; }
  em { font-style: normal; font-weight: 600; color: ${colors.basalto}; }
`;

export const Entrada = styled.input`
  width: 100%;
  min-height: 50px;
  padding: 0 12px;
  border: 1px solid ${colors.borda};
  border-radius: 4px;
  background: ${colors.branco};
  color: ${colors.basalto};
  font: 500 16px ${fonts.texto};
`;

export const Dupla = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(${(p) => p.$minimo || 200}px, 100%), 1fr));
  gap: 20px 16px;
  align-items: end;
`;

export const Dica = styled.small`
  font-size: 14px;
  font-weight: 400;
  color: ${colors.cinza};
`;

export const Marcar = styled.label`
  display: flex;
  gap: 12px;
  align-items: flex-start;
  min-height: 44px;
  padding: 8px 0;
  font-weight: 600;
  input { flex: none; width: 24px; height: 24px; margin: 0; accent-color: ${colors.araucaria}; }
  small { display: block; }
`;

export const Fotos = styled.ol`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 16px;
  img { width: 100%; aspect-ratio: 3 / 2; border-radius: 4px; object-fit: cover; background: ${colors.nevoa}; }
  div { display: flex; flex-wrap: wrap; align-items: center; gap: 0 14px; }
  button { min-height: 44px; padding: 0; border: 0; background: none; font-size: 15px; font-weight: 500; text-decoration: underline; text-underline-offset: 3px; }
  b { min-height: 44px; display: inline-flex; align-items: center; font-size: 15px; }
`;

export const Enviar = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 64px;
  padding: 12px;
  border: 2px dashed ${colors.borda};
  border-radius: 4px;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
  &:hover { background: ${colors.nevoa}; }
  &:focus-within { outline: 3px solid ${colors.ipe}; outline-offset: 2px; }
  input { position: absolute; width: 1px; height: 1px; opacity: 0; }
`;

export const Aviso = styled.p`
  padding: 12px 16px;
  border-radius: 4px;
  background: ${(p) => (p.$erro ? '#FBE3DF' : colors.nevoa)};
  color: ${(p) => (p.$erro ? '#7A1C10' : colors.araucaria)};
  font-weight: 500;
  ${comMovimento`animation: ${surgirQuadros} 0.4s ${curva};`}
`;

export const Rodape = styled.div`
  position: sticky;
  bottom: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
  padding: 14px 0;
  border-top: 1px solid ${colors.linha};
  background: ${colors.pedra};
`;

export const OpcaoForm = styled.fieldset`
  display: grid;
  gap: 16px;
  min-width: 0;
  margin: 0;
  padding: 8px 20px 16px;
  border: 1px solid ${colors.linha};
  border-radius: 4px;
  legend { padding: 0 8px; margin-left: -8px; font: 500 19px ${fonts.titulo}; }
`;

export const Acoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;
