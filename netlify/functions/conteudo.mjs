import { ler, ordenar } from '../lib/dados.mjs';

// Leitura pública: só o que está publicado.
export default async () => {
  const [imoveis, depoimentos] = await Promise.all([ler('imoveis'), ler('depoimentos')]);
  return Response.json(
    {
      imoveis: ordenar.imoveis(imoveis.filter((i) => i.publicado)),
      depoimentos: ordenar.depoimentos(depoimentos.filter((d) => d.autorizado)),
    },
    { headers: { 'Cache-Control': 'public, max-age=0, must-revalidate' } },
  );
};

export const config = { path: '/api/conteudo', method: 'GET' };
