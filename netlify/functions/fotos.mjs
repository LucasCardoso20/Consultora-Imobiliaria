import { fotos, TAMANHOS } from '../lib/dados.mjs';
import { ID_FOTO } from '../lib/validar.mjs';

export default async (req, context) => {
  const nome = context.params.nome.replace(/\.jpg$/, '');
  const arquivo = ID_FOTO.test(nome.slice(0, -2)) && TAMANHOS.some((t) => nome.endsWith(`-${t}`))
    ? await fotos().get(nome, { type: 'arrayBuffer' })
    : null;
  if (!arquivo) return new Response('Foto não encontrada', { status: 404 });
  return new Response(arquivo, {
    headers: {
      'Content-Type': 'image/jpeg',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Netlify-CDN-Cache-Control': 'public, durable, max-age=2592000',
    },
  });
};

export const config = { path: '/fotos/:nome', method: 'GET' };
