import { useEffect, useRef, useState } from 'react';
import { reais } from '../lib/format';

const parado = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DURACAO = 450;

// O preço percorre o caminho até o novo valor. Leitores de tela recebem só o valor final.
export default function ValorAnimado({ valor, texto }) {
  const [exibido, setExibido] = useState(valor);
  const de = useRef(valor);

  useEffect(() => {
    const inicio = de.current;
    if (!inicio || !valor || inicio === valor || parado()) {
      de.current = valor;
      return undefined;
    }
    let quadro;
    let comeco;
    const passo = (agora) => {
      comeco ??= agora;
      const t = Math.min(1, (agora - comeco) / DURACAO);
      const atual = t === 1 ? valor : Math.round(inicio + (valor - inicio) * (1 - (1 - t) ** 3));
      de.current = atual;
      setExibido(atual);
      if (t < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [valor]);

  const correndo = exibido && valor && exibido !== valor && !parado();
  return (
    <>
      <span aria-hidden="true">{correndo ? texto.replace(reais(valor), reais(exibido)) : texto}</span>
      <span className="so-leitor" aria-live="polite">{texto}</span>
    </>
  );
}
