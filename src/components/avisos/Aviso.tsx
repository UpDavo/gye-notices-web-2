import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../../hooks/useIsMobile';
import { PieceView } from '../PieceView';
import { avisoDe, type Aviso as AvisoContratado, type Espacio } from '../../data/avisos';

/* Los avisos de El Guayasense.

   La pieza se muestra entera y manda su medida, que se reserva desde el primer
   frame para que la plana no se recomponga al cargarla. Si el espacio no tiene
   pieza en pauta, o la suya no carga, no se pinta nada.

   Va sin rótulo visible: la pieza ya trae la marca del anunciante, y se anuncia
   como publicidad solo a los lectores de pantalla. NO lleva la grisalla de las
   fotos de las notas: ese es tratamiento editorial y un aviso va como lo
   entregó quien lo paga. */

type Props = {
  espacio: Espacio;
  className?: string;
};

function EnlaceAviso({ aviso, children }: { aviso: AvisoContratado; children: React.ReactNode }) {
  if (!aviso.enlace) return <div>{children}</div>;
  if (aviso.enlace.startsWith('/')) {
    return <Link to={aviso.enlace} className="block no-underline">{children}</Link>;
  }
  return (
    <a
      href={aviso.enlace}
      className="block no-underline"
      rel={aviso.nueva_pestana ? 'sponsored noopener noreferrer' : 'sponsored'}
      {...(aviso.nueva_pestana ? { target: '_blank' } : {})}
    >
      {children}
    </a>
  );
}

/* La pieza de un espacio en esta pantalla, o `null` si ahí no va ninguna. */
function usePieza(espacio: Espacio) {
  const movil = useIsMobile();
  const aviso = avisoDe(espacio);
  if (!aviso) return null;
  const pieza = movil && aviso.pieza_movil !== undefined ? aviso.pieza_movil : aviso.pieza;
  return pieza && { aviso, pieza };
}

export function Aviso({ espacio, className = '' }: Props) {
  const [fallo, setFallo] = useState(false);
  const actual = usePieza(espacio);
  if (!actual || fallo) return null;
  const { aviso, pieza } = actual;

  return (
    <figure
      aria-label={`Publicidad: ${aviso.anunciante}`}
      className={`m-0 mx-auto w-full ${className}`}
      style={{ maxWidth: pieza.display }}
    >
      <EnlaceAviso aviso={aviso}>
        <PieceView piece={pieza} onError={() => setFallo(true)} />
      </EnlaceAviso>
    </figure>
  );
}

/* Banda a todo el ancho de la plana, separada con la raya doble. Es como
   entra un faldón entre dos bloques de la portada. */
export function BandaAviso({ espacio, className = '' }: Props) {
  if (!usePieza(espacio)) return null;

  return (
    <section aria-label="Publicidad" className={`px-4 md:px-8 lg:px-12 py-4 ${className}`}>
      <div className="max-w-[1200px] mx-auto">
        <div className="rule-double mb-6" aria-hidden="true" />
        <Aviso espacio={espacio} />
      </div>
    </section>
  );
}
