// Aceita "500.000", "500000", "R$ 1.234,56" e "65.5". Vazio vira null.
export const lerNumero = (texto) => {
  const limpo = String(texto ?? '').replace(/[^\d.,]/g, '');
  if (!/\d/.test(limpo)) return null;
  const comPonto = limpo.includes(',')
    ? limpo.replace(/\./g, '').replace(',', '.')
    : limpo.replace(/\.(?=\d{3}(\D|$))/g, '');
  const n = Number(comPonto);
  return Number.isFinite(n) ? n : null;
};

export const escreverNumero = (n) => (n == null ? '' : n.toLocaleString('pt-BR', { maximumFractionDigits: 2 }));
