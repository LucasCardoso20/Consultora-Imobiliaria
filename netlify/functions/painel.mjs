import { randomUUID } from 'node:crypto';
import { getUser, verifyRequestOrigin } from '@netlify/identity';
import { alterar, apagarFotos, fotos, ler, ordenar, TAMANHOS } from '../lib/dados.mjs';
import * as validar from '../lib/validar.mjs';

// Quem pode usar o painel. PAINEL_EMAILS, no Netlify, substitui esta lista (separe por vírgula).
const PADRAO = 'marildasouzacorretora@gmail.com';
const MAX_FOTO = 4 * 1024 * 1024;
const TIPOS = { imoveis: validar.imovel, depoimentos: validar.depoimento };

const responder = (dados, status = 200) => Response.json(dados, { status, headers: { 'Cache-Control': 'private, no-store' } });
const recusar = (erro, status) => responder({ erro }, status);

const permitido = (email) =>
  (process.env.PAINEL_EMAILS || PADRAO).split(',').map((e) => e.trim().toLowerCase()).includes(String(email || '').toLowerCase());

async function receberFoto(req) {
  // As fotos chegam em base64, que passa sem alteração por qualquer servidor.
  const dados = await req.json();
  const partes = TAMANHOS.map((t) => (typeof dados[t] === 'string' ? new Uint8Array(Buffer.from(dados[t], 'base64')) : null));
  const ehJpeg = (b) => b && b.length <= MAX_FOTO && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  if (!partes.every(ehJpeg)) throw new validar.Invalido('Não foi possível ler esta foto. Use JPG ou PNG.');
  const id = randomUUID();
  await Promise.all(partes.map((b, n) => fotos().set(`${id}-${TAMANHOS[n]}`, b.buffer)));
  return responder({ id }, 201);
}

async function salvar(tipo, id, dados) {
  const limpo = TIPOS[tipo](dados);
  let salvo;
  let fotosAntigas = [];
  await alterar(tipo, (lista) => {
    const antigo = id && lista.find((i) => i._id === id);
    if (id && !antigo) throw new validar.Invalido('Este cadastro não existe mais.');
    fotosAntigas = antigo?.fotos || [];
    salvo = { ...limpo, _id: antigo?._id || randomUUID(), criadoEm: antigo?.criadoEm || new Date().toISOString() };
    if (tipo === 'imoveis') salvo.slug = antigo?.slug || validar.criarSlug(limpo.titulo, lista.map((i) => i.slug));
    return antigo ? lista.map((i) => (i._id === id ? salvo : i)) : [...lista, salvo];
  });
  if (tipo === 'imoveis') await apagarFotos(fotosAntigas.filter((f) => !salvo.fotos.includes(f)));
  return responder(salvo);
}

async function excluir(tipo, id) {
  let excluido;
  await alterar(tipo, (lista) => {
    excluido = lista.find((i) => i._id === id);
    return lista.filter((i) => i._id !== id);
  });
  if (excluido?.fotos) await apagarFotos(excluido.fotos);
  return responder({ ok: true });
}

export default async (req) => {
  const usuario = await getUser();
  if (!usuario) return recusar('Entre para continuar.', 401);
  if (!permitido(usuario.email)) return recusar('Este e-mail não tem acesso ao painel.', 403);

  const [tipo, id] = new URL(req.url).pathname.split('/').slice(3);
  try {
    if (req.method === 'GET' && !tipo) {
      const [imoveis, depoimentos] = await Promise.all([ler('imoveis'), ler('depoimentos')]);
      return responder({ imoveis: ordenar.imoveis(imoveis), depoimentos: ordenar.depoimentos(depoimentos) });
    }
    if (req.method !== 'GET') {
      verifyRequestOrigin(req);
      if (tipo === 'fotos' && req.method === 'POST') return await receberFoto(req);
      if (Object.hasOwn(TIPOS, tipo)) {
        if (req.method === 'POST' && !id) return await salvar(tipo, null, await req.json());
        if (req.method === 'PUT' && id) return await salvar(tipo, id, await req.json());
        if (req.method === 'DELETE' && id) return await excluir(tipo, id);
      }
    }
    return recusar('Não encontrado.', 404);
  } catch (erro) {
    if (erro instanceof validar.Invalido) return recusar(erro.message, 400);
    if (erro.status === 403) return recusar('Pedido recusado.', 403);
    console.error(erro);
    return recusar('Não foi possível salvar agora. Tente de novo.', 500);
  }
};

export const config = { path: ['/api/painel', '/api/painel/*'] };
