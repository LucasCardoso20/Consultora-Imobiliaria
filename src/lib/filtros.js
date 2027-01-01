import { ehAluguel, reais } from './format';

export const negocios = [['todos', 'Comprar ou alugar'], ['venda', 'Comprar'], ['aluguel', 'Alugar']];
export const quartos = [['0', 'Qualquer'], ['1', '1 ou mais'], ['2', '2 ou mais'], ['3', '3 ou mais'], ['4', '4 ou mais']];
export const ordens = [['destaque', 'Destaques'], ['menor', 'Menor preço'], ['maior', 'Maior preço'], ['area', 'Maior área']];

const LIMITES = { aluguel: [2000, 4000, 6000, 8000], venda: [300000, 500000, 800000, 1200000, 2000000] };
export const precos = (negocio) => [
  ['0', 'Sem limite'],
  ...LIMITES[negocio === 'aluguel' ? 'aluguel' : 'venda'].map((v) => [String(v), `Até ${reais(v)}`]),
];

export const opcoesBairro = (imoveis) => {
  const nomes = new Set((imoveis || []).map((i) => i.bairro).filter(Boolean));
  return [['todos', 'Todos'], ...[...nomes].sort((a, b) => a.localeCompare(b, 'pt-BR')).map((n) => [n, n])];
};

const ORDENAR = {
  menor: (a, b) => (a.preco || Infinity) - (b.preco || Infinity),
  maior: (a, b) => (b.preco || 0) - (a.preco || 0),
  area: (a, b) => (b.area || 0) - (a.area || 0),
};

export const filtrar = (imoveis, f) => {
  const lista = imoveis.filter(
    (i) =>
      (f.negocio === 'todos' || (f.negocio === 'aluguel') === ehAluguel(i)) &&
      (f.bairro === 'todos' || i.bairro === f.bairro) &&
      (i.quartos || 0) >= Number(f.quartos || 0) &&
      (!Number(f.max) || (i.preco || 0) <= Number(f.max)),
  );
  return ORDENAR[f.ordem] ? lista.sort(ORDENAR[f.ordem]) : lista;
};
