# Portafolio Afaya — arquitectura actual

## Dirección del producto

El portafolio presenta a Andres Aya como ingeniero de software y creador de productos. La identidad se basa en una idea verificable: construir sistemas que reciben una señal, toman una decisión y entregan un resultado.

Los tres casos principales son:

- Whatsper: mensaje → orquestación → conversación.
- NotiAuto: obligación → monitoreo → alerta.
- Edge TTS: texto → cliente TTS → voz.

La interfaz evita ventanas de código decorativas y efectos 3D permanentes. Usa tipografía, diagramas HTML/CSS, logos existentes y evidencia de producto.

## Rutas

- `/` y `/en/`: portafolio en español e inglés.
- `/projects/[slug]/`: casos en español.
- `/en/projects/[slug]/`: casos en inglés.

Los casos disponibles son `whatsper`, `notiauto` y `edge-tts`. Todas las rutas se exportan como HTML estático con `trailingSlash`.

## Archivos principales

```text
components/
  DigitalExperience.tsx   # portada, sistemas, historia, evidencia y contacto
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
- `pnpm build`: exportación estática de las ocho páginas públicas.
- `pnpm build:sites`: prepara `dist/client` y el worker de Sites.
- El sitio respeta navegación por teclado, movimiento reducido y rutas bilingües indexables.
- La tarjeta social final está en `public/og.png`.

## Diseño

Paleta oscura: `#06080D`, `#EAF2FF`, `#49D6E9`, `#7C5CFC`, `#FF6B5E`.

Paleta clara: `#F5F2EA`, `#111827`, `#006B7E`, `#5636C9`, `#B93B32`.

La proporción recomendada es 80% neutrales, 15% cian/violeta y 5% coral. Los colores de producto quedan dentro de sus marcas o rutas, no controlan toda la interfaz.
