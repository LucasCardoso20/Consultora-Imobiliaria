import { useCallback, useEffect, useState } from 'react';
import { buscarConteudo } from './conteudo';

let cache = null;

export function useImoveis() {
  const [estado, setEstado] = useState({ imoveis: cache, erro: false });
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    if (cache) return undefined;
    let ativo = true;
    buscarConteudo()
      .then((dados) => {
        cache = dados.imoveis;
        if (ativo) setEstado({ imoveis: cache, erro: false });
      })
      .catch(() => ativo && setEstado({ imoveis: null, erro: true }));
    return () => { ativo = false; };
  }, [tentativa]);

  const tentarDeNovo = useCallback(() => {
    setEstado({ imoveis: null, erro: false });
    setTentativa((n) => n + 1);
  }, []);

  return { ...estado, tentarDeNovo };
}
