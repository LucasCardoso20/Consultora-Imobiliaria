import Marca from '../Marca';
import { site } from '../../content/site';
import { Barra, Inicio, Nav, NavItem } from './Header.styles';

export default function Header() {
  return (
    <Barra>
      <Inicio to="/" aria-label={`${site.nome}, início`}>
        <Marca />
        <span>{site.nome}</span>
      </Inicio>
      <Nav aria-label="Principal">
        <NavItem to="/imoveis">Imóveis</NavItem>
        <NavItem to="/#como-funciona">Como funciona</NavItem>
        <NavItem to="/#sobre">Sobre</NavItem>
        <NavItem to="/#contato" $forte>Contato</NavItem>
      </Nav>
    </Barra>
  );
}
