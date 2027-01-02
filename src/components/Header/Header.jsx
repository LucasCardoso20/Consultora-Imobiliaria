import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Marca from '../Marca';
import { site } from '../../content/site';
import { Barra, Inicio, Nav, NavItem } from './Header.styles';

// O menu sai de cena quando a pessoa desce a página e volta assim que ela sobe.
function useRolagem() {
  const [estado, setEstado] = useState({ solto: false, oculto: false });
  useEffect(() => {
    let ultimo = window.scrollY;
    const aoRolar = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - ultimo) < 6 && y > 4) return;
      const novo = { solto: y > 4, oculto: y > ultimo && y > 160 };
      ultimo = y;
      setEstado((e) => (e.solto === novo.solto && e.oculto === novo.oculto ? e : novo));
    };
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);
  return estado;
}

export default function Header() {
  const { solto, oculto } = useRolagem();
  const { pathname } = useLocation();
  return (
    <Barra data-solto={solto} data-oculto={oculto}>
      <Inicio to="/" aria-label={`${site.nome}, início`}>
        <Marca />
        <span>{site.nome}</span>
      </Inicio>
      <Nav aria-label="Principal">
        <NavItem to="/imoveis" aria-current={pathname === '/imoveis' ? 'page' : undefined}>Imóveis</NavItem>
        <NavItem to="/#como-funciona">Como funciona</NavItem>
        <NavItem to="/#sobre">Sobre</NavItem>
        <NavItem to="/#contato" $forte>Contato</NavItem>
      </Nav>
    </Barra>
  );
}
