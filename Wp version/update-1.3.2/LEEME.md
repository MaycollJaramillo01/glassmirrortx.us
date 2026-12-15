# Actualización 1.3.2 del tema en vivo (sobre 1.3.1)

El sitio publicado usa el tema **glassmirror 1.3.1**, que no está en este repositorio
(lo comprobamos el 15 dic 2026 en `wp-content/themes/glassmirror/style.css`).
`Wp version/glassmirror.zip` es la 1.1.0: **no subirlo** sobre el sitio, porque
borraría lo que trae la 1.3.1 (horario de Google, "Free Quote", las páginas
`foggy-window-repair` y `commercial-storefront-glass`, entre otras cosas).

Esta carpeta lleva solo los 5 archivos que cambian, sacados del tema en vivo
y editados encima:

| Archivo | Cambio |
|---|---|
| `glassmirror/inc/content.json` | Reseñas de Google 176 → **180**. Páginas nuevas de **Richmond** y **Fulshear** (menú, `/service-areas`, sitemap, ciudades cercanas de Katy y Sugar Land). Richmond sale de la lista "also serving". |
| `glassmirror/assets/js/theme.js` | Richmond y Fulshear en el mapa de la portada. |
| `glassmirror/llms.txt`, `glassmirror/llms-full.txt` | 180 reseñas y las dos ciudades. |
| `glassmirror/style.css` | Versión 1.3.2, para que el navegador descargue el `theme.js` nuevo. |

Ningún `.php` cambia.

## Subirlo

En el administrador de archivos del hosting (o por FTP), dentro de
`public_html/wp-content/themes/glassmirror/`, sustituir cada archivo por el de
esta carpeta, en la misma ruta:

- `style.css`
- `llms.txt`
- `llms-full.txt`
- `inc/content.json`
- `assets/js/theme.js`

También se puede subir `glassmirror-1.3.2-update.zip` a `public_html/wp-content/themes/`
y extraerlo ahí: contiene la carpeta `glassmirror/` con esos 5 archivos y
sobrescribe solo esos. No usar Apariencia → Temas → Subir tema con este zip:
no es un tema completo.

Después:

1. Vaciar la caché del hosting y la de cualquier plugin de caché.
2. Solo si `/service-areas/richmond-tx` o `/service-areas/fulshear-tx` siguen
   dando 404: Ajustes → Enlaces permanentes → Guardar, sin cambiar nada.

## Comprobar

- `https://glassmirrortx.us/wp-content/themes/glassmirror/style.css` dice `Version: 1.3.2`.
- La portada dice **180 Google Reviews** y la barra superior **4.9★ (180)**.
- `https://glassmirrortx.us/service-areas/richmond-tx` y `.../fulshear-tx` abren (antes daban 404).
- `https://glassmirrortx.us/glassmirror-sitemap.xml` tiene 32 URLs (antes 30).

## Pendiente

La pregunta frecuente de la portada "Do you serve outside Houston?" está escrita
en `inc/seo.php` de la 1.3.1, que no tenemos, y sigue terminando en "League City
and nearby communities". Si aparece el código de la 1.3.1, añadir ahí
"Richmond, Fulshear" y guardar esa versión en el repositorio.
