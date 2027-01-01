import { useState } from 'react';
import { Botao, BotaoTexto, Rotulo, Texto, TituloPagina } from '../../components/ui.styles';
import { criarSenha, entrar, pedirNovaSenha } from '../../lib/painel';
import { Aviso, Dica, Entrada, Estreito } from './PainelPage.styles';

const MINIMO = 10;

function Formulario({ titulo, texto, botao, aviso, aoEnviar, children }) {
  const [erro, setErro] = useState('');
  const [ocupado, setOcupado] = useState(false);

  const enviar = async (e) => {
    e.preventDefault();
    setErro('');
    setOcupado(true);
    try {
      await aoEnviar(Object.fromEntries(new FormData(e.currentTarget)));
    } catch (falha) {
      setErro(falha.message);
    }
    setOcupado(false);
  };

  return (
    <Estreito as="form" $largura={420} onSubmit={enviar}>
      <TituloPagina>{titulo}</TituloPagina>
      {texto && <Texto>{texto}</Texto>}
      {aviso && !erro && <Aviso role="status">{aviso}</Aviso>}
      {erro && <Aviso $erro role="alert">{erro}</Aviso>}
      {children}
      <Botao type="submit" disabled={ocupado}>{ocupado ? 'Um momento...' : botao}</Botao>
    </Estreito>
  );
}

const CampoEmail = () => (
  <Rotulo>E-mail<Entrada name="email" type="email" autoComplete="username" required /></Rotulo>
);

export function Entrar({ aviso, aoEntrar }) {
  const [esqueci, setEsqueci] = useState(false);
  const [enviado, setEnviado] = useState('');

  if (esqueci) {
    return (
      <>
        <Formulario key="esqueci" titulo="Nova senha" texto="Você recebe um link por e-mail para criar outra senha." botao="Enviar link"
          aoEnviar={async ({ email }) => {
            await pedirNovaSenha(email);
            setEnviado('Se este e-mail tiver acesso ao painel, o link chega em alguns minutos. Confira também o spam.');
            setEsqueci(false);
          }}
        ><CampoEmail /></Formulario>
        <Estreito $largura={420}><div><BotaoTexto type="button" onClick={() => setEsqueci(false)}>Voltar</BotaoTexto></div></Estreito>
      </>
    );
  }
  return (
    <>
      <Formulario key="entrar" titulo="Painel do site" botao="Entrar" aviso={enviado || aviso}
        aoEnviar={async ({ email, senha }) => { await entrar(email, senha); aoEntrar(); }}
      >
        <CampoEmail />
        <Rotulo>Senha<Entrada name="senha" type="password" autoComplete="current-password" required /></Rotulo>
      </Formulario>
      <Estreito $largura={420}><div><BotaoTexto type="button" onClick={() => setEsqueci(true)}>Esqueci a senha</BotaoTexto></div></Estreito>
    </>
  );
}

export function CriarSenha({ token, aoEntrar }) {
  return (
    <Formulario titulo="Crie sua senha" texto="Ela serve só para entrar neste painel." botao="Salvar e entrar"
      aoEnviar={async ({ senha }) => { await criarSenha(senha, token); aoEntrar(); }}
    >
      <Rotulo>
        Senha
        <Entrada name="senha" type="password" autoComplete="new-password" minLength={MINIMO} required />
        <Dica>Use pelo menos {MINIMO} caracteres.</Dica>
      </Rotulo>
    </Formulario>
  );
}
