import { urlFoto } from '../lib/conteudo';
import casa from '../assets/ilustra-casa.svg';
import predio from '../assets/ilustra-predio.svg';
import terreno from '../assets/ilustra-terreno.svg';
import { ehTerreno } from '../lib/format';

// Sem foto cadastrada, mostra uma ilustração no lugar.
export default function FotoImovel({ imovel, foto, sizes, alt, ...resto }) {
  if (!foto) {
    const ehPredio = /apart|cobertura|studio|kitnet/i.test(imovel.titulo || '');
    const ilustracao = ehPredio ? predio : casa;
    return <img src={ehTerreno(imovel) ? terreno : ilustracao} alt={alt} loading="lazy" {...resto} />;
  }
  return (
    <img
      src={urlFoto(foto, 'g')}
      srcSet={`${urlFoto(foto, 'p')} 800w, ${urlFoto(foto, 'g')} 1800w`}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      {...resto}
    />
  );
}
