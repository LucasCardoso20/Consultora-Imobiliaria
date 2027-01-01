import { colors } from '../theme';

const ESTRELA = 'M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z';

export default function Estrelas({ nota }) {
  return (
    <svg role="img" aria-label={`Nota ${nota} de 5`} width="130" height="26" viewBox="0 0 120 24">
      {[0, 1, 2, 3, 4].map((n) => (
        <path key={n} d={ESTRELA} transform={`translate(${n * 24} 0)`} fill={n < nota ? colors.ipe : 'none'} stroke={colors.basalto} strokeWidth="1.2" strokeLinejoin="round" />
      ))}
    </svg>
  );
}
