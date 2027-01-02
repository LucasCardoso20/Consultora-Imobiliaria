import { useEffect, useState } from 'react';
import CampoSelecao from '../../components/CampoSelecao';
import { AreaTexto, Botao, BotaoTexto, Rotulo, Titulo, TituloPagina } from '../../components/ui.styles';
import { sugestoesBairro } from '../../content/site';
import { urlFoto } from '../../lib/conteudo';
import { escreverNumero, lerNumero } from '../../lib/numeros';
import { api, enviarFoto, SessaoEncerrada } from '../../lib/painel';
import { Aviso, Dica, Dupla, Entrada, Enviar, Estreito, Fotos, Marcar, OpcaoForm, Rodape } from './PainelPage.styles';

const MEDIDAS = ['area', 'quartos', 'banheiros', 'vagas', 'preco'];
const NUMEROS = [...MEDIDAS, 'condominio', 'iptu'];
const TIPOS = [['imovel', 'Casa ou apartamento'], ['terreno', 'Terreno']];
const escrever = (d, campos) => Object.fromEntries(campos.map((n) => [n, escreverNumero(d?.[n])]));
const ler = (d, campos) => Object.fromEntries(campos.map((n) => [n, lerNumero(d[n])]));
const comChave = (o) => ({ ...o, chave: crypto.randomUUID() });
const NOTAS = [['', 'Sem nota'], ...[5, 4, 3, 2, 1].map((n) => [String(n), `${'★'.repeat(n)}${'☆'.repeat(5 - n)} (${n})`])];
const IMOVEL = {
  tipo: 'imovel', titulo: '', tipoNegocio: 'venda', bairro: '', cidade: 'Curitiba', descricao: '', atencao: '', fotos: [], destaque: false, publicado: true,
};

function Campo({ rotulo, dica, valor, aoMudar, ...resto }) {
  return (
    <Rotulo>
      {rotulo}
      <Entrada value={valor} onChange={(e) => aoMudar(e.target.value)} {...resto} />
      {dica && <Dica>{dica}</Dica>}
    </Rotulo>
  );
}

function Caixa({ rotulo, dica, valor, aoMudar }) {
  return (
    <Marcar>
      <input type="checkbox" checked={valor} onChange={(e) => aoMudar(e.target.checked)} />
      <span>{rotulo}{dica && <Dica>{dica}</Dica>}</span>
    </Marcar>
  );
}

function Edicao({ titulo, tipo, item, dados, mudou, ocupado, nomeExcluir, aoSair, aoEncerrar, children }) {
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [confirmar, setConfirmar] = useState(null);

  useEffect(() => {
    if (!mudou) return undefined;
    const segurar = (e) => e.preventDefault();
    window.addEventListener('beforeunload', segurar);
    return () => window.removeEventListener('beforeunload', segurar);
  }, [mudou]);

  const executar = async (metodo, corpo, recado) => {
    setErro('');
    setSalvando(true);
    try {
      await api(`/${tipo}${item ? `/${item._id}` : ''}`, metodo, corpo);
      aoSair(recado);
    } catch (falha) {
      if (falha instanceof SessaoEncerrada) aoEncerrar();
      setErro(falha.message);
      setSalvando(false);
    }
  };
  const parado = salvando || ocupado;

  return (
    <Estreito as="form" onSubmit={(e) => { e.preventDefault(); executar(item ? 'PUT' : 'POST', dados(), 'Salvo.'); }}>
      <TituloPagina>{titulo}</TituloPagina>
      {children}
      {erro && <Aviso $erro role="alert">{erro}</Aviso>}
      <Rodape>
        {confirmar ? (
          <>
            <strong>{confirmar === 'sair' ? 'Sair sem salvar?' : `Excluir ${nomeExcluir}? Não dá para desfazer.`}</strong>
            <BotaoTexto type="button" disabled={parado} onClick={() => (confirmar === 'sair' ? aoSair() : executar('DELETE', undefined, 'Excluído.'))}>
              {confirmar === 'sair' ? 'Sair sem salvar' : 'Sim, excluir'}
            </BotaoTexto>
            <BotaoTexto type="button" onClick={() => setConfirmar(null)}>Continuar editando</BotaoTexto>
          </>
        ) : (
          <>
            <Botao type="submit" disabled={parado}>{salvando ? 'Salvando...' : 'Salvar'}</Botao>
            <BotaoTexto type="button" disabled={parado} onClick={() => (mudou ? setConfirmar('sair') : aoSair())}>Voltar</BotaoTexto>
            {item && <BotaoTexto type="button" disabled={parado} onClick={() => setConfirmar('excluir')}>Excluir</BotaoTexto>}
          </>
        )}
      </Rodape>
    </Estreito>
  );
}

