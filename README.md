# IES Los Tres Pilares — web del centro (trabajo de clase)

Página web de un instituto ficticio. Para verla, abre `index.html` en el navegador.

## Estructura

```
index.html        → toda la página (una sola página con secciones)
css/estilos.css   → diseño (colores y tipografías en :root, al principio)
js/main.js        → menú móvil, vídeos de YouTube y post de Instagram
img/              → aquí van las fotos
```

## Cómo rellenar el contenido

- **Textos:** todo lo que está entre `[corchetes]` y en cursiva gris (clase `pendiente`) es provisional. Al poner el texto real, quita también `class="pendiente"`.
- **Fotos:** guarda la foto en `img/` y cambia `<div class="hueco">Foto</div>` por `<img src="img/mi-foto.jpg" alt="Descripción">`.
- **Vídeos de YouTube:** pon el ID del vídeo en `data-youtube-id="..."` (lo que va después de `watch?v=` en la URL).
- **Post de Instagram con los horarios:** pon la URL del post en `data-instagram-post="..."` y también en el botón "Ver horarios en Instagram".
- **Cuentas de Instagram y YouTube:** busca los comentarios `CAMBIAR` en `index.html`.
