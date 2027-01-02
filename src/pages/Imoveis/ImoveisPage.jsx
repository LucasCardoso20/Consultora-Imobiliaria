import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CampoSelecao from '../../components/CampoSelecao';
import ListaImoveis from '../../components/ListaImoveis';
import { BotaoLink, BotaoTexto, Faixa, Linha, Pilha, Texto, Titulo, TituloPagina } from '../../components/ui.styles';
import { site } from '../../content/site';
import { filtrar, negocios, opcoesBairro, ordens, precos, quartos, tipos } from '../../lib/filtros';
import { plural, reais, zap } from '../../lib/format';
import { useFavoritos } from '../../lib/useFavoritos';
import { useImoveis } from '../../lib/useImoveis';
import { comTransicao, marcarFiltro } from '../../lib/transicao';
import { useTitulo } from '../../lib/useTitulo';
import { Acoes, Filtros, Vazio } from './ImoveisPage.styles';

const PADRAO = { negocio: 'todos', tipo: 'todos', bairro: 'todos', quartos: '0', max: '0', ordem: 'destaque' };

const pedido = (f) =>
  [
    `Olá, Marilda! Procuro um ${f.tipo === 'terreno' ? 'terreno' : 'imóvel'}`,
    f.negocio === 'venda' && ' para comprar',
    f.negocio === 'aluguel' && ' para alugar',
    f.bairro === 'todos' ? ` em ${site.regiao}` : ` no bairro ${f.bairro}`,
    Number(f.quartos) > 0 && `, com ${plural(Number(f.quartos), 'quarto', 'quartos')} ou mais`,
    Number(f.max) > 0 && `, até ${reais(Number(f.max))}`,
    '.',
  ].filter(Boolean).join('');

export default function ImoveisPage() {
  const { imoveis, erro, tentarDeNovo } = useImoveis();
  const { favoritos } = useFavoritos();
  const [soFavoritos, setSoFavoritos] = useState(false);
  const [params, setParams] = useSearchParams();
  useTitulo(`Imóveis em ${site.regiao}`);

  const f = Object.fromEntries(Object.entries(PADRAO).map(([k, v]) => [k, params.get(k) || v]));
  const mudar = (campo) => (valor) => {
    const p = new URLSearchParams(params);
    if (valor === PADRAO[campo]) p.delete(campo);
    else p.set(campo, valor);
    if (campo === 'negocio') p.delete('max');
    if (campo === 'tipo' && valor === 'terreno') p.delete('quartos');
    marcarFiltro();
    setParams(p, { replace: true, viewTransition: true });
  };
  const limpar = () => {
    setSoFavoritos(false);
    marcarFiltro();
    setParams({}, { replace: true, viewTransition: true });
  };

  const lista = imoveis && filtrar(imoveis, f).filter((i) => !soFavoritos || favoritos.includes(i._id));

  const semImoveis = imoveis?.length === 0;

  return (
    <Faixa>
      <Pilha $gap={32}>
        <TituloPagina>Imóveis em {site.regiao}</TituloPagina>
        <Filtros role="search" aria-label="Filtrar imóveis">
          <CampoSelecao id="f-negocio" rotulo="Negócio" valor={f.negocio} aoMudar={mudar('negocio')} opcoes={negocios} />
          <CampoSelecao id="f-tipo" rotulo="Tipo" valor={f.tipo} aoMudar={mudar('tipo')} opcoes={tipos} />
          <CampoSelecao id="f-bairro" rotulo="Bairro" valor={f.bairro} aoMudar={mudar('bairro')} opcoes={opcoesBairro(imoveis)} />
          {f.tipo !== 'terreno' && <CampoSelecao id="f-quartos" rotulo="Quartos" valor={f.quartos} aoMudar={mudar('quartos')} opcoes={quartos} />}
          <CampoSelecao id="f-max" rotulo="Preço máximo" valor={f.max} aoMudar={mudar('max')} opcoes={precos(f.negocio)} />
          <CampoSelecao id="f-ordem" rotulo="Ordenar por" valor={f.ordem} aoMudar={mudar('ordem')} opcoes={ordens} />
        </Filtros>
        <Linha $alinhar="center">
          <strong aria-live="polite">{lista ? plural(lista.length, 'imóvel encontrado', 'imóveis encontrados') : ''}</strong>
          <Acoes>
            <BotaoTexto type="button" aria-pressed={soFavoritos} onClick={() => comTransicao(() => setSoFavoritos(!soFavoritos))}>
              {soFavoritos ? 'Mostrar todos' : `Ver favoritos (${favoritos.length})`}
            </BotaoTexto>
            <BotaoTexto type="button" onClick={limpar}>Limpar filtros</BotaoTexto>
          </Acoes>
        </Linha>
        {lista?.length === 0 ? (
          <Vazio>
            <Titulo>{semImoveis ? 'Nenhum imóvel disponível hoje' : soFavoritos ? 'Nenhum favorito com esses filtros' : 'Nada com esses filtros hoje'}</Titulo>
            <Texto>{semImoveis ? 'Conte o que procura e a Marilda avisa quando aparecer um imóvel com esse perfil.' : soFavoritos ? 'Toque no coração de um imóvel para guardá-lo aqui.' : 'Tire um filtro ou peça uma busca. A Marilda avisa quando aparecer um imóvel com esse perfil.'}</Texto>
            {(semImoveis || !soFavoritos) && <BotaoLink href={zap(pedido(f))} target="_blank" rel="noreferrer">Pedir esta busca</BotaoLink>}
          </Vazio>
        ) : (
          <ListaImoveis emFiltro imoveis={lista} erro={erro} tentarDeNovo={tentarDeNovo} />
        )}
      </Pilha>
    </Faixa>
  );
}
