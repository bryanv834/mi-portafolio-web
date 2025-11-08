# Plantilla de Portafolio (HTML + Tailwind + JS)

Estructura base para un portafolio profesional. Rellena los campos entre [CORCHETES] en `index.html` y `js/main.js`.

## Rellenar contenido
- **Nombre, especialidad, bio, redes**: `index.html` (sección INICIO y SOBRE MÍ)
- **Proyectos**: reemplaza imágenes en `assets/img/` y textos en la sección **Portafolio**.
- **Habilidades**: edita los `<span class="chip">...</span>` en la sección **Habilidades**.
- **Contacto**: configura EmailJS en `js/main.js` (IDs).

## EmailJS
1. Crea cuenta en https://www.emailjs.com
2. Crea un servicio (serviceID) y plantilla (templateID)
3. En tu perfil de EmailJS copia el **Public Key**
4. Sustituye los placeholders en `js/main.js`:
   - `EMAILJS_PUBLIC_KEY`
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_TEMPLATE_ID`

## Publicación (GitHub Pages)
1. Sube la carpeta `mi-portafolio/` a un repositorio.
2. En **Settings → Pages** selecciona la rama y carpeta raíz.
3. Espera a que se genere la URL pública.

> Tip: puedes cambiar Tailwind CDN por tu build propio si usas Node/PostCSS.
