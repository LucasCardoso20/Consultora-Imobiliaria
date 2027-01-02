import { useCallback, useEffect, useState } from 'react';
import FotoImovel from '../../components/FotoImovel';
import Marca from '../../components/Marca';
import { Botao, BotaoTexto, Linha, Texto } from '../../components/ui.styles';
import { negocioTexto, precoTexto, resumo } from '../../lib/format';
import { api, iniciar, sair, SessaoEncerrada } from '../../lib/painel';
import { useTitulo } from '../../lib/useTitulo';
import { CriarSenha, Entrar } from './Acesso';
import { FormDepoimento, FormImovel } from './Formularios';
import { Abas, Acoes, Aviso, Corpo, Estreito, Item, Itens, Marcado, Topo } from './PainelPage.styles';

// Cada aba tem o nome e os botões de cadastro, com o tipo que cada um abre.
const ABAS = {
  imoveis: ['Imóveis e terrenos', [['Novo imóvel', 'imovel'], ['Novo terreno', 'terreno']]],
  depoimentos: ['Depoimentos', [['Novo depoimento']]],
};

const Situacao = ({ ok, sim, nao }) => (ok ? sim : <em>{nao}</em>);

function Lista({ tipo, itens, aoAbrir }) {
  if (!itens.length) return <Texto>{tipo === 'imoveis' ? 'Nenhum imóvel cadastrado ainda. Comece em "Novo imóvel" ou "Novo terreno".' : 'Nenhum depoimento ainda. Comece em "Novo depoimento".'}</Texto>;
  return (
    <Itens>
      {itens.map((i) => (
        <Item key={i._id}>
          <button type="button" onClick={() => aoAbrir(i)}>
            {tipo === 'imoveis' ? (
              <>
                <FotoImovel imovel={i} foto={i.fotos[0]} sizes="96px" alt="" />
                <span>
                  <strong>{i.titulo}</strong>
                  <small>{i.bairro}. {negocioTexto(i)}. {precoTexto(i)}</small>
                  <small>{resumo(i)}</small>
                  <small><Situacao ok={i.publicado} sim={i.destaque ? 'No site, em destaque' : 'No site'} nao="Fora do site" /></small>
                </span>
              </>
            ) : (
              <span>
                <strong>{i.nome}</strong>
                <small>{i.texto.length > 110 ? `${i.texto.slice(0, 110).trim()}...` : i.texto}</small>
                <small><Situacao ok={i.autorizado} sim="No site" nao="Fora do site, falta a autorização" />{i.nota ? `, nota ${i.nota} de 5` : ', sem nota'}</small>
              </span>
            )}
          </button>
        </Item>
      ))}
    </Itens>
  );
}

function Conteudo({ aoEncerrar }) {
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState('');
  const [recado, setRecado] = useState('');
  const [aba, setAba] = useState('imoveis');
  const [editando, setEditando] = useState(null);

  const carregar = useCallback(
    () => api('').then((d) => { setDados(d); setErro(''); }).catch((falha) => {
      if (falha instanceof SessaoEncerrada) aoEncerrar();
      else setErro(falha.message);
    }),
    [aoEncerrar],
  );
  useEffect(() => { carregar(); }, [carregar]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [editando]);

  const abrir = (item, tipo) => { setRecado(''); setEditando({ item, tipo }); };
  const fechar = (mensagem) => {
    setEditando(null);
    if (!mensagem) return;
    setRecado(mensagem);
    carregar();
  };

  if (erro) return <Estreito><Aviso $erro role="alert">{erro}</Aviso><div><Botao type="button" onClick={carregar}>Tentar de novo</Botao></div></Estreito>;
  if (!dados) return <Estreito><Texto role="status">Carregando...</Texto></Estreito>;
  if (editando) {
    const Formulario = aba === 'imoveis' ? FormImovel : FormDepoimento;
    return <Formulario item={editando.item} tipo={editando.tipo} aoSair={fechar} aoEncerrar={aoEncerrar} />;
  }
  return (
    <Estreito>
      <Abas aria-label="O que editar">
        {Object.entries(ABAS).map(([k, [nome]]) => (
          <button key={k} type="button" aria-pressed={k === aba} onClick={() => { setAba(k); setRecado(''); }}>{nome}</button>
        ))}
      </Abas>
      {recado && <Aviso role="status">{recado} O site já está atualizado.</Aviso>}
      <Acoes>{ABAS[aba][1].map(([nome, tipo]) => <Botao key={nome} type="button" onClick={() => abrir(null, tipo)}>{nome}</Botao>)}</Acoes>
      <Lista tipo={aba} itens={dados[aba]} aoAbrir={abrir} />
    </Estreito>
  );
}

export default function PainelPage() {
  const [acesso, setAcesso] = useState(null);
  // Se a sessão vencer no meio de um cadastro, o que foi digitado continua aberto por baixo do login.
  const [aberto, setAberto] = useState(false);
  useTitulo('Painel');

  useEffect(() => {
    iniciar().then((a) => { setAcesso(a); setAberto(a.etapa === 'dentro'); });
  }, []);
  const entrou = () => { setAcesso({ etapa: 'dentro' }); setAberto(true); };
  const encerrou = useCallback(() => setAcesso({ etapa: 'entrar', aviso: 'Sua sessão terminou. Entre de novo para continuar.' }), []);
  const dentro = acesso?.etapa === 'dentro';

  return (
    <>
      <Topo>
        <Marcado><Marca />Marilda Souza</Marcado>
        <Linha $alinhar="center">
          <a href="/" target="_blank" rel="noreferrer">Ver o site</a>
          {dentro && <BotaoTexto type="button" onClick={async () => { await sair(); setAberto(false); setAcesso({ etapa: 'entrar' }); }}>Sair</BotaoTexto>}
        </Linha>
      </Topo>
      <Corpo>
        {acesso?.etapa === 'entrar' && <Entrar aviso={acesso.aviso} aoEntrar={entrou} />}
        {(acesso?.etapa === 'convite' || acesso?.etapa === 'senha') && <CriarSenha token={acesso.token} aoEntrar={entrou} />}
        {aberto && <div hidden={!dentro}><Conteudo aoEncerrar={encerrou} /></div>}
      </Corpo>
    </>
  );
}
