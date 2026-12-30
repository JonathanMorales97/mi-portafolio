---
name: Jonathan Morales · Portafolio
description: Portafolio y sitio de captación de un desarrollador full stack en Quito; un taller cercano donde el papel y el Excel se ordenan en un sistema hecho a medida.
colors:
  rojo-senal: "#e63946"
  rojo-senal-profundo: "#a31f2b"
  rojo-senal-suave: "#f4a6ad"
  azul-andino: "#457b9d"
  azul-andino-hover: "#36698a"
  tinta-marina: "#1d3557"
  tinta-marina-suave: "#2a4d6e"
  lienzo-menta: "#f1faee"
  superficie: "#ffffff"
  borde: "#457b9d33"
  borde-fuerte: "#457b9d66"
  verde-exito: "#2f6b4f"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5.6vw, 5.2rem)"
    fontWeight: 800
    lineHeight: 0.93
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label-caps:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.18em"
  numeral:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0em"
rounded:
  xs: "0.375rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  phone: "2.2rem"
  pill: "999px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "3rem"
  section: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.azul-andino}"
    textColor: "{colors.superficie}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.1rem"
  button-chamfer:
    backgroundColor: "{colors.azul-andino}"
    textColor: "{colors.superficie}"
    typography: "{typography.label-caps}"
    padding: "0.6rem 1.1rem"
  button-chamfer-hover:
    backgroundColor: "{colors.azul-andino-hover}"
  card:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta-marina}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  card-link:
    textColor: "{colors.rojo-senal-profundo}"
    typography: "{typography.body}"
  text-input:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta-marina}"
    rounded: "{rounded.xs}"
    padding: "0.55rem 0.75rem"
  segmented-switch:
    backgroundColor: "{colors.azul-andino}"
    textColor: "{colors.superficie}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 1.1rem"
  nav-bar:
    backgroundColor: "{colors.lienzo-menta}"
    textColor: "{colors.tinta-marina-suave}"
    height: "4rem"
  mock-window:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta-marina}"
    rounded: "{rounded.lg}"
    padding: "1.25rem"
---

# Design System: Jonathan Morales · Portafolio

## Overview

**Creative North Star: "El Taller a Medida"**

El sitio es el banco de trabajo de un desarrollador que arma tu sistema frente a ti. Lo que llega desordenado (papel, Excel, pedidos por WhatsApp) se ordena en piezas limpias y conectadas: filas, módulos y tableros. La interfaz no vende un SaaS genérico, sino el oficio de construir a medida. Por eso las demos de CRM y ERP, el hero que transforma el Excel y el teléfono que se llena mientras escribes son el corazón visual del sitio.

El tono es cercano y práctico, sobre un lienzo claro con un leve tinte menta (`lienzo-menta`) y tinta azul marino profunda (`tinta-marina`) en vez de negro. El color se usa con intención: el **Rojo Señal** marca lo que importa (acentos, estados, el "NEGOCIO" del titular) y el **Azul Andino** carga la acción y la confianza (botones, interruptores). Fraunces pone la voz humana y editorial en los títulos de sección, mientras Inter en mayúsculas pesadas da al hero una presencia de cartel de obra.

El movimiento cuenta la transformación: aparece al hacer scroll, guía el antes/después y se apaga por completo con `prefers-reduced-motion`.

**Key Characteristics:**
- Lienzo menta claro con tinta azul marino; nunca negro puro.
- Rojo para señalar, azul para actuar: los dos acentos no intercambian roles.
- Display en Inter 800 en mayúsculas y escalonado; títulos de sección y de tarjeta en Fraunces.
- Superficies blancas con bordes azulados translúcidos y sombras difusas de tono marino.
- Mockups de producto (CRM, ERP, teléfono) como ilustración principal en lugar de fotografía.

## Colors

Una paleta de dos acentos sobre neutros marinos: el rojo señala y el azul invita a actuar.

