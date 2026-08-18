# CV Pro — Resumen y guía de contexto

> Documento de handoff: resume todo lo que se construyó en la rama `feature/cv-pro-3d`
> del portafolio de Andres Aya. Sirve como contexto para continuar el trabajo en otra sesión/guía.

## El proyecto

Portafolio/CV personal de **Andres Aya** (Software Engineer, Colombia).
Next.js (pages router) + React 18 + TypeScript + SCSS, bilingüe (ES/EN),
tema claro/oscuro, export estático (`output: 'export'`).

- **URL:** https://afaya.com.co
- **GitHub:** https://github.com/andresayac/afaya
- **Rama del trabajo:** `feature/cv-pro-3d` (commit `d5aad70`)
- **Comando dev:** `pnpm dev` · **Build:** `pnpm build`

## Identidad visual

La foto `public/afaya.jpg` (retrato con iluminación neón azul/rosa) define la paleta:

| Rol | Color |
| --- | --- |
| Azul neón | `#00a3ff` |
| Rosa/magenta neón | `#ff2e88` |
| Púrpura | `#7928ca` |
| Cian | `#00dfd8` |

Variables de tema en `styles/globals.scss` (`--background`, `--text`, `--background-rgb`, etc.)
y aplicadas por `contexts/ThemeContext.tsx` vía `data-theme` en `<html>`.

## Lo que se construyó

### 1. Hero 3D (`components/Scene3D.tsx`)
- Escena Three.js con **react-three-fiber v8** (compatible con React 18) + drei v9.
- Blob icosaédrico con `MeshDistortMaterial` que sigue el mouse, orbes flotantes,
  anillo torus y `Stars` de fondo.
- Se carga con `next/dynamic` (`ssr: false`) porque el sitio es export estático.
- Los colores del blob cambian según el tema (púrpura en dark, azul en light).

### 2. Hero pro (`components/hero.tsx` + `hero.scss`)
- **Scramble/decode** del nombre al cargar (`hooks/useScramble.ts`), respeta `prefers-reduced-motion`.
- Badge "Disponible para proyectos" con pulso.
- Botones **magnéticos** (siguen el cursor) + CTA con gradiente animado.
- Retrato `afaya.jpg` en marco con:
  - Borde neón giratorio (`conic-gradient` animado con `@property --border-angle`).
  - Tilt 3D que sigue el mouse.
  - Chips flotantes: "+10 años de código", "Open Source", "IA & Bots".
- Subtítulo rotativo (Desarrollador / Ingeniero / Fundador) con gradientes de texto.

### 3. Proyectos (`data/projects.ts` + `components/projects.tsx`)
- **Data-driven:** 12 proyectos con descripciones bilingües, tags, stars/forks,
  acento de gradiente y flag `featured`. Para agregar/quitar proyectos solo se
  edita `data/projects.ts`.
- Proyectos: Whatsper, NotiAuto, Bot WA Baileys (★117), Edge TTS (★142), FlowKit,
  InstaPick, Dayax Music, TransmiApp, SSML Builder, Edge TTS PHP, ChatGPT WA Bot,
  Chatbot Games.
- Cards con tilt 3D + glow radial que sigue el cursor, borde gradiente en destacados,
  y botón "Ver todos en GitHub".
- **NotiAuto** usa el nuevo logo SVG como componente (`components/icons/NotiAutoLogo.tsx`,
  `currentColor` → se adapta al tema) en vez de imagen.

### 4. Extras
- `components/marquee.tsx`: cinta infinita de tecnologías (duplica la lista para loop
  seamless, se pausa al hover, máscaras de desvanecido).
- `components/stats.tsx`: contadores animados con easeOutExpo al entrar en viewport.
- `components/skills.tsx`: 4 grupos con chips interactivos y títulos en gradiente.
- `components/footer.tsx`: footer con logo "AA" y redes.
- `hooks/useReveal.ts`: IntersectionObserver para animaciones reveal on-scroll
  (clase `.reveal` + `.visible` en `globals.scss`).
- **Grain cinematográfico**: overlay fijo con `/grain.png` animado por steps,
  montado en `pages/_app.tsx` (`.grain` en `globals.scss`).

### 5. i18n
Todo el texto nuevo está en `contexts/LanguageContext.tsx` (objeto `translations`,
claves ES/EN): `hero.*`, `stats.*`, `projects.*`, `skills.*`, `footer.*`.

## Dependencias agregadas

```
three, @react-three/fiber@^8, @react-three/drei@^9, @types/three
```

⚠️ fiber v8/drei v9 porque el proyecto usa **React 18.3**. Si se sube a React 19,
migrar a fiber v9/drei v10.

## Gotchas aprendidos (importante)

1. **`@property` de CSS debe ir a top-level del SCSS**, no anidado dentro de un
   selector — Turbopack falla con "Unexpected token" si se anida.
2. **El marquee estiraba el layout** a ~5760px: `.content` es flex item y necesita
   `min-width: 0` (los flex items tienen `min-width: auto` por defecto).
3. El blob 3D no debe tapar el texto: está posicionado a la derecha (`position.x ≈ 2.4`)
   y hay un `.hero-overlay` con radial-gradient que funde la escena con el fondo.
4. El sitio es **export estático** (`output: 'export'`): nada de APIs routes ni SSR;
   three.js se carga solo en cliente con `next/dynamic`.
5. pnpm 11: los build scripts se aprueban en `pnpm-workspace.yaml` (`allowBuilds`),
   ya no en el campo `pnpm` de `package.json`.

## Estructura de archivos clave

```
components/
  Scene3D.tsx          # escena three.js del hero
  hero.tsx/.scss       # hero pro (scramble, badge, magnéticos, retrato neón)
  projects.tsx/.scss   # cards de proyectos con tilt/glow
  marquee.tsx/.scss    # cinta infinita de tecnologías
  stats.tsx/.scss      # contadores animados
  skills.tsx/.scss     # chips de habilidades
  footer.tsx/.scss     # footer
  icons/NotiAutoLogo.tsx
contexts/
  LanguageContext.tsx  # traducciones ES/EN (objeto translations)
  ThemeContext.tsx     # claro/oscuro
data/projects.ts       # ← editar aquí para agregar proyectos
hooks/
  useReveal.ts         # reveal on-scroll
  useScramble.ts       # efecto decode del nombre
pages/
  index.tsx            # ensambla todo
  _app.tsx             # estilos globales + grain overlay
styles/globals.scss    # variables de tema, reveal, grain
```

## Ideas para seguir evolucionando

- Cursor personalizado con glow/estela.
- Easter egg modo terminal (ej: comando `whoami`).
- Cards de proyecto con screenshots reales de los nuevos repos (instapick, dayax, transmi).
- Sección de testimonios o casos de estudio detallados de Whatsper/NotiAuto.
- OG image actualizada con la nueva identidad neón.
- Considerar `framer-motion` si se quieren animaciones de scroll más complejas.

## Estado

- ✅ Build de producción pasa (`pnpm build`, export estático).
- ✅ Verificado en navegador: modo claro y oscuro, hero, marquee, stats, projects, skills, footer.
- ✅ Commiteado en `feature/cv-pro-3d` (commit `d5aad70`).
- Pendiente menor: hay un `afaya.jpg` y `afaya.png` duplicados en la raíz del repo
  (la copia que se usa está en `public/afaya.jpg`) — se pueden borrar.