// Guarda os valores digitados e avisa se algo mudou.
function useCampos(inicial) {
  const [v, setV] = useState(inicial);
  const [mudou, setMudou] = useState(false);
  const mudar = (campo) => (valor) => {
    setMudou(true);
    setV((a) => ({ ...a, [campo]: typeof valor === 'function' ? valor(a[campo]) : valor }));
  };
  return { v, mudar, mudou };
}

function EditorFotos({ fotos, aoMudar, andamento, setAndamento, aoEncerrar }) {
  const [erro, setErro] = useState('');

  const enviar = async (e) => {
    const arquivos = [...e.target.files];
    e.target.value = '';
    setErro('');
    const falhas = [];
    for (const [n, arquivo] of arquivos.entries()) {
      setAndamento(`Enviando foto ${n + 1} de ${arquivos.length}...`);
      try {
        const id = await enviarFoto(arquivo);
        aoMudar((lista) => [...lista, id]);
      } catch (falha) {
        falhas.push(falha.message);
        if (falha instanceof SessaoEncerrada) {
          aoEncerrar();
          break;
        }
      }
    }
    setErro([...new Set(falhas)].join(' '));
    setAndamento('');
  };
  const trocar = (de, para) => aoMudar((lista) => {
    const nova = [...lista];
    nova.splice(para, 0, ...nova.splice(de, 1));
    return nova;
  });

  return (
    <>
      <Titulo $menor>Fotos</Titulo>
      {fotos.length > 0 && (
        <Fotos>
          {fotos.map((id, n) => (
            <li key={id}>
              <img src={urlFoto(id, 'p')} alt={`Foto ${n + 1}`} />
              <div>
                {n === 0 ? <b>Capa</b> : <button type="button" onClick={() => trocar(n, 0)}>Usar de capa</button>}
                {n > 1 && <button type="button" aria-label={`Mover foto ${n + 1} para antes`} onClick={() => trocar(n, n - 1)}>Antes</button>}
                <button type="button" aria-label={`Remover foto ${n + 1}`} onClick={() => aoMudar((lista) => lista.filter((f) => f !== id))}>Remover</button>
              </div>
            </li>
          ))}
        </Fotos>
      )}
      <Enviar>
        <span role="status">{andamento || 'Escolher fotos'}</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={Boolean(andamento)} onChange={enviar} />
      </Enviar>
      <Dica>A primeira foto é a capa. Sem foto, o site mostra uma ilustração.</Dica>
      {erro && <Aviso $erro role="alert">{erro}</Aviso>}
    </>
  );
}

function CampoNumero({ valor, aoMudar, ...resto }) {
  const arrumar = () => {
    const pronto = escreverNumero(lerNumero(valor));
    if (pronto !== valor) aoMudar(pronto);
  };
  return <Campo inputMode="decimal" autoComplete="off" valor={valor} aoMudar={aoMudar} onBlur={arrumar} {...resto} />;
}

function Medidas({ v, mudar, terreno, aluguel }) {
  return (
    <>
      <Dupla $minimo={120}>
        <CampoNumero rotulo="Área (m²)" valor={v.area} aoMudar={mudar('area')} />
        {!terreno && (
          <>
            <CampoNumero rotulo="Quartos" placeholder="0 se for studio" valor={v.quartos} aoMudar={mudar('quartos')} />
            <CampoNumero rotulo="Banheiros" valor={v.banheiros} aoMudar={mudar('banheiros')} />
            <CampoNumero rotulo="Vagas" valor={v.vagas} aoMudar={mudar('vagas')} />
          </>
        )}
      </Dupla>
      <CampoNumero rotulo={aluguel ? 'Aluguel por mês (R$)' : 'Preço (R$)'} placeholder="Sob consulta" valor={v.preco} aoMudar={mudar('preco')} />
    </>
  );
}

