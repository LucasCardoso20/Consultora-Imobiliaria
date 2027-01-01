import { Link } from 'react-router-dom';
import { site } from '../../content/site';
import { zap } from '../../lib/format';
import { Rodape, Pave, Conteudo, Nome, Links } from './Footer.styles';

export default function Footer() {
  return (
    <Rodape>
      <Pave />
      <Conteudo>
        <div>
          <Nome>{site.nome}</Nome>
          <p>Consultora imobiliária em {site.regiao}</p>
          <p>CRECI/PR {site.creci}</p>
        </div>
        <Links>
          <Link to="/imoveis">Imóveis</Link>
          <a href={zap('Olá, Marilda! Vim pelo site.')} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noreferrer">Instagram</a>
          <a href={`mailto:${site.email}`}>E-mail</a>
        </Links>
      </Conteudo>
    </Rodape>
  );
}
