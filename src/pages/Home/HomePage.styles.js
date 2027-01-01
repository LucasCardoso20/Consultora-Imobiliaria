import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { colors, fonts, gutter } from '../../theme';

export const Abertura = styled.section`
  display: flex;
  flex-wrap: wrap;
  background: ${colors.araucaria};
  color: ${colors.pedra};
`;

export const AberturaTexto = styled.div`
  flex: 1 1 440px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
  padding: clamp(40px, 6vw, 88px) clamp(20px, 4vw, 64px) clamp(40px, 6vw, 88px) ${gutter};
`;

export const AberturaImagem = styled.div`
  position: relative;
  flex: 1.25 1 480px;
  min-width: 0;
  min-height: clamp(320px, 48vw, 700px);
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 62% 100%;
  }
`;

export const Chamada = styled.h1`
  font: 500 clamp(40px, 5.4vw, 76px) / 1.02 ${fonts.titulo};
  letter-spacing: -0.015em;
  text-wrap: balance;
`;

export const Apresentacao = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  max-width: 620px;
  p {
    min-width: 0;
    font-size: 19px;
    line-height: 1.6;
    color: ${colors.nevoa};
    text-wrap: pretty;
  }
`;

export const Busca = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
  gap: 14px;
  max-width: 620px;
  padding: 20px;
  border-radius: 6px;
  background: ${colors.pedra};
  color: ${colors.basalto};
  > button { grid-column: 1 / -1; }
`;

export const Colunas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px 64px;
  > :first-child { flex: 1 1 300px; }
  > :last-child { flex: ${(p) => p.$direita || 1.3} 1 min(460px, 100%); min-width: 0; }
`;

export const Caminho = styled(Link)`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 24px;
  padding: 18px 0;
  border-top: 1px solid ${colors.basalto};
  text-decoration: none;
  strong { flex: 0 0 210px; font: 500 26px ${fonts.titulo}; }
  span { flex: 1 1 240px; line-height: 1.45; }
  &:hover strong { text-decoration: underline; text-underline-offset: 5px; }
`;

export const Etapas = styled.ol`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
  gap: 36px 28px;
`;

export const Etapa = styled.li`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 20px;
  border-top: 3px solid ${colors.araucaria};
  h3 { font: 500 22px / 1.2 ${fonts.titulo}; }
  p { line-height: 1.6; color: ${colors.cinza}; }
`;

export const Sobre = styled.section`
  display: flex;
  flex-wrap: wrap;
  background: ${colors.nevoa};
`;

export const SobreFoto = styled.div`
  position: relative;
  flex: 1 1 380px;
  min-width: 0;
  min-height: clamp(400px, 44vw, 600px);
  background: #ebd9cb;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 30% 0;
  }
`;

export const SobreTexto = styled.div`
  flex: 1.2 1 440px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
  padding: clamp(40px, 7vw, 104px) max(20px, 5vw);
`;

export const Opcoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

export const Servicos = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px 64px;
  > h2 { flex: 1 1 200px; }
  ul {
    flex: 3 1 min(460px, 100%);
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
    gap: 0 28px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li { padding: 12px 0; border-top: 1px solid ${colors.linha}; font-weight: 500; }
`;
