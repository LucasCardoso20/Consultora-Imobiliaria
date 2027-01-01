import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import FotoImovel from '../../components/FotoImovel';
import ListaImoveis from '../../components/ListaImoveis';
import { Avatar, BotaoLink, BotaoTexto, Faixa, Linha, Opcao, Pilha, Rotulo, Texto, Titulo, TituloPagina } from '../../components/ui.styles';
import { ehAluguel, negocioTexto, parcelaMensal, precoTexto, proximasVisitas, reais, zap } from '../../lib/format';
import { useFavoritos } from '../../lib/useFavoritos';
import { useImoveis } from '../../lib/useImoveis';
import { useTitulo } from '../../lib/useTitulo';
import { colors } from '../../theme';
import retrato from '../../assets/marilda-retrato.jpg';
import NaoEncontradaPage from '../NaoEncontradaPage';
import {
  Voltar, PrecoGrande, FotoPrincipal, Miniaturas, Miniatura, Corpo, Principal, Lateral, Fatos, Fato, Custo,
  Simulador, Parcela, Faixas, Visita, VisitaTopo, Dupla, Periodo,
} from './ImovelDetalhePage.styles';

function Galeria({ imovel }) {
  const [atual, setAtual] = useState(0);
  const { fotos } = imovel;

  return (
    <Pilha $gap={12}>
      <FotoPrincipal>
        <FotoImovel
          imovel={imovel} foto={fotos[atual]} sizes="(max-width: 1240px) 92vw, 1240px"
          loading="eager" alt={fotos.length > 1 ? `${imovel.titulo}, foto ${atual + 1} de ${fotos.length}` : imovel.titulo}
        />
      </FotoPrincipal>
      {fotos.length > 1 && (
        <Miniaturas>
          {fotos.map((f, n) => (
            <Miniatura key={f} type="button" aria-pressed={n === atual} aria-label={`Ver foto ${n + 1}`} onClick={() => setAtual(n)}>
              <FotoImovel imovel={imovel} foto={f} sizes="150px" alt="" />
            </Miniatura>
          ))}
        </Miniaturas>
      )}
    </Pilha>
  );
}

function Deslizante({ id, rotulo, texto, valor, aoMudar, ...limites }) {
  return (
    <Rotulo htmlFor={id}>
      <Faixas><span>{rotulo}</span><span>{texto}</span></Faixas>
      <input id={id} type="range" value={valor} aria-valuetext={texto} onChange={(e) => aoMudar(Number(e.target.value))} {...limites} />
    </Rotulo>
  );
}

function Financiamento({ preco }) {
  const [entrada, setEntrada] = useState(30);
  const [prazo, setPrazo] = useState(30);
  const [juros, setJuros] = useState(11.5);
  const parcela = parcelaMensal(preco * (1 - entrada / 100), juros, prazo);

  return (
    <Simulador>
      <Titulo $menor>Simule o financiamento</Titulo>
      <p aria-live="polite">Parcela estimada<Parcela>{reais(parcela)} por mês</Parcela></p>
      <Deslizante id="entrada" rotulo="Entrada" texto={`${entrada}% (${reais((preco * entrada) / 100)})`} valor={entrada} aoMudar={setEntrada} min={20} max={80} step={5} />
      <Deslizante id="prazo" rotulo="Prazo" texto={`${prazo} anos`} valor={prazo} aoMudar={setPrazo} min={5} max={35} step={1} />
      <Deslizante id="juros" rotulo="Juros ao ano" texto={`${juros.toLocaleString('pt-BR')}%`} valor={juros} aoMudar={setJuros} min={6} max={16} step={0.25} />
      <small>Cálculo com parcelas fixas, sem seguros e taxas. Ajuste os juros à proposta do seu banco.</small>
    </Simulador>
  );
}

