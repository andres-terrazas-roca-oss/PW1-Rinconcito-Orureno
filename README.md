# Rinconcito Orureño

Página web para **Rinconcito Orureño**, un local de comida casera de tradición orureña ubicado en Cochabamba, Bolivia. El sitio presenta la carta con fotos y precios, la agenda de días especiales, el ambiente campestre del local, la ubicación y los medios de contacto para reservas.

🔗 **Sitio publicado:** _(agregar aquí el enlace cuando la página esté publicada)_

---

## Tecnologías

| Tecnología | Uso en el proyecto |
|---|---|
| **HTML5** | Estructura semántica de la página (`header`, `section`, `article`, `figure`, `footer`). |
| **CSS3** | Hoja propia `estilos.css` con variables de color, tarjetas, etiquetas de precio, franja de aguayo, visor de fotos y botón de música. |
| **Tailwind CSS** (CDN) | Clases utilitarias para el diseño adaptable (responsive) y el espaciado. |
| **JavaScript** (vanilla) | Selector de eventos, visor de fotos, encabezado dinámico y reproductor de música (`main.js`). |
| **Cloudinary** | Alojamiento y optimización de todas las imágenes (fotos, logo e ícono de la pestaña). |
| **Google Fonts** | Tipografías *Cormorant Garamond* (títulos) y *Plus Jakarta Sans* (textos). |
| **Google Maps** | Mapa incrustado con la ubicación del local. |
| **WhatsApp** (`wa.me`) | Enlaces directos para reservas y consultas. |

---

## Estructura del proyecto

```
Rinconcito-Orureno/
├── index.html              # Estructura y contenido de la página
├── estilos.css             # Estilos propios y paleta de colores
├── main.js                 # Interactividad de la página
├── README.md               # Este documento
└── musica/
    └── contigo-requinto.mp3   # Música de fondo
```

Todas las imágenes se cargan desde Cloudinary, por eso el proyecto no tiene carpeta de imágenes local.

---

## Secciones de la página

1. **Encabezado.** Logo del local y menú de navegación (Inicio, Menú y Fotos, Eventos, Ubicación) con un botón de **Reservar** que abre WhatsApp. Al bajar por la página se vuelve más compacto, y el menú resalta la sección que se está viendo.
2. **Inicio (banner principal).** Presentación del local con el plato estrella (Fideos Uchu), botones de acceso rápido y datos destacados: precio del jueves, horario y ambiente al aire libre.
3. **Menú y Fotos.**
   - *Especialidades tradicionales:* Fideos Uchu, Conejo Lambreado, Pato Dorado, Charque Orureño, Thimpu y Tostadita.
   - *Clásicos a la carta y cortes:* Pique (1/2), Planchita (1/2), Brazuelo, Costillar, Planchita (Entera) y Bebidas.
   - *Galería del ambiente campestre:* jardines, patio con mesas, ingreso del local y áreas verdes.
4. **Eventos y días especiales.** Selector interactivo con la agenda de la semana:
   - Jueves: Fideos Uchu.
   - Viernes y sábado: carta casera.
   - Domingo: Pampaku (próximamente).
5. **Ubicación y horarios.** Mapa de Google, horario de atención, teléfonos y botones para abrir la ubicación en Google Maps o consultar por WhatsApp.
6. **Pie de página.** Nombre del proyecto, integrantes y crédito de la música.

---

## Funcionalidades

- **Diseño adaptable:** se ve correctamente en computadora, tableta y celular.
- **Visor de fotos:** al hacer clic en cualquier plato o foto de la galería se abre una ventana con la imagen en grande, el nombre y la descripción.
  - Se cierra con la **X**, con la tecla **Esc** o haciendo clic fuera de la ventana.
  - Los costados se rellenan con la misma foto difuminada y la ventana se ajusta a la pantalla sin barras de desplazamiento.
- **Selector de eventos:** botones que cambian el contenido según el día elegido, con validación por si el evento no existe.
- **Música de fondo:** botón flotante para activar o desactivar la música.
  - Sube y baja el volumen de forma gradual y muestra un ecualizador animado mientras suena.
  - Recuerda la preferencia del visitante para su próxima visita.
- **Encabezado inteligente:** se reduce al hacer scroll y marca automáticamente la sección activa del menú.
- **Imágenes optimizadas con Cloudinary:**
  - `f_auto,q_auto` entrega el formato y la calidad más livianos para cada navegador (WebP, AVIF o JPEG).
  - `c_fill,g_auto,ar_4:3` recorta cada foto centrando automáticamente el plato.
  - Las fotos se cargan recién cuando el visitante llega a ellas (`loading="lazy"`), y la página se conecta a Cloudinary desde el inicio (`preconnect`).
- **Ícono de pestaña propio:** monograma «RO» con los colores del local, en versiones de 32 px, 192 px y 180 px para iPhone.
- **Accesibilidad:** textos alternativos en las imágenes, botones con `aria-label`, foco visible, y el botón de música detiene sus animaciones si el sistema tiene activada la opción de reducir movimiento.

---

## Diseño y paleta de colores

La paleta está inspirada en el **Carnaval de Oruro** y en los tejidos de **aguayo**:

| Color | Código | Uso |
|---|---|---|
| Granate | `#8b1e2d` | Encabezado, botones y precios |
| Dorado | `#e3a72f` | Detalles, bordes y etiquetas |
| Crema de maíz | `#f8f0e3` | Fondo de la página |
| Verde andino | `#1f6343` | Etiquetas secundarias |
| Aguayo | rojo, naranja, amarillo, verde, azul y magenta | Franjas decorativas del encabezado y del pie |

---

## Información del local

- **Horario:** jueves a domingo, desde las 10:00 AM.
- **Teléfonos y reservas:** 72252413 – 63873831.
- **Ubicación:** Cochabamba, Bolivia ([ver en Google Maps](https://maps.app.goo.gl/GrMigTYYLAMJwQT49)).

> Algunos precios de la carta son estimados de referencia y deben confirmarse con el local antes de publicar.

---


## Integrantes

- **Cesar Andres Terrazas Roca**
- **Brenda Alieta Ricaldez Aguilar**

---

## Créditos

- **Música de fondo:** «Contigo», versión instrumental en requinto de Diego Barrera.
- **Fotografías:** Rinconcito Orureño.
