import styled from 'styled-components';
import { linhaTopo, surgirFilhos, tracarFilhos } from '../../motion';
import { colors, fonts } from '../../theme';

export const Mural = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 48px 40px;
  ${surgirFilhos}
  ${tracarFilhos}
`;

export const Depoimento = styled.figure`
  flex: 1 1 min(${(p) => (p.$unico ? '100%' : '340px')}, 100%);
  min-width: 0;
  margin: 0;
  padding-top: 27px;
  ${linhaTopo(colors.araucaria)}
  display: flex;
  flex-wrap: wrap;
  flex-direction: ${(p) => (p.$unico ? 'row-reverse' : 'column')};
  gap: 24px 64px;
  blockquote {
    flex: ${(p) => (p.$unico ? '3 1 min(480px, 100%)' : 'none')};
    min-width: 0;
    margin: 0;
    font: ${(p) => (p.$unico ? `500 clamp(21px, 2.1vw, 27px) / 1.45 ${fonts.titulo}` : 'inherit')};
    line-height: ${(p) => (p.$unico ? 1.45 : 1.65)};
    text-wrap: pretty;
    white-space: pre-line;
  }
  figcaption {
    flex: ${(p) => (p.$unico ? '1 1 200px' : 'none')};
    display: flex;
    flex-direction: column;
    color: ${colors.cinza};
  }
  svg { margin-bottom: 10px; }
  strong { font: 500 22px / 1.3 ${fonts.titulo}; color: ${colors.basalto}; }
`;
