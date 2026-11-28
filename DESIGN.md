---
name: Oscar Menjivar — Taller Editorial & Añil
description: Personal Digital Workshop & Engineering Notebook — Editorial Mineral Neo-Brutalism
colors:
  bg-canvas: "#F5F2EB"
  bg-card: "#FCFBF7"
  bg-subtle: "#EAE5DC"
  ink: "#1C1917"
  ink-muted: "#524D47"
  pastel-sage: "#C4D9CC"
  pastel-butter: "#E8CE8C"
  pastel-lavender: "#C9CCE3"
  pastel-peach: "#E3BCA8"
  pastel-sky: "#C2D6E3"
  accent-indigo: "#333C73"
  accent-pine: "#2B5E4B"
  accent-clay: "#9E4B32"
  term-bg: "#1A1917"
  term-surface: "#262421"
  term-border: "#3F3B36"
  term-text: "#F5F2EB"
  term-muted: "#B6AFA5"
  term-sage: "#9DD1B5"
  term-butter: "#EBC872"
  term-lavender: "#B8BFE8"
  term-peach: "#E8A98E"
---

# Design System & Two-Pass Plan (`frontend-design`)

## Pass 1: Initial Design Plan

### 1. Color Palette (Core Tokens)
- **`#FAF3E6` (Crema Vainilla / Warm Cream)**: Lienzo principal único. Cálido y descansado para la vista, evitando el blanco clínico y conservando una estética pastel/crema uniforme sin modo oscuro.
- **`#2E2723` / `#3D332D` (Tinta Espresso / Warm Cocoa)**: Texto principal (`#2E2723`), bordes estructurales (`2px solid #3D332D`) y sombras duras desplazadas (`#4A3E37`), suavizando el contraste frente al negro puro para armonizar con los tonos crema.
- **`#DDF0E2` (Salvia Pastel / Soft Sage)**: Superficie para herramientas de consola y el módulo destacado de `TrackCLI`.
- **`#FCE9BE` (Mantequilla Cálida / Warm Buttercream)**: Superficie para notas personales de autor ("Por qué lo construí") y etiquetas de contexto.
- **`#EAE4FA` (Lavanda Papel / Soft Milk Lavender)**: Superficie para certificaciones académicas y proyectos web.
- **`#FADFD6` (Melocotón Empolvado / Creamy Peach)**: Superficie para videojuegos, experimentos y bloque de contacto directo.
- **`#DFEEF9` (Cielo Polvo / Soft Powder Blue)**: Superficie para experimentos web y motores estáticos.

### 2. Typography
- **Display & Encabezados (`Space Grotesk`)**: Geométrica con carácter técnico e industrial que sostiene grosores firmes (`600`–`700`) y escalas marcadas sin perder calidez.
- **Cuerpo de lectura (`Plus Jakarta Sans`)**: Sans humanista-geométrica de gran legibilidad para descripciones y notas personales, limitada a menos de 72 caracteres por línea.
- **Voz Técnica y Consola (`JetBrains Mono`)**: Monoespaciada para el simulador interactivo de `TrackCLI`, años, etiquetas de tecnologías y enlaces de validación.

### 3. Layout Concept & Wireframe
Retícula asimétrica de mesa de trabajo (`max-width: 1100px`) con todo el contenido alineado a la izquierda. Las cajas se comportan como fichas físicas con pestañas estructurales y sombras sólidas.

