import { useEffect, useState } from 'react';
import { buscarConteudo } from './conteudo';

// Sem depoimentos, ou se a consulta falhar, a seção não aparece.
export function useDepoimentos() {
  const [depoimentos, setDepoimentos] = useState([]);

  useEffect(() => {
    let ativo = true;
    buscarConteudo()
      .then((dados) => ativo && setDepoimentos(dados.depoimentos))
      .catch(() => {});
    return () => { ativo = false; };
  }, []);

  return depoimentos;
}
