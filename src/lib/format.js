import { horarios, site } from '../content/site';

export const reais = (n) => `R$ ${Math.round(n || 0).toLocaleString('pt-BR')}`;
export const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
export const ehAluguel = (i) => i.tipoNegocio === 'aluguel';
export const negocioTexto = (i) => (ehAluguel(i) ? 'Para alugar' : 'À venda');
// Fora de Curitiba, mostra também a cidade.
export const localTexto = (i) =>
  [i.bairro, i.cidade !== 'Curitiba' && i.cidade].filter(Boolean).join(', ');
export const precoTexto = (i) => (i.preco ? reais(i.preco) + (ehAluguel(i) ? ' por mês' : '') : 'Preço sob consulta');
export const resumo = (i) =>
  [
    i.area && `${i.area.toLocaleString('pt-BR')} m²`,
    i.quartos && plural(i.quartos, 'quarto', 'quartos'),
    i.vagas && plural(i.vagas, 'vaga', 'vagas'),
  ].filter(Boolean).join(', ');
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
