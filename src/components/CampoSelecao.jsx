import { Rotulo, Selecao } from './ui.styles';

export default function CampoSelecao({ id, rotulo, valor, aoMudar, opcoes }) {
  return (
    <Rotulo htmlFor={id}>
      {rotulo}
      <Selecao id={id} value={valor} onChange={(e) => aoMudar(e.target.value)}>
        {opcoes.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </Selecao>
    </Rotulo>
  );
}
