// Um imóvel pode ter várias opções, cada uma com área, quartos, banheiros, vagas e preço.
// Sem opções, o próprio imóvel vale como a única.
export const opcoesDe = (i) => (i.opcoes?.length ? i.opcoes : [i]);

export const faixa = (i, campo) => {
  const valores = opcoesDe(i).map((o) => o[campo]).filter((v) => v != null);
  return valores.length ? [Math.min(...valores), Math.max(...valores)] : null;
};

export const varia = (i, campo) => {
  const f = faixa(i, campo);
  return Boolean(f) && f[0] !== f[1];
};

// A opção mais próxima com mais (1) ou menos (-1) quartos ou área.
export const vizinha = (opcoes, atual, campo, sentido) => {
  const outro = campo === 'area' ? 'quartos' : 'area';
  const distancia = (o, c) => Math.abs((o[c] ?? 0) - (atual[c] ?? 0));
  return opcoes
    .filter((o) => o[campo] != null && atual[campo] != null && (o[campo] - atual[campo]) * sentido > 0)
    .sort((a, b) => distancia(a, campo) - distancia(b, campo) || distancia(a, outro) - distancia(b, outro))[0];
};
