# IA sin Caja Negra — Landing + plataforma del curso

Implementación completa del documento `CAJA NEGRA IA.pdf`: página principal, temario interactivo, vista de lección, registro por nombre, progreso guardado en el navegador y autoevaluaciones.

## Cómo abrirla

Abre `index.html` con doble clic en tu navegador. No hay dependencias, instalación ni servidor requerido.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura de la landing, vista de lección y modal de registro. |
| `styles.css` | Sistema de diseño (tokens oscuros/neón), componentes y responsive 360px → escritorio. |
| `curriculum.js` | Temario completo del PDF: 2 bloques, 9 niveles, 20 módulos y 56 lecciones. |
| `app.js` | Navegación, registro, localStorage, progreso y autoevaluaciones. |

## Funcionalidades

- **Registro sin fricción:** solo nombre (2–80 caracteres). Guarda el perfil en `localStorage` (`course_user_profile_v1`) y muestra confirmación `ACCESO ACTIVADO // BIENVENIDO`.
- **Acceso inmediato sin red:** si falla la conexión o no se configura Google Sheets, el alumno entra igual y su avance se conserva en el dispositivo.
- **Temario por bloques:** pestañas Bloque I / Bloque II, acordeón por nivel y tarjetas de lección con estado de completada.
- **Vista de lección:** resumen, ideas clave, material de apoyo, autoevaluación con respuesta guardada y botón *Revelar puntos clave*, navegación anterior/siguiente y botón *Marcar como completada*.
- **Progreso:** porcentaje global calculado sobre las 56 lecciones, visible en la franja de estado.
- **Diseño responsive:** mobile-first, targets táctiles mínimos de 48px, sin scroll horizontal, menú drawer en móvil y foco visible por teclado.

## Registro opcional en Google Sheets

El registro local funciona siempre. Para además enviar cada ingreso a una hoja de Google Sheets:

1. Crea la hoja con una pestaña llamada `Inscritos` y encabezados `Nombre`, `Fecha_Registro`, `Origen`.
2. En *Extensiones → Apps Script*, pega el receptor `doPost(e)` descrito en el documento ( páginas 59–60 del PDF ) e implémentalo como *Aplicación web* con acceso “Cualquier persona”.
3. En `index.html`, justo antes de `<script src="app.js"></script>`, añade:

```html
<script>window.SHEET_SCRIPT_URL = "https://script.google.com/macros/s/TU_ID/exec";</script>
```

El envío es asíncrono y no bloquea la entrada del alumno. Si falla, se marca `pendingSheetSync: true` en el perfil local.

## Publicación gratuita

Sube estos cuatro archivos (más el PDF si quieres ofrecerlo) a cualquier hosting estático: Netlify, Vercel, GitHub Pages, Cloudflare Pages o Firebase Hosting. No hay paso de compilación.

> Nota: el PDF original propone React. Esta entrega usa HTML/CSS/JS sin dependencias para que la página se pueda abrir y publicar de inmediato en este equipo, conservando el mismo diseño, contenidos y flujos.
