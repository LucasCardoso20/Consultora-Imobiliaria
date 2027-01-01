import { getStore } from '@netlify/blobs';

// O que aparece antes do primeiro cadastro feito no painel.
const INICIAL = {
  imoveis: [],
  depoimentos: [
    {
      _id: 'depoimento-julian-b',
      nome: 'Julian B.',
      texto:
        'Eu estava há muito tempo procurando um triplex com requisitos bem específicos e não conseguia encontrar. Já tinha pedido para vários corretores de imóveis, até que conheci a Marilda e ela muito rapidamente achou o imóvel que eu tanto procurava. Foi muito atenciosa e sempre muito prestativa em tudo o que precisei. A Marilda é uma corretora e uma pessoa incrível; mesmo após eu ter comprado o imóvel com ela, continuou me ajudando em outras questões relativas à casa, mesmo sem ter "obrigatoriedade" nenhuma nesse sentido. Indico para todo mundo, ela é maravilhosa!',
      contexto: 'Comprou um triplex',
      data: '2027-01-01',
      autorizado: true,
    },
  ],
};

export const TAMANHOS = ['p', 'g'];
const conteudo = () => getStore({ name: 'conteudo', consistency: 'strong' });
export const fotos = () => getStore({ name: 'fotos', consistency: 'strong' });

export async function ler(tipo) {
  return (await conteudo().get(tipo, { type: 'json' })) ?? INICIAL[tipo];
}

// Lê, altera e grava só se ninguém gravou no meio do caminho; se gravou, refaz.
export async function alterar(tipo, mudar) {
  for (let tentativa = 0; tentativa < 5; tentativa += 1) {
    const atual = await conteudo().getWithMetadata(tipo, { type: 'json' });
    const lista = mudar(atual?.data ?? INICIAL[tipo]);
    const { modified } = await conteudo().setJSON(tipo, lista, atual ? { onlyIfMatch: atual.etag } : { onlyIfNew: true });
    if (modified) return lista;
  }
  throw new Error('Gravação concorrente');
}

export const apagarFotos = (ids) =>
  Promise.allSettled(ids.flatMap((id) => TAMANHOS.map((t) => fotos().delete(`${id}-${t}`))));

const recentes = (campo) => (a, b) => String(b[campo] || '').localeCompare(String(a[campo] || ''));
export const ordenar = {
  imoveis: (lista) => [...lista].sort((a, b) => Number(b.destaque) - Number(a.destaque) || recentes('criadoEm')(a, b)),
  depoimentos: (lista) => [...lista].sort(recentes('data')),
};
