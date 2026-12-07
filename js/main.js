// ==========================================================
// IES Los Tres Pilares — funciones de la página
// ==========================================================

// ---------- Menú en móvil ----------
const botonMenu = document.querySelector('.menu-boton');
const menu = document.getElementById('menu');

botonMenu.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  botonMenu.setAttribute('aria-expanded', abierto);
});

// Al pulsar un enlace del menú en móvil, se cierra
menu.querySelectorAll('a').forEach((enlace) => {
  enlace.addEventListener('click', () => {
    menu.classList.remove('abierto');
    botonMenu.setAttribute('aria-expanded', 'false');
  });
});

// ---------- Marcar en el menú la sección visible ----------
const enlacesMenu = [...menu.querySelectorAll('a')];
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      enlacesMenu.forEach((a) =>
        a.classList.toggle('activo', a.getAttribute('href') === '#' + entrada.target.id)
      );
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('main section[id]').forEach((s) => observador.observe(s));

// ---------- Vídeos de YouTube ----------
// Cada <div class="video__marco" data-youtube-id="..."> se convierte en un reproductor.
// Si el ID está vacío, se muestra un marcador "Vídeo pendiente".
document.querySelectorAll('.video__marco').forEach((marco) => {
  const id = marco.dataset.youtubeId.trim();
  const titulo = marco.dataset.titulo || 'Vídeo de YouTube';

  if (id) {
    // Miniatura del vídeo con botón de play que abre el vídeo en YouTube.
    // (El reproductor incrustado da "Error 153" en algunas vistas previas,
    // así que usamos la miniatura, que funciona en cualquier sitio.)
    const enlace = document.createElement('a');
    enlace.className = 'video__miniatura';
    enlace.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
    enlace.target = '_blank';
    enlace.rel = 'noopener';
    enlace.setAttribute('aria-label', 'Ver «' + titulo + '» en YouTube');
    const img = document.createElement('img');
    img.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(id) + '/hqdefault.jpg';
    img.alt = titulo;
    img.loading = 'lazy';
    img.onerror = () => { img.remove(); }; // si no carga, queda el fondo con el play
    const play = document.createElement('span');
    play.className = 'video__play';
    play.textContent = '▶';
    const texto = document.createElement('span');
    texto.className = 'video__titulo';
    texto.textContent = titulo + ' · Ver en YouTube';
    enlace.append(img, play, texto);
    marco.appendChild(enlace);
  } else {
    marco.innerHTML = '<div class="video__vacio"><span>' + titulo + '<br>(vídeo pendiente)</span></div>';
  }
});

// ---------- Post de Instagram (horarios) ----------
// Primero se muestra una tarjeta con enlace al post. Si el script oficial de
// Instagram se puede cargar, la tarjeta se sustituye por la vista previa real.
const cajasInstagram = document.querySelectorAll('.instagram-post');

cajasInstagram.forEach((caja) => {
  const url = caja.dataset.instagramPost.trim();
  const titulo = caja.dataset.titulo || 'Publicación de Instagram';
  const tarjeta = document.createElement(url ? 'a' : 'div');
  tarjeta.className = 'instagram-vacio';
  if (url) { tarjeta.href = url; tarjeta.target = '_blank'; tarjeta.rel = 'noopener'; }
  tarjeta.innerHTML =
    '<div class="instagram-vacio__cabecera"><span class="instagram-vacio__avatar"></span>ies_trespilares</div>' +
    '<div class="hueco"></div>' +
    '<p></p>';
  const imagen = (caja.dataset.imagen || '').trim();
  if (imagen) {
    const img = document.createElement('img');
    img.src = imagen;
    img.alt = titulo;
    tarjeta.querySelector('.hueco').replaceWith(img);
  } else {
    tarjeta.querySelector('.hueco').textContent = titulo;
  }
  tarjeta.querySelector('p').textContent = url ? 'Ver esta publicación en Instagram →' : 'Publicación pendiente';
  caja.appendChild(tarjeta);
});

const conUrl = [...cajasInstagram].filter((c) => c.dataset.instagramPost.trim());
if (conUrl.length) {
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.instagram.com/embed.js';
  script.onload = () => {
    conUrl.forEach((caja) => {
      const url = caja.dataset.instagramPost.trim();
      const cita = document.createElement('blockquote');
      cita.className = 'instagram-media';
      cita.dataset.instgrmPermalink = url;
      cita.dataset.instgrmVersion = '14';
      caja.replaceChildren(cita);
    });
    if (window.instgrm) window.instgrm.Embeds.process();
  };
  document.body.appendChild(script);
}