function EditorOpcoes({ opcoes, aoMudar, terreno, aluguel }) {
  const mudar = (chave) => (campo) => (valor) => aoMudar((lista) => lista.map((o) => (o.chave === chave ? { ...o, [campo]: valor } : o)));
  // A nova opção repete a última, menos a área e o preço, que quase sempre mudam.
  const adicionar = () => aoMudar((lista) => [...lista, comChave({ ...lista.at(-1), area: '', preco: '' })]);

  return (
    <>
      {opcoes.map((o, n) => (
        <OpcaoForm key={o.chave}>
          <legend>Opção {n + 1}</legend>
          <Medidas v={o} mudar={mudar(o.chave)} terreno={terreno} aluguel={aluguel} />
          {opcoes.length > 1 && (
            <div><BotaoTexto type="button" aria-label={`Remover opção ${n + 1}`} onClick={() => aoMudar((lista) => lista.filter((x) => x !== o))}>Remover</BotaoTexto></div>
          )}
        </OpcaoForm>
      ))}
      <div><BotaoTexto type="button" disabled={opcoes.length >= 30} onClick={adicionar}>Adicionar outra opção</BotaoTexto></div>
    </>
  );
}

export function FormImovel({ item, tipo, aoSair, aoEncerrar }) {
  const { v, mudar, mudou } = useCampos(() => ({
    ...IMOVEL, tipo: tipo || 'imovel', ...item, ...escrever(item, NUMEROS),
    opcoes: (item?.opcoes || []).map((o) => comChave(escrever(o, MEDIDAS))),
  }));
  const [andamento, setAndamento] = useState('');
  const aluguel = v.tipoNegocio === 'aluguel';
  const terreno = v.tipo === 'terreno';
  const temOpcoes = v.opcoes.length > 0;
  const nome = terreno ? 'terreno' : 'imóvel';

  // Ligar leva o que já foi digitado para a primeira opção. Desligar traz a primeira de volta.
  const ligarOpcoes = (ligado) => {
    const base = Object.fromEntries(MEDIDAS.map((m) => [m, (ligado ? v : v.opcoes[0])[m]]));
    if (!ligado) MEDIDAS.forEach((m) => mudar(m)(base[m]));
    mudar('opcoes')(ligado ? [comChave(base), comChave({ ...base, area: '', preco: '' })] : []);
  };
  const dados = () => ({
    ...v, ...ler(v, NUMEROS),
    opcoes: v.opcoes.map((o) => ler(o, MEDIDAS)).filter((o) => o.area || o.quartos != null || o.preco),
  });

  return (
    <Edicao titulo={`${item ? 'Editar' : 'Novo'} ${nome}`} tipo="imoveis" item={item} mudou={mudou} ocupado={Boolean(andamento)}
      nomeExcluir={`este ${nome} e as fotos`} aoSair={aoSair} aoEncerrar={aoEncerrar} dados={dados}
    >
      <Campo rotulo="Título" dica={`Exemplo: ${terreno ? 'Terreno plano perto do centro' : 'Apartamento com varanda perto do parque'}`} maxLength={120} required valor={v.titulo} aoMudar={mudar('titulo')} />
      <Dupla>
        <CampoSelecao id="p-tipo" rotulo="Tipo" valor={v.tipo} aoMudar={mudar('tipo')} opcoes={TIPOS} />
        <CampoSelecao id="p-negocio" rotulo="Negócio" valor={v.tipoNegocio} aoMudar={mudar('tipoNegocio')} opcoes={[['venda', 'Venda'], ['aluguel', 'Aluguel']]} />
      </Dupla>
      <Dupla>
        <Campo rotulo="Bairro" list="p-bairros" maxLength={80} required valor={v.bairro} aoMudar={mudar('bairro')} />
        <Campo rotulo="Cidade" maxLength={80} required valor={v.cidade} aoMudar={mudar('cidade')} />
      </Dupla>
      <datalist id="p-bairros">{sugestoesBairro.map((b) => <option key={b} value={b} />)}</datalist>
      <Titulo $menor>Tamanho e preço</Titulo>
      <Caixa rotulo="Tem mais de uma opção" valor={temOpcoes} aoMudar={ligarOpcoes}
        dica={terreno ? 'Exemplo: lotes de 250 m² e de 360 m².' : 'Exemplo: studio de 20 m² e apartamento de 2 quartos com 30 m².'} />
      {temOpcoes
        ? <EditorOpcoes opcoes={v.opcoes} aoMudar={mudar('opcoes')} terreno={terreno} aluguel={aluguel} />
        : <Medidas v={v} mudar={mudar} terreno={terreno} aluguel={aluguel} />}
      <Dupla>
        <CampoNumero rotulo="Condomínio por mês (R$)" placeholder="Em branco se não souber" valor={v.condominio} aoMudar={mudar('condominio')} />
        <CampoNumero rotulo="IPTU por ano (R$)" placeholder="Em branco se não souber" valor={v.iptu} aoMudar={mudar('iptu')} />
      </Dupla>
      <Dica>Use 0 no condomínio só quando não houver taxa. O site vai mostrar "Não tem".</Dica>
      <Rotulo>Como é o {nome}<AreaTexto rows={6} maxLength={5000} value={v.descricao} onChange={(e) => mudar('descricao')(e.target.value)} /></Rotulo>
      <Rotulo>
        Vale saber antes da visita
        <AreaTexto rows={3} maxLength={2000} value={v.atencao} onChange={(e) => mudar('atencao')(e.target.value)} />
        <Dica>Opcional. Exemplo: {terreno ? 'o terreno tem declive nos fundos.' : 'o acesso é por escada.'}</Dica>
      </Rotulo>
      <EditorFotos fotos={v.fotos} aoMudar={mudar('fotos')} andamento={andamento} setAndamento={setAndamento} aoEncerrar={aoEncerrar} />
      <Titulo $menor>No site</Titulo>
      <Caixa rotulo="Mostrar no site" dica="Desmarque para guardar sem publicar, ou quando vender ou alugar." valor={v.publicado} aoMudar={mudar('publicado')} />
      <Caixa rotulo="Destacar na página inicial" dica="Aparecem até três destaques." valor={v.destaque} aoMudar={mudar('destaque')} />
    </Edicao>
  );
}

