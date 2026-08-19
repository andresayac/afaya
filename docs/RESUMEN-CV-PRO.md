# Portafolio Afaya — arquitectura actual

## Dirección del producto

El portafolio presenta primero a Andres Aya: su retrato, su historia, su criterio y su forma de trabajar. Los proyectos son evidencia secundaria y viven en una ruta propia; no definen la jerarquía de la portada.

La interfaz evita efectos 3D permanentes y decoraciones que compitan con el contenido. Usa tipografía, fotografía, estructura editorial y color con contraste verificable.

## Rutas

- `/` y `/en/`: portafolio en español e inglés.
- `/projects/` y `/en/projects/`: archivo secundario de proyectos.
- `/projects/[slug]/`: casos en español.
- `/en/projects/[slug]/`: casos en inglés.

Los casos disponibles son `whatsper`, `notiauto` y `edge-tts`. Todas las rutas se exportan como HTML estático con `trailingSlash`.

## Archivos principales

```text
components/
  DigitalExperience.tsx   # portada personal, historia, perfil y contacto
  ProjectsIndexPage.tsx   # archivo bilingüe de proyectos
  CaseStudyPage.tsx       # plantilla bilingüe de casos
  ProjectMark.tsx         # logos de los tres productos principales
data/
  projects.ts             # archivo general de proyectos
  caseStudies.ts          # contenido verificable de los casos
  journey.ts              # historia profesional editada en ES/EN
contexts/
  LanguageContext.tsx     # idioma inicial de cada ruta
  ThemeContext.tsx        # tema claro/oscuro sin flash visual
styles/
  globals.scss            # tokens y reset
  digital-core.scss       # sistema visual responsive
pages/
  index.tsx               # metadata Person + portada ES
  en/index.tsx            # portada EN
  projects/[slug].tsx     # casos ES
  en/projects/[slug].tsx  # casos EN
```

## Calidad

- `pnpm lint`: ESLint 9 con configuración flat y reglas Core Web Vitals.
- `pnpm build`: exportación estática de las diez páginas públicas.
- `pnpm build:sites`: prepara `dist/client` y el worker de Sites.
- El sitio respeta navegación por teclado, movimiento reducido y rutas bilingües indexables.
- La fotografía personal es también la imagen social principal.

## Diseño

Paleta oscura: `#06080D`, `#EAF2FF`, `#49D6E9`, `#7C5CFC`, `#FF6B5E`.

Paleta clara: `#F5F2EA`, `#111827`, `#006B7E`, `#5636C9`, `#B93B32`.

La proporción recomendada es 80% neutrales, 15% cian/violeta y 5% coral. Los colores de producto quedan dentro de sus marcas o rutas, no controlan toda la interfaz.
