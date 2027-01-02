import styled, { keyframes } from 'styled-components';
import Ligacao from '../../components/Ligacao';
import { comMovimento, curva, linhaTopo, surgirFilhos, surgirQuadros, tracarFilhos } from '../../motion';
import { colors, fonts, gutter } from '../../theme';

const erguer = keyframes`from { transform: translateY(110%); }`;
const aproximar = keyframes`from { transform: scale(1.09); }`;
const passear = keyframes`from { transform: translateY(-5%) scale(1.1); } to { transform: translateY(5%) scale(1.1); }`;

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
  overflow: hidden;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 62% 100%;
    transform-origin: 70% 100%;
    ${comMovimento`animation: ${aproximar} 1.6s ${curva} both;`}
  }
`;

export const Chamada = styled.h1`
  font: 500 clamp(40px, 5.4vw, 76px) / 1.02 ${fonts.titulo};
  letter-spacing: -0.015em;
  text-wrap: balance;
  /* Cada palavra sobe de trás de uma borda. */
  > span { display: inline-block; overflow: hidden; padding-bottom: 0.14em; margin-bottom: -0.14em; vertical-align: top; }
  > span > span { display: inline-block; ${comMovimento`animation: ${erguer} 0.8s ${curva} both;`} }
`;

export const Apresentacao = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  max-width: 620px;
  ${comMovimento`animation: ${surgirQuadros} 0.7s ${curva} 0.28s both;`}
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
  ${comMovimento`animation: ${surgirQuadros} 0.7s ${curva} 0.4s both;`}
  > button { grid-column: 1 / -1; }
`;

export const Colunas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px 64px;
  > :first-child { flex: 1 1 300px; }
  > :last-child { flex: ${(p) => p.$direita || 1.3} 1 min(460px, 100%); min-width: 0; }
`;

export const Caminho = styled(Ligacao)`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 24px;
  position: relative;
  padding: 18px 56px 18px 0;
  background: linear-gradient(${colors.basalto}, ${colors.basalto}) 0 0 / 100% 1px no-repeat;
  transition: background-size 0.45s ${curva}, color 0.25s;
  text-decoration: none;
  strong { flex: 0 0 210px; font: 500 26px ${fonts.titulo}; }
  span { flex: 1 1 240px; line-height: 1.45; }
  strong, span { transition: transform 0.45s ${curva}; }
  /* A linha de cima desce e preenche a faixa. */
  &::after {
    content: '';
    position: absolute;
    right: 20px;
    top: 50%;
    width: 11px;
    height: 11px;
    border: solid currentColor;
    border-width: 2.5px 2.5px 0 0;
    transform: translate(-10px, -50%) rotate(45deg);
    opacity: 0;
    transition: transform 0.45s ${curva}, opacity 0.25s;
  }
  &:hover, &:focus-visible {
    background-size: 100% 100%;
    color: ${colors.ipe};
    strong, span { transform: translateX(20px); }
    &::after { transform: translate(0, -50%) rotate(45deg); opacity: 1; }
  }
`;

export const Etapas = styled.ol`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
  gap: 36px 28px;
  ${tracarFilhos}
`;

export const Etapa = styled.li`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 23px;
  ${linhaTopo(colors.araucaria)}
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
  overflow: hidden;
  background: #ebd9cb;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 30% 0;
    ${comMovimento`
      @supports (animation-timeline: view()) {
        animation: ${passear} linear both;
        animation-timeline: view();
      }
    `}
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
  ${surgirFilhos}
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
