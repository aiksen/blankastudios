# Blankastudios

Web de portafolio del estudio. Es un sitio estático (`index.html`, `assets/` y `fonts/`), sin dependencias ni paso de compilación. Ver [SECURITY.md](SECURITY.md).

## Editar proyectos

Abre `assets/app.js` y busca el bloque **EDITA AQUÍ TUS PROYECTOS** cerca del final. Ahí está la lista `PROYECTOS`:

- `titulo`, `año`, `tipo`, `estado`, `rol`, `plataforma`, `desc`: textos de la ficha.
- `c1` / `c2`: colores del fondo de la portada (arriba / abajo).
- `motivo`: ilustración de la portada (`sol`, `anillos`, `lineas`, `torre`, `grieta`, `ola`).
- `destacado: true`: el proyecto ocupa todo el ancho.

## Verla en local

Sirve la carpeta con un servidor local, por ejemplo `python3 -m http.server`, y abre http://localhost:8000. La política de seguridad no deja cargar los archivos con `file://` en algunos navegadores.

## Publicar

La web está en **https://blankastudios.com**, servida por Cloudflare Pages desde la rama `main` de este repositorio: cada cambio que se sube a `main` se publica solo, sin paso de compilación. Cloudflare aplica las cabeceras de seguridad de `_headers`.

La copia de GitHub Pages (aiksen.github.io/blankastudios) puede desactivarse en Settings → Pages.
