import {
  acceptInvite, getUser, handleAuthCallback, login, logout, refreshSession, requestPasswordRecovery, updateUser,
} from '@netlify/identity';

export class SessaoEncerrada extends Error {}

export async function api(caminho, metodo = 'GET', corpo) {
  await refreshSession();
  let r;
  try {
    r = await fetch(`/api/painel${caminho}`, {
      method: metodo,
      headers: corpo ? { 'Content-Type': 'application/json' } : undefined,
      body: corpo && JSON.stringify(corpo),
    });
  } catch {
    throw new Error('Sem conexão. Confira a internet e tente de novo.');
  }
  const dados = await r.json().catch(() => null);
  if (r.status === 401) throw new SessaoEncerrada('Sua sessão terminou. Entre de novo para continuar.');
  if (!r.ok || !dados) throw new Error(dados?.erro || 'Não foi possível concluir agora. Tente de novo.');
  return dados;
}

// Os links de convite e de nova senha chegam por e-mail e são lidos uma vez só.
let chegada = null;
export const iniciar = () => {
  chegada ??= handleAuthCallback()
    .then(async (retorno) => {
      if (retorno?.type === 'invite') return { etapa: 'convite', token: retorno.token };
      if (retorno?.type === 'recovery') return { etapa: 'senha' };
      return { etapa: (await getUser()) ? 'dentro' : 'entrar' };
    })
    .catch(() => ({ etapa: 'entrar', aviso: 'Este link já foi usado ou venceu. Peça um novo em "Esqueci a senha".' }));
  return chegada;
};

export async function entrar(email, senha) {
  try {
    await login(email.trim(), senha);
  } catch (erro) {
    const recusado = [400, 401].includes(erro.cause?.status ?? erro.status);
    throw new Error(
      recusado ? 'E-mail ou senha incorretos.' : 'Não foi possível entrar agora. Confira a internet e tente de novo.',
      { cause: erro },
    );
  }
}

export async function criarSenha(senha, token) {
  try {
    if (!token) {
      await updateUser({ password: senha });
      return;
    }
    const usuario = await acceptInvite(token, senha);
    await login(usuario.email, senha);
  } catch (erro) {
    throw new Error('Este link já foi usado ou venceu. Abra /painel e peça um novo em "Esqueci a senha".', { cause: erro });
  }
}

export const pedirNovaSenha = (email) => requestPasswordRecovery(email.trim()).catch(() => {});
export const sair = () => logout().catch(() => {});

function reduzir(imagem, lado, qualidade) {
  const escala = Math.min(1, lado / Math.max(imagem.width, imagem.height));
  const tela = document.createElement('canvas');
  tela.width = Math.round(imagem.width * escala);
  tela.height = Math.round(imagem.height * escala);
  const ctx = tela.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, tela.width, tela.height);
  ctx.drawImage(imagem, 0, 0, tela.width, tela.height);
  return tela.toDataURL('image/jpeg', qualidade).split(',')[1];
}

// A foto é reduzida no aparelho, o que também remove a localização gravada pelo celular.
export async function enviarFoto(arquivo) {
  let imagem;
  try {
    imagem = await createImageBitmap(arquivo);
  } catch {
    throw new Error(`Não foi possível abrir "${arquivo.name}". Use JPG ou PNG.`);
  }
  const corpo = { p: reduzir(imagem, 800, 0.78), g: reduzir(imagem, 1800, 0.82) };
  imagem.close();
  return (await api('/fotos', 'POST', corpo)).id;
}
