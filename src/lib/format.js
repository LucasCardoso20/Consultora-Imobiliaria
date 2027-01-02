import { horarios, site } from '../content/site';
import { faixa } from './opcoes';

export const reais = (n) => `R$ ${Math.round(n || 0).toLocaleString('pt-BR')}`;
export const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
export const ehAluguel = (i) => i.tipoNegocio === 'aluguel';
export const ehTerreno = (i) => i.tipo === 'terreno';
export const negocioTexto = (i) => {
  if (ehTerreno(i)) return ehAluguel(i) ? 'Terreno para alugar' : 'Terreno à venda';
  return ehAluguel(i) ? 'Para alugar' : 'À venda';
};
// Fora de Curitiba, mostra também a cidade.
export const localTexto = (i) =>
  [i.bairro, i.cidade !== 'Curitiba' && i.cidade].filter(Boolean).join(', ');
export const precoTexto = (i) => {
  const [menor, maior] = faixa(i, 'preco') || [0, 0];
  if (!maior) return 'Preço sob consulta';
  return `${menor === maior ? '' : 'A partir de '}${reais(menor || maior)}${ehAluguel(i) ? ' por mês' : ''}`;
};

const numero = (n) => n.toLocaleString('pt-BR');
const quartosTexto = ([menor, maior]) => {
  if (!maior) return 'studio';
  if (menor === maior) return plural(maior, 'quarto', 'quartos');
  return `${menor || 'studio'} a ${plural(maior, 'quarto', 'quartos')}`;
};
const vagasTexto = ([menor, maior]) => {
  if (!maior) return '';
  if (menor === maior) return plural(maior, 'vaga', 'vagas');
  return `${menor ? `${menor} a` : 'até'} ${plural(maior, 'vaga', 'vagas')}`;
};
// Serve para o imóvel inteiro, com as faixas, e para uma opção só.
export const resumo = (i) => {
  const area = faixa(i, 'area');
  const quartos = faixa(i, 'quartos');
  const vagas = faixa(i, 'vagas');
  return [
    area?.[1] && `${area[0] === area[1] ? '' : `${numero(area[0])} a `}${numero(area[1])} m²`,
    quartos && quartosTexto(quartos),
    vagas && vagasTexto(vagas),
  ].filter(Boolean).join(', ');
};
export const zap = (texto) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;

// Parcela fixa (tabela Price), sem seguros nem taxas.
export const parcelaMensal = (valor, jurosAno, anos) => {
  const i = Math.pow(1 + jurosAno / 100, 1 / 12) - 1;
  return (valor * i) / (1 - Math.pow(1 + i, -anos * 12));
};

const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

export const proximasVisitas = (quantas, inicio = new Date()) => {
  const dia = new Date(inicio);
  const lista = [];
  while (lista.length < quantas) {
    dia.setDate(dia.getDate() + 1);
    const data = `${String(dia.getDate()).padStart(2, '0')}/${String(dia.getMonth() + 1).padStart(2, '0')}`;
    const periodo = horarios[dia.getDay()];
    if (periodo && data !== '01/01' && data !== '25/12') lista.push({ dia: `${SEMANA[dia.getDay()]}, ${data}`, periodo });
  }
  return lista;
};
