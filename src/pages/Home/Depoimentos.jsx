import { useState } from 'react';
import { BotaoTexto, Faixa, Pilha, Titulo } from '../../components/ui.styles';
import Estrelas from '../../components/Estrelas';
import { comTransicao } from '../../lib/transicao';
import { revelar } from '../../motion';
import { useDepoimentos } from '../../lib/useDepoimentos';
import { Depoimento, Mural } from './Depoimentos.styles';

const INICIAIS = 6;

export default function Depoimentos() {
  const depoimentos = useDepoimentos();
  const [todos, setTodos] = useState(false);
  if (!depoimentos.length) return null;

  return (
    <Faixa id="depoimentos">
      <Pilha $gap={40}>
        <Titulo>O que dizem os clientes</Titulo>
        <Mural ref={revelar}>
          {(todos ? depoimentos : depoimentos.slice(0, INICIAIS)).map((d) => (
            <Depoimento key={d._id} $unico={depoimentos.length === 1}>
              <blockquote>{d.texto}</blockquote>
              <figcaption>{d.nota && <Estrelas nota={d.nota} />}<strong>{d.nome}</strong>{d.contexto && <span>{d.contexto}</span>}</figcaption>
            </Depoimento>
          ))}
        </Mural>
        {!todos && depoimentos.length > INICIAIS && (
          <div><BotaoTexto type="button" onClick={() => comTransicao(() => setTodos(true))}>Ver todos os {depoimentos.length} depoimentos</BotaoTexto></div>
        )}
      </Pilha>
    </Faixa>
  );
}
