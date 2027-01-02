import { Fragment, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CampoSelecao from '../../components/CampoSelecao';
import Petalas from '../../components/Petalas';
import ListaImoveis from '../../components/ListaImoveis';
import { AreaTexto, Avatar, Botao, BotaoContorno, BotaoLink, Faixa, Linha, Opcao, Pilha, Rotulo, Texto, Titulo } from '../../components/ui.styles';
import { etapas, servicos, site } from '../../content/site';
import { filtrar, negocios, opcoesBairro } from '../../lib/filtros';
import { plural, zap } from '../../lib/format';
import { useImoveis } from '../../lib/useImoveis';
import { revelar } from '../../motion';
import { useTitulo } from '../../lib/useTitulo';
import { colors } from '../../theme';
import ilustracao from '../../assets/ilustra-hero.svg';
import retrato from '../../assets/marilda-retrato.jpg';
import fotoSobre from '../../assets/marilda-sobre.jpg';
import Depoimentos from './Depoimentos';
import {
  Abertura, AberturaTexto, AberturaImagem, Chamada, Apresentacao, Busca, Colunas, Caminho, Etapas,
  Etapa, Servicos, Sobre, SobreFoto, SobreTexto, Opcoes,
} from './HomePage.styles';

const objetivos = ['Quero comprar', 'Quero alugar', 'Quero vender', 'Quero investir', 'Quero anunciar para aluguel'];

function BuscaRapida({ imoveis }) {
  const [negocio, setNegocio] = useState('todos');
  const [bairro, setBairro] = useState('todos');
  const navigate = useNavigate();
  const total = imoveis ? filtrar(imoveis, { negocio, bairro }).length : 0;

  const buscar = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (negocio !== 'todos') p.set('negocio', negocio);
    if (bairro !== 'todos') p.set('bairro', bairro);
    navigate(`/imoveis${p.size ? `?${p}` : ''}`, { viewTransition: true });
  };

  return (
    <Busca onSubmit={buscar}>
      <CampoSelecao id="busca-negocio" rotulo="Quero" valor={negocio} aoMudar={setNegocio} opcoes={negocios} />
      <CampoSelecao id="busca-bairro" rotulo="Bairro" valor={bairro} aoMudar={setBairro} opcoes={opcoesBairro(imoveis)} />
      <Botao type="submit">{total ? `Ver ${plural(total, 'imóvel', 'imóveis')}` : 'Buscar imóveis'}</Botao>
    </Busca>
  );
}

function Contato() {
  const [objetivo, setObjetivo] = useState(objetivos[0]);
  const [detalhes, setDetalhes] = useState('');
  const mensagem = `Olá, Marilda! ${objetivo}. ${detalhes}`.trim();

  return (
    <Faixa id="contato" $fundo={colors.araucaria} $cor={colors.pedra}>
      <Colunas>
        <Pilha>
          <Titulo>Conte o que você procura</Titulo>
          <Texto $cor={colors.nevoa}>Sua mensagem abre pronta no WhatsApp. Você revisa e envia quando quiser.</Texto>
          <Texto $cor={colors.nevoa}>Prefere e-mail? Escreva para <a href={`mailto:${site.email}`}>{site.email}</a>.</Texto>
          <Texto $cor={colors.nevoa}>Visitas de segunda a sexta à tarde e sábado de manhã.</Texto>
        </Pilha>
        <Pilha $gap={18}>
          <Opcoes role="group" aria-label="Seu objetivo">
            {objetivos.map((o) => <Opcao key={o} type="button" aria-pressed={o === objetivo} onClick={() => setObjetivo(o)}>{o}</Opcao>)}
          </Opcoes>
          <Rotulo htmlFor="detalhes">
            Detalhes que ajudam
            <AreaTexto id="detalhes" rows={4} value={detalhes} onChange={(e) => setDetalhes(e.target.value)} placeholder="Ex.: 3 quartos, perto de escola, até R$ 900 mil" />
          </Rotulo>
          <div><BotaoLink href={zap(mensagem)} target="_blank" rel="noreferrer">Continuar no WhatsApp</BotaoLink></div>
        </Pilha>
      </Colunas>
    </Faixa>
  );
}

