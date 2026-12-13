# Blankastudios

Web de portafolio del estudio. Es un sitio estático (`index.html`, `assets/` y `fonts/`), sin dependencias ni paso de compilación. Ver [SECURITY.md](SECURITY.md).

## Editar proyectos y noticias

Abre `assets/app.js` y busca el bloque **EDITA AQUÍ TUS PROYECTOS** cerca del final. Ahí están las listas `PROYECTOS` y `NOTICIAS`:

- `titulo`, `año`, `tipo`, `estado`, `rol`, `plataforma`, `desc`: textos de la ficha.
- `c1` / `c2`: colores del fondo de la portada (arriba / abajo).
- `motivo`: ilustración de la portada (`sol`, `anillos`, `lineas`, `torre`, `grieta`, `ola`).
- `destacado: true`: el proyecto ocupa todo el ancho.

## Verla en local

Sirve la carpeta con un servidor local, por ejemplo `python3 -m http.server`, y abre http://localhost:8000. La política de seguridad no deja cargar los archivos con `file://` en algunos navegadores.

## Publicar

Se puede servir con GitHub Pages (Settings → Pages → rama `main`, carpeta raíz) o con cualquier hosting estático.
