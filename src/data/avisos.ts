/* Publicidad de El Guayasense.

   `AVISOS` son las piezas en pauta. Poner una es añadir aquí su entrada, con el
   hueco donde va; al terminar la campaña se borra. Un hueco sin pieza no pinta
   nada: ni cartel ni espacio en blanco.

   Igual que `banners.ts`, esto vive quemado en el repo y no en la API: son
   pocas piezas y cambian por temporada. Cambiar una pauta es editar este
   archivo y desplegar. */

import {
  CAUCES, DARLE, DARLE_FRANJA, HORARIO_VIDEO, NECESITA, NECESITA_VIDEO, PRESENCIA,
  type Piece,
} from './pieces';

export type Espacio =
  | 'portada-faldon'      // bajo el cintillo, a todo el ancho de la plana
  | 'portada-modulo'      // al pie de la columna de breves
  | 'portada-vertical'    // junto a la rejilla de «Al día»
  | 'edicion-vertical'    // junto a la rejilla de la edición y de cada sección
  | 'edicion-faldon'      // en la plana de todas las notas y en las secciones
  | 'nota-columna'        // columna lateral de una nota
  | 'nota-faldon';        // al cierre de la nota

export type Aviso = {
  clave: string;
  espacio: Espacio;
  /* Quién contrata. No se ve: lo leen los lectores de pantalla. */
  anunciante: string;
  pieza: Piece;
  /* La pieza en móvil. `null` oculta el hueco entero: una franja de 728 px
     reducida a un teléfono no se lee. Sin definir, se usa la misma. */
  pieza_movil?: Piece | null;
  enlace: string;
  nueva_pestana: boolean;
  /* Vigencia, en ISO (`2026-09-01` o con hora). Opcional: deja programada una
     campaña y la apaga sola el día que vence, sin desplegar. */
  desde?: string;
  hasta?: string;
  orden: number;
};

const ANUNCIANTE = 'Prefectura del Guayas';
const ENLACE = 'https://www.instagram.com/prefecturadelguayas/';

/* Campaña de la Prefectura. Ninguna página repite mensaje, y cada hueco lleva
   uno distinto del que ocupa el mismo lugar en Guayas Hoy. Si se cambia una
   pieza aquí, hay que mirar también `ads.ts` de la otra web. */
export const AVISOS: Aviso[] = [
  {
    clave: 'prefectura-portada-faldon',
    espacio: 'portada-faldon',
    anunciante: ANUNCIANTE,
    pieza: CAUCES,
    pieza_movil: null,
    enlace: ENLACE,
    nueva_pestana: true,
    orden: 10,
  },
  {
    clave: 'prefectura-portada-modulo',
    espacio: 'portada-modulo',
    anunciante: ANUNCIANTE,
    pieza: NECESITA,
    enlace: ENLACE,
    nueva_pestana: true,
    orden: 10,
  },
  {
    clave: 'prefectura-portada-vertical',
    espacio: 'portada-vertical',
    anunciante: ANUNCIANTE,
    pieza: DARLE,
    pieza_movil: null,
    enlace: ENLACE,
    nueva_pestana: true,
    orden: 10,
  },
  {
    clave: 'prefectura-edicion-faldon',
    espacio: 'edicion-faldon',
    anunciante: ANUNCIANTE,
    pieza: CAUCES,
    pieza_movil: NECESITA,
    enlace: ENLACE,
    nueva_pestana: true,
    orden: 10,
  },
  {
    clave: 'prefectura-edicion-vertical',
    espacio: 'edicion-vertical',
    anunciante: ANUNCIANTE,
    pieza: PRESENCIA,
    pieza_movil: null,
    enlace: ENLACE,
    nueva_pestana: true,
    orden: 10,
  },
  {
    clave: 'prefectura-nota-columna',
    espacio: 'nota-columna',
    anunciante: ANUNCIANTE,
    pieza: NECESITA_VIDEO,
    enlace: ENLACE,
    nueva_pestana: true,
    orden: 10,
  },
  {
    clave: 'prefectura-nota-faldon',
    espacio: 'nota-faldon',
    anunciante: ANUNCIANTE,
    pieza: DARLE_FRANJA,
    pieza_movil: HORARIO_VIDEO,
    enlace: ENLACE,
    nueva_pestana: true,
    orden: 10,
  },
];

/* El aviso vigente de un hueco, o `null` si está libre.

   Se resuelve en cada render y no una vez al importar: una pestaña abierta
   toda la tarde no debe seguir mostrando una campaña que ya venció. */
export function avisoDe(espacio: Espacio, ahora: Date = new Date()): Aviso | null {
  const t = ahora.getTime();
  const vigentes = AVISOS.filter((a) => a.espacio === espacio)
    .filter((a) => !a.desde || Date.parse(a.desde) <= t)
    .filter((a) => !a.hasta || Date.parse(a.hasta) >= t)
    .sort((a, b) => a.orden - b.orden);
  return vigentes[0] ?? null;
}