function AgendarVisita({ imovel }) {
  const [visitas] = useState(() => proximasVisitas(6));
  const [escolhida, setEscolhida] = useState(visitas[0]);
  const { favoritos, alternar } = useFavoritos();
  const mensagem = `Olá, Marilda! Gostaria de visitar: ${imovel.titulo}, ${imovel.bairro}. Sugestão: ${escolhida.dia}, ${escolhida.periodo}.`;

  return (
    <Visita>
      <VisitaTopo>
        <Avatar $tamanho={64} src={retrato} alt="" />
        <Titulo $menor>Agende uma visita</Titulo>
      </VisitaTopo>
      <p>Sugira um dia. A Marilda confirma o horário com você.</p>
      <Dupla role="group" aria-label="Dia">
        {visitas.map((v) => (
          <Opcao key={v.dia} type="button" aria-pressed={v === escolhida} onClick={() => setEscolhida(v)}>
            {v.dia}<Periodo>{v.periodo}</Periodo>
          </Opcao>
        ))}
      </Dupla>
      <BotaoLink href={zap(mensagem)} target="_blank" rel="noreferrer">Pedir visita no WhatsApp</BotaoLink>
      <BotaoTexto type="button" onClick={() => alternar(imovel._id)}>
        {favoritos.includes(imovel._id) ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
      </BotaoTexto>
    </Visita>
  );
}

function Detalhe({ imovel, imoveis }) {
  const aluguel = ehAluguel(imovel);
  useTitulo(`${imovel.titulo}, ${imovel.bairro}`);

  const fatos = [
    [imovel.area, 'm² de área', 'm² de área'],
    [imovel.quartos, 'quarto', 'quartos'],
    [imovel.banheiros, 'banheiro', 'banheiros'],
    [imovel.vagas, 'vaga', 'vagas'],
  ].filter(([v]) => v > 0);

  const { condominio, iptu, preco } = imovel;
  const temCustos = condominio != null || iptu != null;
  const custos = temCustos ? [
    preco && [aluguel ? 'Aluguel por mês' : 'Preço de venda', reais(preco)],
    condominio != null && ['Condomínio por mês', condominio ? reais(condominio) : 'Não tem'],
    iptu != null && (aluguel ? ['IPTU por mês', reais(iptu / 12)] : ['IPTU por ano', reais(iptu)]),
    aluguel && preco && condominio != null && iptu != null && ['Total por mês', reais(preco + condominio + iptu / 12)],
  ].filter(Boolean) : [];

  const outros = imoveis
    .filter((i) => i._id !== imovel._id)
    .sort((a, b) => (ehAluguel(b) === aluguel) - (ehAluguel(a) === aluguel))
    .slice(0, 3);

  return (
    <>
      <Pilha $gap={28}>
        <Linha>
          <Pilha $gap={8}>
            <TituloPagina>{imovel.titulo}</TituloPagina>
            <Texto $tamanho={18} $cor={colors.cinza}>{[imovel.bairro, imovel.cidade].filter(Boolean).join(', ')}. {negocioTexto(imovel)}</Texto>
          </Pilha>
          <PrecoGrande>{precoTexto(imovel)}</PrecoGrande>
        </Linha>
        <Galeria imovel={imovel} />
        <Corpo>
          <Principal>
            <Fatos>
              {fatos.map(([v, um, varios]) => <Fato key={varios}><dt>{v === 1 ? um : varios}</dt><dd>{v.toLocaleString('pt-BR')}</dd></Fato>)}
            </Fatos>
            {imovel.descricao && <Pilha><Titulo $menor>Como é o imóvel</Titulo><Texto $tamanho={18}>{imovel.descricao}</Texto></Pilha>}
            {imovel.atencao && <Pilha><Titulo $menor>Vale saber antes da visita</Titulo><Texto $tamanho={18}>{imovel.atencao}</Texto></Pilha>}
            {custos.length > 0 && (
              <Pilha>
                <Titulo $menor>Custos do imóvel</Titulo>
                {custos.map(([t, v]) => <Custo key={t}><span>{t}</span><strong>{v}</strong></Custo>)}
              </Pilha>
            )}
            {!aluguel && preco > 0 && <Financiamento preco={preco} />}
          </Principal>
          <Lateral><AgendarVisita imovel={imovel} /></Lateral>
        </Corpo>
      </Pilha>
      {outros.length > 0 && (
        <Pilha $gap={28} style={{ marginTop: 72 }}>
          <Titulo>Outros imóveis para ver</Titulo>
          <ListaImoveis imoveis={outros} />
        </Pilha>
      )}
    </>
  );
}

export default function ImovelDetalhePage() {
  const { slug } = useParams();
  const { imoveis, erro, tentarDeNovo } = useImoveis();
  const imovel = imoveis?.find((i) => i.slug === slug);

  if (imoveis && !imovel) return <NaoEncontradaPage titulo="Este imóvel não está mais disponível" texto="Ele pode ter sido vendido ou alugado. Veja as outras opções de hoje." />;

  return (
    <Faixa style={{ paddingTop: 20 }}>
      <Voltar as={Link} to="/imoveis">Voltar aos imóveis</Voltar>
      {imovel ? <Detalhe key={imovel._id} imovel={imovel} imoveis={imoveis} /> : <ListaImoveis imoveis={null} erro={erro} tentarDeNovo={tentarDeNovo} />}
    </Faixa>
  );
}
