import { useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { comMovimento } from '../motion';
import { colors } from '../theme';

const cair = keyframes`
  0% { opacity: 0; transform: translate(0, 0) rotate(0); }
  10% { opacity: 1; }
  35% { transform: translate(-26px, 90px) rotate(110deg); }
  65% { transform: translate(14px, 190px) rotate(210deg); }
  92% { opacity: 1; }
  100% { opacity: 0; transform: translate(-22px, 300px) rotate(330deg); }
`;

const Camada = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  i {
    position: absolute;
    width: 13px;
    height: 8px;
    border-radius: 60% 40% 60% 40%;
    background: ${colors.ipe};
    opacity: 0;
    ${comMovimento`animation: ${cair} 5s ease-in-out both;`}
  }
`;

// Posição de cada pétala na copa do ipê e a hora em que ela cai.
const PETALAS = [[72, 44, 0.9], [88, 38, 1.3], [80, 52, 1.8], [94, 47, 2.2], [68, 50, 2.7], [84, 42, 3.1], [91, 55, 3.6], [76, 40, 4.2], [87, 50, 4.8]];

// O ipê solta pétalas ao abrir a página e de novo quando alguém passa por ele.
export default function Petalas() {
  const [rajada, setRajada] = useState(0);
  const ocupado = useRef(true);

  return (
    <Camada aria-hidden="true" onPointerEnter={() => {
      if (ocupado.current) return;
      ocupado.current = true;
      setRajada((n) => n + 1);
    }}>
      {PETALAS.map(([x, y, inicio], n) => (
        <i key={`${rajada}-${n}`} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${rajada ? inicio - 0.9 : inicio}s` }}
          onAnimationEnd={n === PETALAS.length - 1 ? () => { ocupado.current = false; } : undefined} />
      ))}
    </Camada>
  );
}
