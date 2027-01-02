import { FaWhatsapp } from 'react-icons/fa';
import { zap } from '../../lib/format';
import { FloatingButton } from './WhatsAppButton.styles';

export default function WhatsAppButton() {
  return (
    <FloatingButton href={zap('Olá, Marilda! Vim pelo site.')} target="_blank" rel="noreferrer" aria-label="Falar com a Marilda no WhatsApp">
      <FaWhatsapp aria-hidden="true" />
      <span aria-hidden="true"><b><i>Falar com a Marilda</i></b></span>
    </FloatingButton>
  );
}
