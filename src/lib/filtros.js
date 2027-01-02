import { ehAluguel, ehTerreno, reais } from './format';
import { faixa, opcoesDe } from './opcoes';

export const negocios = [['todos', 'Comprar ou alugar'], ['venda', 'Comprar'], ['aluguel', 'Alugar']];
export const tipos = [['todos', 'Todos'], ['imovel', 'Casas e apartamentos'], ['terreno', 'Terrenos']];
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

const menor = (i, campo, vazio) => faixa(i, campo)?.[0] || vazio;
const ORDENAR = {
  menor: (a, b) => menor(a, 'preco', Infinity) - menor(b, 'preco', Infinity),
  maior: (a, b) => menor(b, 'preco', 0) - menor(a, 'preco', 0),
  area: (a, b) => (faixa(b, 'area')?.[1] || 0) - (faixa(a, 'area')?.[1] || 0),
};

// Quartos e preço precisam caber na mesma opção do imóvel.
const temOpcao = (i, f) =>
  opcoesDe(i).some((o) => (o.quartos || 0) >= Number(f.quartos || 0) && (!Number(f.max) || (o.preco || 0) <= Number(f.max)));

export const filtrar = (imoveis, f) => {
  const lista = imoveis.filter(
    (i) =>
      (f.negocio === 'todos' || (f.negocio === 'aluguel') === ehAluguel(i)) &&
      (!f.tipo || f.tipo === 'todos' || (f.tipo === 'terreno') === ehTerreno(i)) &&
      (f.bairro === 'todos' || i.bairro === f.bairro) &&
      temOpcao(i, f),
  );
  return ORDENAR[f.ordem] ? lista.sort(ORDENAR[f.ordem]) : lista;
};