export function FormDepoimento({ item, aoSair, aoEncerrar }) {
  const { v, mudar, mudou } = useCampos(() => ({
    nome: '', texto: '', contexto: '', data: new Date().toLocaleDateString('en-CA'), nota: null, autorizado: false, ...item,
  }));

  return (
    <Edicao titulo={item ? 'Editar depoimento' : 'Novo depoimento'} tipo="depoimentos" item={item} mudou={mudou}
      nomeExcluir="este depoimento" aoSair={aoSair} aoEncerrar={aoEncerrar} dados={() => ({ ...v, nota: Number(v.nota) || null })}
    >
      <Campo rotulo="Nome do cliente" dica="Como deve aparecer no site. Exemplo: Ana P." maxLength={80} required valor={v.nome} aoMudar={mudar('nome')} />
      <Rotulo>
        O que o cliente disse
        <AreaTexto rows={8} maxLength={3000} required value={v.texto} onChange={(e) => mudar('texto')(e.target.value)} />
        <Dica>Use as palavras do cliente, sem aspas.</Dica>
      </Rotulo>
      <Dupla>
        <Campo rotulo="O que fez com você (opcional)" placeholder="Comprou um apartamento no Batel" maxLength={120} valor={v.contexto} aoMudar={mudar('contexto')} />
        <Campo rotulo="Data" type="date" required valor={v.data} aoMudar={mudar('data')} />
      </Dupla>
      <CampoSelecao id="p-nota" rotulo="Estrelas" valor={v.nota || ''} aoMudar={mudar('nota')} opcoes={NOTAS} />
      <Dica>Use a nota que o cliente deu. Sem nota, o depoimento aparece sem estrelas.</Dica>
      <Caixa rotulo="O cliente autorizou publicar" dica="O depoimento só aparece no site com esta opção marcada." valor={v.autorizado} aoMudar={mudar('autorizado')} />
    </Edicao>
  );
}
