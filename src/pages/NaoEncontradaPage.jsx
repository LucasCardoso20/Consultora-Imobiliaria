import { BotaoRota, Faixa, Pilha, Texto, TituloPagina } from '../components/ui.styles';
import { useTitulo } from '../lib/useTitulo';

export default function NaoEncontradaPage({ titulo = 'Página não encontrada', texto = 'O endereço pode ter mudado. Veja os imóveis disponíveis hoje.' }) {
  useTitulo(titulo);
  return (
    <Faixa>
      <Pilha $gap={20} $alinhar="flex-start">
        <TituloPagina>{titulo}</TituloPagina>
        <Texto>{texto}</Texto>
        <BotaoRota to="/imoveis">Ver imóveis</BotaoRota>
      </Pilha>
    </Faixa>
  );
}
