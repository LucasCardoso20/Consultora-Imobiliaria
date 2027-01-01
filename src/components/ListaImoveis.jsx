import styled, { keyframes } from 'styled-components';
import ImovelCard from './ImovelCard/ImovelCard';
import { Botao, Grade, Pilha, Texto } from './ui.styles';
import { colors } from '../theme';

const pulsar = keyframes`50% { opacity: 0.55; }`;
const Vaga = styled.div`
  aspect-ratio: 1.05;
  border-radius: 4px;
  background: ${colors.nevoa};
  animation: ${pulsar} 1.6s ease-in-out infinite;
`;

export default function ListaImoveis({ imoveis, erro, tentarDeNovo }) {
  if (erro) {
    return (
      <Pilha $alinhar="flex-start" role="alert">
        <Texto>Não foi possível carregar os imóveis. Verifique sua conexão e tente de novo.</Texto>
        <Botao type="button" onClick={tentarDeNovo}>Tentar de novo</Botao>
      </Pilha>
    );
  }
  if (!imoveis) return <Grade role="status" aria-label="Carregando imóveis">{[1, 2, 3].map((n) => <Vaga key={n} />)}</Grade>;
  return <Grade>{imoveis.map((i) => <ImovelCard key={i._id} imovel={i} />)}</Grade>;
}