### Primary
- **Rojo Señal** (#e63946): acento de atención en bordes hover de tarjetas, focus de inputs, trazos de iconos, la línea divisoria del antes/después, la línea central del camino y los separadores del marquee.
- **Rojo Señal Profundo** (#a31f2b): la versión con contraste suficiente para texto, en enlaces de tarjeta ("Quiero esto →"), la palabra acentuada del hero, numerales de pasos, etiquetas en mayúsculas, la línea de carga y los mensajes de error.
- **Rojo Señal Suave** (#f4a6ad): solo como relleno o trazo secundario dentro de los iconos animados.

### Secondary
- **Azul Andino** (#457b9d): fondo de todos los botones de acción, del interruptor CRM/ERP activo, de los botones de los mockups y del check del teléfono. El texto blanco sobre él da 4.59:1.
- **Azul Andino Hover** (#36698a): estado hover y borde del CTA achaflanado.

### Neutral
- **Tinta Marina** (#1d3557): todo el texto principal y los titulares.
- **Tinta Marina Suave** (#2a4d6e): texto secundario (leads, descripciones, labels, navegación) y el asfalto del camino.
- **Lienzo Menta** (#f1faee): fondo de página y de la barra de navegación (al 92% de opacidad).
- **Superficie** (#ffffff): tarjetas, inputs, mockups y pasos.
- **Borde** (#457b9d33) y **Borde Fuerte** (#457b9d66): azul andino translúcido para divisores, tarjetas e inputs; la versión fuerte para marcos de objetos flotantes.
- **Verde Éxito** (#2f6b4f): solo para la confirmación de envío del formulario.

### Named Rules
**The Señal y Acción Rule.** El rojo nunca rellena un botón y el azul nunca marca un error. El rojo señala; el azul actúa.

**The Tinta, no Negro Rule.** El texto usa `tinta-marina` o `tinta-marina-suave`; prohibido #000 y grises neutros.

## Typography

**Display Font:** Inter (fallback system-ui), en peso 800 y mayúsculas solo para el titular escalonado del hero.
**Headline Font:** Fraunces (fallback Georgia), un serif variable con calidez editorial para h1, h2 y h3.
**Body Font:** Inter (fallback system-ui), neutra y legible, para texto, labels y UI.

### Hierarchy
- **Display** (800, clamp(2.6rem, 5.6vw, 5.2rem), interlineado 0.93, -0.02em, mayúsculas): solo el titular escalonado del hero, con las dos últimas líneas sangradas. En móvil baja a clamp(1.65rem, 7.4vw, 2.4rem).
- **Headline** (Fraunces 700, 1.5rem, -0.04em): títulos de sección (`h2`). Hoy usa el tamaño por defecto del navegador.
- **Title** (Fraunces 700, 1.15rem, -0.02em): títulos de tarjetas y pasos.
- **Body** (400, 1rem, 1.6): texto general. Los leads de sección se limitan a 52ch y los artículos del blog a 70ch con interlineado 1.8.
- **Body Small** (400, 0.95rem): descripciones de tarjetas y pasos, en `tinta-marina-suave`.
- **Label Caps** (700, 0.72rem, +0.18em, mayúsculas): etiquetas tipo ficha técnica ("ANTES · HERRAMIENTAS SUELTAS"), marquee, tags y banners del camino.
- **Numeral** (800, 1.5rem): números de paso "01–04" en `rojo-senal-profundo`.

### Named Rules
**The Dos Voces Rule.** Fraunces habla en los títulos de sección y tarjeta; Inter habla en todo lo demás, incluido el hero. No hay una tercera familia: el monospace solo aparece dentro de un icono SVG.

## Layout

- **Contenedor:** `width: min(100%, 120rem)` con padding lateral `clamp(1rem, 2vw, 2rem)`.
- **Ritmo de sección:** 4rem de padding vertical. Entre título y contenido hay 2rem; entre el lead y el título, 0.5rem.
- **Grids:** el bento de servicios usa `repeat(auto-fit, minmax(min(100%, 18rem), 1fr))` con gap de 1rem. El hero va a 2 columnas con gap de 4rem. Contacto usa formulario + teléfono de 16rem. Los mockups usan barra lateral de 10rem + contenido.
- **Hero con scroll:** 345svh de alto con escena sticky de 100svh, donde se representan cuatro actos (antes/después → Excel → filas → remolino → CRM/ERP).
- **Proceso:** columna con pasos alternos izquierda/derecha (máximo 26rem) sobre un camino SVG con gap de 8rem.
- **Breakpoints:** 900px (hero y contacto a 1 columna, se oculta el teléfono), 700px (se oculta la navegación), 640px (bento, formulario y mockups a 1 columna; pasos centrados).
- **Escala de espacios:** 0.5 / 0.75 / 1 / 1.5 / 2 / 3 / 4rem.

## Elevation & Depth

Plano con sombras suaves. La estructura la dan los bordes azulados translúcidos y el salto de lienzo menta a superficie blanca. Las sombras son difusas, de tono marino o rojo, con spread negativo, y aparecen sobre todo en hover o en piezas que flotan.

### Shadow Vocabulary
- **Reposo de tarjeta** (`inset 0 1px 0 #ffffff0d, 0 18px 30px -24px #457b9d33`): tarjetas y pasos en reposo, apenas perceptible.
- **Hover de tarjeta** (`0 14px 30px -14px #e6394666`): halo rojo al levantar tarjetas y entradas del blog.
- **Bento activo** (`0 28px 60px -20px #1d355733, 0 0 0 1px var(--accent)`): tarjeta de servicio ampliada.
- **Objeto flotante** (`0 24px 60px -40px #1d355766`): marco del hero, teléfono del formulario y notas del antes.
- **Botón primario hover** (`0 10px 24px -10px #e6394699`).
- **Focus de input** (`0 0 0 3px #e6394626`): anillo rojo translúcido.

### Named Rules
**The Sombra con Tinta Rule.** Ninguna sombra es negra ni gris neutra: se tiñen de `tinta-marina`, `azul-andino` o `rojo-senal`, y siempre llevan spread negativo.

## Shapes

- **Esquinas suaves y moderadas:** 0.375rem en inputs, 0.5rem en botones de mockup y notas, 0.75rem en tarjetas y pasos, 1rem en marcos de objeto, mockups y blog, 2.2rem en el teléfono y píldora completa (999px) en botones, interruptores, chips y tags.
- **El chaflán:** el CTA principal del hero corta dos esquinas opuestas con `clip-path` (16px). Es la única forma angular del sistema y está reservada para ese botón.
- **Bordes:** siempre de 1px; discontinuos (`dashed`) solo para representar el "antes" desordenado.
- **Rotaciones:** las notas del "antes" se inclinan entre -6° y 4° para expresar desorden. El "después" siempre está recto.

## Components

### Buttons
Directos y amables, siempre en Azul Andino.
- **Primario** (`button-primary`): píldora azul con texto blanco 600 y padding 0.6rem 1.1rem. En hover sube 2px con halo rojo; en active baja a scale(0.97); en disabled baja a opacidad 0.75 con spinner y cursor wait.
- **Achaflanado** (`button-chamfer`): el CTA del hero, en mayúsculas, peso 700 y +0.14em, con esquinas cortadas, borde #36698a y halo azul. En hover pasa a `azul-andino-hover`.

### Cards
Superficie blanca con un leve degradado (`linear-gradient(145deg, #fff, lienzo-menta)`), borde translúcido, radio de 0.75rem y padding de 1.5rem. Incluyen un icono SVG animado que solo se mueve en hover, un título Fraunces con efecto de onda por letra (SplitText) y un enlace rojo profundo. En el bento, el hover amplía la tarjeta a scale(1.15) con borde rojo.

### Inputs
Fondo blanco, borde translúcido y radio de 0.375rem, con labels pequeños (0.78rem) en `tinta-marina-suave`. En focus el borde pasa a rojo con anillo de 3px y el label también se vuelve rojo. Los placeholders usan `tinta-marina-suave` al 100%.

### Navigation
Barra sticky de 4rem sobre lienzo menta al 92%, con borde inferior translúcido. La marca va en peso 700 y los enlaces en 0.95rem `tinta-marina-suave`, que pasan a rojo en hover. Bajo 700px los enlaces se ocultan y no hay menú alternativo.

### Segmented Switch
Interruptor CRM/ERP en forma de píldora con borde. La opción activa se rellena de Azul Andino con texto blanco y cambia en 160ms.

### Signature: Mockup de producto
Ventanas falsas de CRM y ERP con barra lateral, estadísticas, filas que entran en cascada (90ms) y barras de gráfico rojo/rojo profundo. El logo "CRM"/"ERP" se revela con efecto scramble. En móvil la barra lateral pasa a ser pestañas superiores con subrayado rojo.

### Signature: Teléfono del formulario
Un teléfono de 16×30rem que refleja en vivo los datos del formulario como un "nuevo lead" de CRM. Cada dato aparece desenfocado hasta que se completa y el check se vuelve azul al enviar.

### Signature: El camino
Una carretera SVG en serpiente (asfalto marino con línea central roja discontinua) que se dibuja con el scroll, con arcos "INICIO" y "META" que enmarcan los cuatro pasos.

## Do's and Don'ts

### Do:
- **Do** usar `lienzo-menta` (#f1faee) de fondo y `tinta-marina` (#1d3557) para el texto.
- **Do** reservar Azul Andino (#457b9d) para botones e interruptores activos, con texto blanco.
- **Do** usar Rojo Señal Profundo (#a31f2b) para cualquier texto rojo; el #e63946 queda para trazos, bordes y fondos de acento.
- **Do** poner los títulos de sección y de tarjeta en Fraunces y todo lo demás en Inter.
- **Do** mostrar el producto con mockups de interfaz construidos en HTML/SVG antes que con fotografía de stock.
- **Do** dar a cada animación su versión con `prefers-reduced-motion` que la desactive.
- **Do** marcar como ilustrativos los datos de los mockups; nunca presentarlos como métricas reales.

### Don't:
- **Don't** rellenar botones con rojo ni usar azul para errores.
- **Don't** usar negro puro, grises neutros ni sombras negras.
- **Don't** usar el chaflán fuera del CTA del hero.
- **Don't** agregar una tercera familia tipográfica.
- **Don't** usar bordes discontinuos ni rotaciones fuera de la representación del "antes".
- **Don't** escribir colores en hexadecimal dentro de los componentes cuando existe la variable en `:root`.