```text
+-----------------------------------------------------------------------+
| [Oscar @01-Menjivar]                  [San Salvador, SV] [Tema: Sol]  |
+-----------------------------------------------------------------------+
| +-----------------------------------+ +-----------------------------+ |
| | Hola, soy Oscar.                  | | [Consola TrackCLI v1.0]     | |
| | Manifiesto honesto de ingeniería  | | $ track [Buscar] [FLAC] ... | |
| | de software (5.º año en El Salv.) | | > Salida interactiva real   | |
| | [Fichas de contexto rápido]       | | > Carátula + Metadatos ID3  | |
| +-----------------------------------+ +-----------------------------+ |
+-----------------------------------------------------------------------+
| Cuaderno de proyectos (Retícula Bento Brutalista de 2 columnas)       |
| +-----------------------------------+ +-----------------------------+ |
| | Memory Pokémon Game  [Juego 2024] | | Bitbot vs GlitchLord [2023] | |
| | Descripción + Nota personal       | | Descripción + Nota personal | |
| +-----------------------------------+ +-----------------------------+ |
| +-----------------------------------+ +-----------------------------+ |
| | Notes App & Markdown   [Web 2024] | | Static Blog Engine   [2024] | |
| +-----------------------------------+ +-----------------------------+ |
+-----------------------------------------------------------------------+
| Caja de herramientas (3 pilares en bloques pastel diferenciados)      |
| [Frontend & Interfaces] | [Backend & Datos] | [Herramientas & CLI]    |
+-----------------------------------------------------------------------+
| Estudios y certificaciones (University of Helsinki — Full Stack Open) |
| [Core Certification]      [TypeScript]             [CI / CD]          |
+-----------------------------------------------------------------------+
| Canales directos: [GitHub]  [LinkedIn]  [oscar.menjivar.dev@gmail.com]|
+-----------------------------------------------------------------------+
```

### 4. Principles
- **Físico pero amable**: La estructura tiene el rigor del brutalismo (bordes de 2px, radio 0px, sombras desplazadas a 45°), pero los tonos pastel hacen que el sitio se sienta como un cuaderno de taller acogedor.
- **La historia detrás del código importa tanto como el stack**: Cada proyecto muestra en una nota diferenciada por qué nació y qué aprendió Oscar al crearlo.

---

## Pass 2: Review & Self-Critique Against the Brief (`frontend-design`)

Al auditar el Plan Inicial contra las reglas de `frontend-design`, detecté y corregí los siguientes patrones genéricos:

1. **Corrección de etiquetas en MAYÚSCULAS y eyebrows innecesarios**:
   - *Problema inicial*: En muchos diseños neo-brutalistas se colocan etiquetas pequeñas en mayúsculas (`PROYECTO DESTACADO`, `01 — SOBRE MÍ`) sobre cada título.
   - *Cambio aplicado*: Se eliminaron todas las etiquetas en mayúsculas sostenidas y los numerales decorativos (`01 / 02 / 03`), ya que los proyectos y herramientas no son una secuencia ordenada. Los encabezados de sección usan *sentence case* directo (`Proyectos y experimentos`, `Caja de herramientas`, `Estudios y certificaciones`) integrados en una barra superior estilo ficha de archivo.
2. **Corrección de titulares con palabras resaltadas artificialmente**:
   - *Problema inicial*: Resaltar una sola palabra del titular con otro color o cursiva (`Hola, soy *Oscar*`).
   - *Cambio aplicado*: El titular se presenta íntegro y directo con jerarquía tipográfica limpia, dejando que el bloque interactivo de `TrackCLI` sea el verdadero imán visual del Hero.
3. **Corrección de enlaces con flechas decorativas (`→` / `↗`)**:
   - *Problema inicial*: Añadir `→` al final de cada botón o enlace es un tic típico de plantillas generadas.
   - *Cambio aplicado*: Los botones usan verbos de acción claros en *sentence case* (`Explorar repositorio en GitHub`, `Verificar certificado oficial`, `Escribir un correo`) sin flechas añadidas como muletilla.
4. **Disciplina en el movimiento**:
   - *Problema inicial*: Hacer que todas las tarjetas salten al pasar el cursor (`hover`).
   - *Cambio aplicado*: Las tarjetas de lectura permanecen estables y firmes como papel sobre una mesa. Solo los elementos verdaderamente interactivos (botones, enlaces accionables y las pestañas del simulador `TrackCLI`) responden físicamente hundiéndose sobre su sombra dura al interactuar.
