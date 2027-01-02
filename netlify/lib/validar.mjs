export class Invalido extends Error {}

const exigir = (ok, mensagem) => {
  if (!ok) throw new Invalido(mensagem);
};
const texto = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const numero = (v, rotulo, max = 1e9) => {
  if (v === null || v === undefined || v === '') return null;
  exigir(typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= max, `Confira o campo ${rotulo}.`);
  return v;
};

export const ID_FOTO = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

const MEDIDAS = { area: ['Área', 1e7], quartos: ['Quartos', 99], banheiros: ['Banheiros', 99], vagas: ['Vagas', 99], preco: ['Preço', 1e9] };
const DO_TERRENO = ['area', 'preco'];

// Área, quartos, banheiros, vagas e preço. Terreno só tem área e preço.
const medidas = (d, terreno) =>
  Object.fromEntries(Object.entries(MEDIDAS).map(([campo, [rotulo, max]]) => [campo, terreno && !DO_TERRENO.includes(campo) ? null : numero(d?.[campo], rotulo, max)]));

const porTamanho = (a, b) => (a.area ?? 0) - (b.area ?? 0) || (a.quartos ?? 0) - (b.quartos ?? 0) || (a.preco ?? 0) - (b.preco ?? 0);

export function imovel(d) {
  const terreno = d.tipo === 'terreno';
  const opcoes = (Array.isArray(d.opcoes) ? d.opcoes : []).map((o) => medidas(o, terreno)).sort(porTamanho);
  exigir(opcoes.length <= 30, 'Use até 30 opções por imóvel.');
  exigir(opcoes.every((o) => o.area || o.quartos != null || o.preco), 'Preencha a área, os quartos ou o preço de cada opção.');
  const limpo = {
    tipo: terreno ? 'terreno' : 'imovel',
    titulo: texto(d.titulo, 120),
    tipoNegocio: d.tipoNegocio === 'aluguel' ? 'aluguel' : 'venda',
    bairro: texto(d.bairro, 80),
    cidade: texto(d.cidade, 80) || 'Curitiba',
    descricao: texto(d.descricao, 5000),
    atencao: texto(d.atencao, 2000),
    // Com uma opção só, ela vira o próprio imóvel. Com várias, a menor fica como resumo.
    ...(opcoes[0] ?? medidas(d, terreno)),
    opcoes: opcoes.length > 1 ? opcoes : [],
    condominio: numero(d.condominio, 'Condomínio'),
    iptu: numero(d.iptu, 'IPTU'),
    destaque: d.destaque === true,
    publicado: d.publicado === true,
    fotos: [...new Set(Array.isArray(d.fotos) ? d.fotos : [])],
  };
  exigir(limpo.titulo, 'Escreva um título.');
  exigir(limpo.bairro, 'Informe o bairro.');
  exigir(limpo.fotos.length <= 40, 'Use até 40 fotos por imóvel.');
  exigir(limpo.fotos.every((f) => typeof f === 'string' && ID_FOTO.test(f)), 'Uma das fotos não é válida. Envie de novo.');
  return limpo;
}

export function depoimento(d) {
  const limpo = {
    nome: texto(d.nome, 80),
    texto: texto(d.texto, 3000),
    contexto: texto(d.contexto, 120),
    data: texto(d.data, 10),
    nota: numero(d.nota, 'Estrelas', 5) || null,
    autorizado: d.autorizado === true,
  };
  exigir(limpo.nota === null || Number.isInteger(limpo.nota), 'Escolha de 1 a 5 estrelas.');
  exigir(limpo.nome, 'Escreva o nome do cliente.');
  exigir(limpo.texto, 'Escreva o que o cliente disse.');
  exigir(/^\d{4}-\d{2}-\d{2}$/.test(limpo.data), 'Informe a data.');
  return limpo;
}

const SEM_ACENTO = /[\u0300-\u036f]/g;
export function criarSlug(titulo, usados) {
  const base = titulo.normalize('NFD').replace(SEM_ACENTO, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'imovel';
  let slug = base;
  for (let n = 2; usados.includes(slug); n += 1) slug = `${base}-${n}`;
  return slug;
}
