import { useEffect } from 'react';

const PADRAO = 'Marilda Souza, consultora imobiliária em Curitiba';

export function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | Marilda Souza` : PADRAO;
  }, [titulo]);
}
