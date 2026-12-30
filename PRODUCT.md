# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pymes y negocios locales en Quito, Ecuador que necesitan digitalizar procesos (ventas, inventario, operación) y buscan páginas web, CRM, ERP, apps full stack o digitalización. Llegan evaluando a quién contratar y valoran atención cercana con el desarrollador.

## Product Purpose

Portafolio profesional y sitio de captación de Jonathan Morales, desarrollador full stack en Quito. Presenta la oferta de servicios, demos visuales de CRM y ERP, el proceso de trabajo y canales de contacto directo para convertir visitantes en conversaciones de proyecto. El éxito se mide por prospectos que inician contacto por WhatsApp o por el formulario.

## Positioning

Combinación de cercanía local y trato directo con el desarrollador, junto con software construido a medida para las necesidades reales de cada pyme, frente a agencias genéricas o soluciones SaaS rígidas. Base en Quito, Ecuador.

## Operating Context

- El sitio se consume principalmente en español (`lang="es"`), desde Quito y Ecuador.
- Los visitantes evalúan servicios, ven cómo se vería un CRM/ERP, revisan el proceso de 4 pasos y contactan por WhatsApp o formulario.
- WhatsApp es el canal principal de conversión (`https://wa.me/593984482721`); el formulario es el canal alternativo y envía correos con Resend a `jona_emt@hotmail.com` (configurable con `CONTACT_TO_EMAIL` y `RESEND_API_KEY`).
- El blog se alimenta de archivos Markdown en `content/blog`; TinaCMS define las colecciones `proyectos` (`content/proyectos`) y `blog` (`content/blog`), pero hoy solo existe contenido en `content/blog`.
- Stack: Next.js 16 (App Router), React 19, TinaCMS, Resend y GSAP.

## Capabilities and Constraints

- Servicios ofrecidos: CRM a medida, ERP para el negocio, páginas web, apps full stack y digitalización.
- Secciones de la home: hero con scroll que transforma el "antes" (papel, Excel, WhatsApp) en un sistema CRM/ERP con interruptor; marquee de servicios; servicios en bento; demo CRM; demo ERP; proceso de 4 pasos sobre un camino; y contacto.
- Navegación: Servicios, Proceso, Contacto y Blog. Bajo 700px los enlaces se ocultan sin menú alternativo.
- El formulario de contacto pide nombre, negocio, correo, servicio y mensaje; incluye honeypot anti-bots, validación y confirmación de envío. Un mockup de teléfono refleja los datos mientras se escriben.
- No hay casos de proyecto publicados: `content/proyectos` no existe en el repositorio y la home no tiene sección de proyectos (decisión abierta: si se agregan casos, deben ser reales y verificados).
- Las métricas y datos de los mockups CRM/ERP (clientes, ventas, conversión, stock, utilidad, etc.) son ilustrativos y solo sirven como demostración visual.
- La home no presenta a Jonathan como persona (sin foto, biografía ni descripción de perfil); el hero habla solo del servicio (decisión abierta).
- No hay precios, testimonios, casos verificados ni métricas reales confirmadas; no inventarlos.
- El blog usa `content/blog` y tiene un solo artículo publicado.

## Brand Commitments

- Nombre: Jonathan Morales. Identidad profesional: desarrollador full stack en Quito, Ecuador.
- Idioma del sitio: español. Título y descripción enfocados en CRM, ERP, páginas web y apps full stack para digitalizar negocios en Quito.
- Tono directo, cercano y práctico, orientado a que el negocio "trabaje menos y venda más" y a un proceso "sin sorpresas".
- Llamado a la acción principal: hablar por WhatsApp; alternativa: formulario de contacto.

## Evidence on Hand

- `content/blog/digitalizar-un-negocio-en-quito.md`: artículo de blog existente.
- Mockups CRM y ERP en la home: demostración visual con datos ilustrativos.
- Ausencias confirmadas: sin testimonios, precios, casos de proyecto, foto o biografía ni métricas reales; no fabricar ninguno.

## Product Principles

1. Hablarle primero a pymes locales de Quito y Ecuador, en español y con contexto local.
2. Combinar cercanía y trato directo con el desarrollador con soluciones a medida, no plantillas genéricas.
3. Reducir la fricción para que cada visita se convierta en una conversación real por WhatsApp o formulario.
4. Mostrar un proceso claro de cuatro pasos, sin sorpresas, para reducir la incertidumbre antes de contratar.
5. No presentar contenido de ejemplo, cifras ilustrativas ni placeholders como evidencia real hasta contar con datos verificados.

## Accessibility & Inclusion

Sin estándar formal confirmado. El código existente ya usa `lang="es"`, etiquetas ARIA y respeto a `prefers-reduced-motion` en la intro; el trabajo futuro debe mantener accesibilidad web básica.