export default function HomePage() {
  const { imoveis, erro, tentarDeNovo } = useImoveis();
  const marcados = imoveis?.filter((i) => i.destaque);
  const destaques = marcados && (marcados.length ? marcados : imoveis).slice(0, 3);
  useTitulo();

  return (
    <>
      <Abertura>
        <AberturaTexto>
          <Chamada>
            {'Sua próxima casa em Curitiba'.split(' ').map((palavra, n) => (
              <Fragment key={palavra}>{n > 0 && ' '}<span><span style={{ animationDelay: `${n * 70}ms` }}>{palavra}</span></span></Fragment>
            ))}
          </Chamada>
          <Apresentacao>
            <Avatar $tamanho={84} src={retrato} alt="Retrato de Marilda Souza" />
            <p>A Marilda Souza atende você pessoalmente e acompanha cada visita, do primeiro contato à entrega das chaves.</p>
          </Apresentacao>
          <BuscaRapida imoveis={imoveis} />
        </AberturaTexto>
        <AberturaImagem>
          <img src={ilustracao} alt="Ilustração de uma casa modernista entre araucárias e um ipê-amarelo florido" />
          <Petalas />
        </AberturaImagem>
      </Abertura>

      <Faixa>
        <Pilha $gap={40}>
          <Linha>
            <Titulo>Imóveis em destaque</Titulo>
            <BotaoContorno to="/imoveis">Ver todos os imóveis</BotaoContorno>
          </Linha>
          {destaques?.length === 0
            ? <Texto>Nenhum imóvel disponível hoje. Conte o que procura e a Marilda avisa quando aparecer.</Texto>
            : <ListaImoveis imoveis={destaques} erro={erro} tentarDeNovo={tentarDeNovo} />}
        </Pilha>
      </Faixa>

      <Faixa $fundo={colors.ipe}>
        <Colunas $direita={2}>
          <Pilha>
            <Titulo>Em Curitiba e região</Titulo>
            <Texto>A Marilda atende em Curitiba e na região metropolitana, seja qual for o bairro ou a cidade.</Texto>
          </Pilha>
          <div>
            <Caminho to="/imoveis?negocio=venda"><strong>Comprar</strong><span>Veja os imóveis à venda.</span></Caminho>
            <Caminho to="/imoveis?negocio=aluguel"><strong>Alugar</strong><span>Veja os imóveis para alugar.</span></Caminho>
            <Caminho to="/imoveis?tipo=terreno"><strong>Terrenos</strong><span>Veja os terrenos disponíveis.</span></Caminho>
            <Caminho as="a" href={zap('Olá, Marilda! Quero anunciar meu imóvel, que fica em: ')} target="_blank" rel="noreferrer">
              <strong>Anunciar</strong><span>Conte onde fica o seu imóvel, para vender ou alugar.</span>
            </Caminho>
            <Caminho as="a" href={zap('Olá, Marilda! Procuro um imóvel nesta região: ')} target="_blank" rel="noreferrer">
              <strong>Pedir uma busca</strong><span>Diga a cidade ou o bairro, e a Marilda procura para você.</span>
            </Caminho>
          </div>
        </Colunas>
      </Faixa>

      <Faixa id="como-funciona">
        <Pilha $gap={44}>
          <Titulo>Da primeira conversa à entrega das chaves</Titulo>
          <Etapas ref={revelar}>
            {etapas.map((e) => <Etapa key={e.titulo}><h3>{e.titulo}</h3><p>{e.texto}</p></Etapa>)}
          </Etapas>
          <Servicos>
            <Titulo $menor>Serviços</Titulo>
            <ul>{servicos.map((s) => <li key={s}>{s}</li>)}</ul>
          </Servicos>
        </Pilha>
      </Faixa>

      <Sobre id="sobre">
        <SobreFoto><img src={fotoSobre} alt="Marilda Souza sorrindo, de vestido preto, em uma sala clara" /></SobreFoto>
        <SobreTexto ref={revelar}>
          <Titulo>Marilda Souza, consultora imobiliária</Titulo>
          <Texto>Comprar um imóvel é uma das maiores decisões de uma família. Por isso, a Marilda trabalha perto de cada cliente, fala com clareza sobre o que encontra e respeita o seu tempo.</Texto>
          <Texto>No mercado imobiliário desde 2023, ela já atuou com locação e com vendas. O que mais a realiza é ver como cada imóvel se conecta com a história de quem está chegando.</Texto>
          <Texto>O atendimento é direto com ela, em Curitiba e região metropolitana, para quem quer morar, alugar, investir ou vender.</Texto>
          <Texto><strong>CRECI/PR {site.creci}</strong>{'\n'}Formação em Transações Imobiliárias (TTI)</Texto>
        </SobreTexto>
      </Sobre>

      <Depoimentos />

      <Contato />
    </>
  );
}
