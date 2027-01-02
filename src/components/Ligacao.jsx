import { Link, useLocation, useResolvedPath } from 'react-router-dom';

// Link interno com transição entre páginas. Na mesma página, a rolagem suave já basta.
export default function Ligacao(props) {
  const destino = useResolvedPath(props.to);
  const { pathname } = useLocation();
  return <Link viewTransition={destino.pathname !== pathname} {...props} />;
}
