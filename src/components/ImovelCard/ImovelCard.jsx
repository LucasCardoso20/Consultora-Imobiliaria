import FotoImovel from '../FotoImovel';
import { localTexto, negocioTexto, precoTexto, resumo } from '../../lib/format';
import { useFavoritos } from '../../lib/useFavoritos';
import { Cartao, Moldura, Favorito, Dados, Topo, Nome, Resumo, Preco } from './ImovelCard.styles';

export default function ImovelCard({ imovel }) {
  const { favoritos, alternar } = useFavoritos();
  const salvo = favoritos.includes(imovel._id);

  return (
    <Cartao>
      <Moldura>
        <FotoImovel imovel={imovel} foto={imovel.fotos[0]} sizes="(max-width: 700px) 92vw, 400px" alt="" />
      </Moldura>
      <Dados>
        <Topo><span>{localTexto(imovel)}</span><span>{negocioTexto(imovel)}</span></Topo>
        <h3><Nome to={`/imoveis/${imovel.slug}`}>{imovel.titulo}</Nome></h3>
        <Resumo>{resumo(imovel)}</Resumo>
        <Preco>{precoTexto(imovel)}</Preco>
      </Dados>
      <Favorito type="button" aria-pressed={salvo} aria-label={`Favoritar ${imovel.titulo}`} onClick={() => alternar(imovel._id)}>
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20.5C5 15.8 3 12.4 3 9a4.8 4.8 0 0 1 9-2.3A4.8 4.8 0 0 1 21 9c0 3.4-2 6.8-9 11.5Z" />
        </svg>
      </Favorito>
    </Cartao>
  );
}
