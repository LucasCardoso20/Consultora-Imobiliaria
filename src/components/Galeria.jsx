import { useEffect, useRef, useState } from 'react';
import { urlFoto } from '../lib/conteudo';
import FotoImovel from './FotoImovel';
import { Contador, Navegar, FotoPrincipal, Miniatura, Miniaturas } from './Galeria.styles';
import { Pilha } from './ui.styles';

export default function Galeria({ imovel }) {
  const { fotos } = imovel;
  const [[atual, anterior], setPosicao] = useState([0, null]);
  const tira = useRef(null);
  const toque = useRef(null);
  const total = fotos.length;
  const ir = (n) => setPosicao(([a]) => (n === a ? [a, null] : [(n + total) % total, a]));

  useEffect(() => {
    const lista = tira.current;
    const item = lista?.children[atual];
    if (item) lista.scrollTo({ left: item.offsetLeft - (lista.clientWidth - item.clientWidth) / 2, behavior: 'smooth' });
    // A próxima foto já fica pronta para a troca não esperar.
    if (total > 1) new Image().src = urlFoto(fotos[(atual + 1) % total], 'g');
  }, [atual, fotos, total]);

  const soltar = (e) => {
    const inicio = toque.current;
    toque.current = null;
    if (!inicio || total < 2) return;
    const dx = e.changedTouches[0].clientX - inicio.x;
    const dy = e.changedTouches[0].clientY - inicio.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) ir(atual + (dx < 0 ? 1 : -1));
  };
  const teclas = (e) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!passo || total < 2) return;
    e.preventDefault();
    ir(atual + passo);
  };
  const foto = (n, extras) => <FotoImovel key={fotos[n] || 'ilustracao'} imovel={imovel} foto={fotos[n]} sizes="(max-width: 1240px) 92vw, 1240px" loading="eager" {...extras} />;

  return (
    <Pilha $gap={12} onKeyDown={teclas}>
      <FotoPrincipal
        style={total ? { backgroundImage: `url(${urlFoto(fotos[0], 'p')})` } : undefined}
        onTouchStart={(e) => { toque.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }}
        onTouchEnd={soltar}
      >
        {anterior !== null && foto(anterior, { alt: '', 'aria-hidden': true })}
        {foto(atual, { alt: total > 1 ? `${imovel.titulo}, foto ${atual + 1} de ${total}` : imovel.titulo })}
        {total > 1 && (
          <>
            <Navegar type="button" aria-label="Foto anterior" onClick={() => ir(atual - 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></Navegar>
            <Navegar $direita type="button" aria-label="Próxima foto" onClick={() => ir(atual + 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></Navegar>
            <Contador aria-hidden="true">{atual + 1} de {total}</Contador>
          </>
        )}
      </FotoPrincipal>
      {total > 1 && (
        <Miniaturas ref={tira}>
          {fotos.map((f, n) => (
            <Miniatura key={f} type="button" aria-pressed={n === atual} aria-label={`Ver foto ${n + 1}`} onClick={() => ir(n)}>
              <FotoImovel imovel={imovel} foto={f} sizes="150px" alt="" />
            </Miniatura>
          ))}
        </Miniaturas>
      )}
    </Pilha>
  );
}
