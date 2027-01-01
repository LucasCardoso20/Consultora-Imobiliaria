let pedido = null;

// Uma só busca por visita, compartilhada entre imóveis e depoimentos.
export function buscarConteudo() {
  pedido ??= fetch('/api/conteudo')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Erro ${r.status}`))))
    .catch((erro) => {
      pedido = null;
      throw erro;
    });
  return pedido;
}

export const urlFoto = (id, tamanho) => `/fotos/${id}-${tamanho}.jpg`;
