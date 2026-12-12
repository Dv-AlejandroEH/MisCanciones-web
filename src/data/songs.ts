// Canciones de la demo interactiva. No hay archivos de audio: el sonido se
// sintetiza en el navegador con Web Audio a partir de estos parámetros.
//   - base: nota MIDI (57 = La3) sobre la que se construye el arpegio.
//   - pattern: semitonos respecto a `base` para cada uno de los 16 pasos.
//   - bass: semitonos añadidos a la nota grave (base - 24) en cada medio compás.
//   - shape: frecuencias y velocidades de la onda dibujada (f1, f2, s1, s2).
import { withBase } from '../utils/assets';

export interface Song {
  title: string;
  artist: string;
  art: string;
  bpm: number;
  wave: OscillatorType;
  base: number;
  filter: number;
  pattern: number[];
  bass: number[];
  shape: [number, number, number, number];
}

export const songs: Song[] = [
  {
    title: 'Midnight Drive',
    artist: 'Neon Coast',
    art: withBase('art/UK.webp'),
    bpm: 100,
    wave: 'triangle',
    base: 57,
    filter: 1900,
    pattern: [0, 3, 7, 10, 12, 10, 7, 3, 0, 3, 7, 10, 15, 12, 10, 7],
    bass: [0, 5],
    shape: [41, 17, 1.9, 1.1],
  },
  {
    title: 'Neon Waves',
    artist: 'Luz Eléctrica',
    art: withBase('art/global.webp'),
    bpm: 124,
    wave: 'sawtooth',
    base: 60,
    filter: 2400,
    pattern: [0, 4, 7, 11, 12, 11, 7, 4, 0, 4, 7, 11, 14, 12, 11, 7],
    bass: [0, 7],
    shape: [53, 13, 1.3, 2.3],
  },
  {
    title: 'Brasil Mix',
    artist: 'Ritmo Aberto',
    art: withBase('art/brasil.webp'),
    bpm: 112,
    wave: 'square',
    base: 62,
    filter: 1500,
    pattern: [0, 2, 4, 7, 9, 7, 4, 2, 0, 4, 7, 9, 12, 9, 7, 4],
    bass: [0, 5],
    shape: [29, 23, 2.4, 0.9],
  },
  {
    title: 'Sunset Loops',
    artist: 'Costa Sur',
    art: withBase('art/spain.webp'),
    bpm: 88,
    wave: 'triangle',
    base: 55,
    filter: 1600,
    pattern: [0, 4, 7, 12, 7, 4, 2, 4, 0, 4, 7, 12, 14, 12, 7, 4],
    bass: [0, -2],
    shape: [19, 31, 0.9, 1.7],
  },
];
