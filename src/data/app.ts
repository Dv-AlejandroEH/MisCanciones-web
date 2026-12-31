// Datos espejo del proyecto Flutter (../MisCanciones).
// Los binarios viven en el release público de este repo web (espejo del release
// del repo privado de la app), para que cualquier visitante pueda descargarlos.
// Cuando cambies algo aquí, mantenlo alineado con:
//   - pubspec.yaml  -> name, version, description
//   - lib/core/constants/app_colors.dart -> colores (en global.css)
import { downloads } from './downloads';

export { downloads } from './downloads';

export const app = {
  name: 'Mis Canciones',
  version: downloads.version,
  description:
    'Reproductor de música gratis con búsqueda, letras sincronizadas, Jams en vivo, Mixer, amigos y control entre dispositivos.',
  tagline: 'Tu música, gratis y a tu manera',
  valueProposition:
    'Escucha tu música con letras sincronizadas, Jams en vivo, Mixer, amigos y control entre dispositivos. Gratis en Android, Android TV, Android Auto, Windows, Linux y Web.',
  webUrl: 'https://dv-alejandroeh.github.io/MisCanciones/',
  apkUrl: downloads.files.android,
  platforms: ['Android', 'Android TV', 'Android Auto', 'Windows', 'Linux', 'Web'],
  // Cifras verificables en la app, no métricas inventadas de usuarios.
  stats: {
    themes: 8,
    languages: 12,
    animatedCovers: 671,
    platforms: 6,
  },
  proof: 'Gratis para empezar · Premium opcional 0,99 €/mes',
  // Enlaces de comunidad. Déjalos vacíos para mostrar «Próximamente».
  community: {
    discord: 'https://discord.gg/SHzgrYnshb',
    telegram: '',
    roadmap: '',
    support: '',
  },
} as const;
