# Hero WebGPU neón — diseño

Rama: `feat/neon-hero-webgpu`
Fecha: 2026-08-19

## Objetivo

Reemplazar la primera pantalla del portafolio por un escenario WebGPU donde el retrato
de Andres se desintegra en partículas y se reensambla en la arquitectura de software que
él construye. La paleta pasa a cyan/magenta neón sobre azul-negro en todo el tema oscuro.

## Decisiones tomadas

| Tema | Decisión |
|---|---|
| Metáfora | Retrato → enjambre → estructura en capas |
| Scroll | Escenario pegado (`sticky`) de 380vh (320vh en móvil) |
| Paleta | Tokens `--dc-*` del tema oscuro reescritos; tema claro intacto |
| Fallback | Hero estático neón en CSS (sin WebGPU y con `prefers-reduced-motion`) |
| Retrato | Sin marco: la foto **es** la animación |
| Resto del sitio | Micro-animaciones CSS + reveal por `IntersectionObserver` |
| Dependencias | Ninguna nueva. WGSL propio, ~0 KB de librerías |

## Paleta

```
--dc-bg          #030316   fondo azul-negro
--dc-surface     #081026   superficies
--dc-cyan        #01C6F1   highlight
--dc-blue        #02A5DA   primario
--dc-deep        #08649B   azul medio
--dc-magenta     #E52166   secundario
--dc-wine        #A21C55   magenta oscuro
--dc-ember       #5B0927   sombra rojiza
```

`--dc-violet` y `--dc-coral` se mantienen como alias hacia la nueva familia para no
romper las 2179 líneas de `digital-core.scss`.

## Arquitectura

```
components/hero/
  HeroStage.tsx        escenario sticky: canvas + copia + estado final
  HeroStatic.tsx       fallback sin GPU (markup que también renderiza el SSR)
  useHeroProgress.ts   scroll → progreso 0..1 (rAF, pasivo)
  gpu/
    renderer.ts        init de dispositivo, buffers, pipelines, bucle de frame
    portrait.ts        muestreo del retrato → posiciones + colores por partícula
    structure.ts       grafo de 4 capas (Frontend/Backend/Sistemas/IA) → objetivos
    shaders.ts         WGSL: compute de simulación, render de puntos, bloom
```

Cada módulo es aislable: `portrait.ts` y `structure.ts` producen `Float32Array` puros y
se pueden probar sin GPU; `renderer.ts` solo consume esos arrays.

### Flujo de datos

1. `HeroStage` monta → comprueba `navigator.gpu` y `prefers-reduced-motion`.
2. Sin soporte → queda `HeroStatic` (ya presente en el HTML exportado). Con soporte →
   importa `renderer.ts` dinámicamente (fuera del bundle inicial).
3. `portrait.ts` descarga `/afaya-portrait.jpg`, lo dibuja en un canvas 2D de 320×320 y
   hace muestreo por importancia según luminancia: N posiciones + N colores.
4. `structure.ts` genera nodos y aristas del grafo; cada partícula recibe un objetivo
   (70 % sobre aristas, 30 % en cúmulos de nodo) y un índice de capa para su color.
5. Cada frame: un compute shader mueve las partículas con un muelle hacia el objetivo
   interpolado por el progreso, más ruido curl en la fase de caos.
6. Render de puntos (quads con caída gaussiana, blending aditivo) a textura
   `rgba16float` → umbral y desenfoque a 1/4 de resolución → composición con tonemap.

### Fases (progreso p)

| p | Estado |
|---|---|
| 0.00–0.34 | Retrato legible, respiración sutil, color de la foto |
| 0.34–0.64 | Disgregación: ruido curl, colores viran a cyan/magenta |
| 0.62–0.95 | Ensamblado: el grafo de 4 capas se arma, aparecen las etiquetas |

Con 380vh de escenario, la primera fase ocupa ~850 px de scroll en un viewport de
900 px: casi una pantalla entera antes de que la cara empiece a soltarse.

Cada partícula tiene un desfase `hash(i) * 0.18` para que la transición sea una ola y no
un corte.

## Rendimiento

- 160 000 partículas en escritorio, 60 000 en pantallas < 900 px.
- `devicePixelRatio` limitado a 1.75.
- El bucle se detiene cuando el escenario sale del viewport (`IntersectionObserver`).
- Sin GPU trabajando en el resto de la página: el canvas solo vive en el hero.

## Accesibilidad

- Toda la copia del hero permanece en el DOM y legible por lectores de pantalla; el
  canvas es `aria-hidden`.
- `prefers-reduced-motion` fuerza el fallback estático.
- El escenario sticky no secuestra el scroll: es altura real de documento, la barra de
  scroll y el teclado se comportan como siempre.

## Pruebas

- `pnpm lint` y `pnpm build` (export estático) deben pasar.
- Verificación manual en Chrome (WebGPU) y con `navigator.gpu` desactivado (fallback).
