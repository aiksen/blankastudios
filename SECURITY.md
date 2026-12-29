# Seguridad

Si encuentras un problema de seguridad en esta web, avísanos de forma privada desde
[Security → Report a vulnerability](https://github.com/aiksen/blankastudios/security/advisories/new).
Si esa opción no está disponible, abre un issue sin incluir detalles que permitan explotar el fallo.

## Qué protege la web

- **Política de seguridad de contenido (CSP)** en `index.html`: solo se ejecutan scripts, estilos y fuentes del propio sitio. No hay código en línea, ni `eval`, ni conexiones a otros servidores, y no se pueden incrustar otros sitios.
- **Sin dependencias de terceros**: las fuentes están en `fonts/` y no se carga nada de CDNs, así que no hay nada externo que pueda ser comprometido ni datos de visitantes que se envíen a terceros.
- **Datos escapados**: todo texto de las listas `PROYECTOS` y `NOTICIAS` se escapa antes de insertarse en la página, los colores se validan y solo se aceptan enlaces `https://`.
- **Enlaces externos** con `rel="noopener noreferrer"` y política de referrer `strict-origin-when-cross-origin`.
- **Sin formularios, cookies ni datos personales**. Solo se guarda el idioma elegido en el navegador del visitante.
- `/.well-known/security.txt` indica cómo reportar problemas.

## Cabeceras del servidor

La web se sirve desde Cloudflare Pages en https://blankastudios.com, que aplica el archivo `_headers`:
CSP con `frame-ancestors 'none'` y `X-Frame-Options: DENY` (contra clickjacking), `Strict-Transport-Security`,
`X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` y `Cross-Origin-Opener-Policy`.
Si cambias la CSP, cámbiala a la vez en `_headers` y en la etiqueta `<meta>` de `index.html`.

## Al editar

- No añadas `<script>` ni `style="..."` dentro de `index.html`: la CSP los bloqueará. El código va en `assets/app.js` y los estilos en `assets/style.css`.
- Si añades un recurso de otro dominio, tendrás que permitirlo en la CSP y, si es un script, usar `integrity` (SRI).
