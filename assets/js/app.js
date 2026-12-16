/* =========================================================
   Arma la página a partir de contenido.yml.
   No necesitas editar este archivo para cambiar el contenido.
   ========================================================= */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };

  // ---------- Utilidades ----------
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function lista(v) { return Array.isArray(v) ? v : []; }
  function lleno(v) { return v != null && String(v).trim() !== "" && String(v).trim() !== "https://"; }
  function esExterno(url) { return /^https?:\/\//i.test(url); }
  function attrLink(url) {
    return 'href="' + esc(url) + '"' + (esExterno(url) ? ' target="_blank" rel="noopener"' : "");
  }

  function youtubeId(url) {
    var m = String(url || "").match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
    return m && m[1] !== "XXXXXXXXXXX" ? m[1] : null;
  }
  function vimeoId(url) {
    var m = String(url || "").match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return m ? m[1] : null;
  }
  function esVideoArchivo(url) { return /\.(mp4|webm|mov)(\?|$)/i.test(url || ""); }

  // Devuelve el HTML de un reproductor incrustado, o null si el link no se puede incrustar.
  function incrustar(url, autoplay) {
    var id = youtubeId(url);
    if (id) return '<div class="incrustado"><iframe src="https://www.youtube-nocookie.com/embed/' + id + (autoplay ? "?autoplay=1" : "") + '" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>';
    var vid = vimeoId(url);
    if (vid) return '<div class="incrustado"><iframe src="https://player.vimeo.com/video/' + vid + (autoplay ? "?autoplay=1" : "") + '" title="Video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>';
    if (esVideoArchivo(url)) return '<div class="incrustado"><video src="' + esc(url) + '" controls playsinline' + (autoplay ? " autoplay" : "") + '></video></div>';
    return null;
  }

  function reproductorMusica(url) {
    url = String(url || "").trim();
    var sp = url.match(/open\.spotify\.com\/(?:intl-\w+\/)?(track|album|playlist|artist|episode|show)\/([A-Za-z0-9]+)/);
    if (sp) return '<iframe src="https://open.spotify.com/embed/' + sp[1] + "/" + sp[2] + '?theme=0" height="' + (sp[1] === "track" ? 152 : 380) + '" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify"></iframe>';
    if (/soundcloud\.com\//.test(url)) return '<iframe height="166" allow="autoplay" loading="lazy" title="SoundCloud" src="https://w.soundcloud.com/player/?url=' + encodeURIComponent(url) + '&color=%23000000&visual=false"></iframe>';
    return "";
  }

  function aFecha(v) {
    if (v instanceof Date) return new Date(v.getUTCFullYear(), v.getUTCMonth(), v.getUTCDate());
    var m = String(v || "").match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function dos(n) { return (n < 10 ? "0" : "") + n; }

  // ---------- Iconos de redes ----------
  var ICONOS = {
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM16.5 2h-9A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2zm3.7 14.5a3.7 3.7 0 0 1-3.7 3.7h-9a3.7 3.7 0 0 1-3.7-3.7v-9a3.7 3.7 0 0 1 3.7-3.7h9a3.7 3.7 0 0 1 3.7 3.7z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z"/></svg>',
    spotify: '<svg viewBox="0 0 24 24"><path d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm5 15.9a.7.7 0 0 1-1 .2c-2.7-1.6-6-2-10-1.1a.7.7 0 1 1-.3-1.4c4.3-1 8-.5 11 1.3.3.2.4.6.3 1zm1.4-3a.9.9 0 0 1-1.2.3c-3-1.9-7.7-2.4-11.3-1.3a.9.9 0 0 1-.5-1.7c4.1-1.2 9.2-.6 12.7 1.5.4.3.5.8.3 1.2zm.1-3.2C14.9 8.6 9 8.4 5.6 9.4a1 1 0 1 1-.6-2c3.9-1.2 10.4-1 14.5 1.5a1 1 0 0 1-1 1.8z"/></svg>'
  };
  var ABREV = { soundcloud: "SC", tiktok: "TT", beatport: "BP", apple: "AM", bandcamp: "BC", facebook: "FB", x: "X", twitter: "X", residentadvisor: "RA", mixcloud: "MC" };
  var NOMBRES = { soundcloud: "SoundCloud", tiktok: "TikTok", beatport: "Beatport", apple: "Apple Music", bandcamp: "Bandcamp", facebook: "Facebook", x: "X", twitter: "X", residentadvisor: "Resident Advisor", mixcloud: "Mixcloud", instagram: "Instagram", youtube: "YouTube", spotify: "Spotify" };

  function redesHTML(redes) {
    return lista(redes).filter(function (r) { return r && lleno(r.link); }).map(function (r) {
      var k = String(r.red || "").toLowerCase().replace(/\s+/g, "");
      var icono = ICONOS[k] || '<span class="texto-red">' + esc(ABREV[k] || k.slice(0, 2)) + "</span>";
      return '<a ' + attrLink(r.link) + ' aria-label="' + esc(NOMBRES[k] || r.red) + '" title="' + esc(NOMBRES[k] || r.red) + '">' + icono + "</a>";
    }).join("");
  }

  function cabecera(id, titulo, extra) {
    return '<section class="seccion aparecer" id="' + id + '"><div class="seccion__cabecera"><h2 class="seccion__titulo">' + esc(titulo) + "</h2>" + (extra ? '<div class="seccion__acciones">' + extra + "</div>" : "") + "</div>";
  }
  function flechas(idCarrusel) {
    return '<div class="carrusel__flechas" data-carrusel="' + idCarrusel + '"><button data-dir="-1" aria-label="Anterior">←</button><button data-dir="1" aria-label="Siguiente">→</button></div>';
  }

  // ---------- Secciones ----------
  var SECCIONES = {
    fechas: function (s) {
      var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
      var items = lista(s.lista).map(function (f) { return { f: f, d: aFecha(f.fecha) }; })
        .filter(function (x) { return !x.d || x.d >= hoy; })
        .sort(function (a, b) { return (a.d || 0) - (b.d || 0); });
      var extra = lleno(s.link_todas) ? '<a class="boton boton--chico" ' + attrLink(s.link_todas) + ">Todas las fechas +</a>" : "";
      var filas = items.map(function (x) {
        var f = x.f, est = String(f.estado || "").toLowerCase(), etiqueta = "";
        if (est === "agotado") etiqueta = '<span class="etiqueta etiqueta--agotado">Agotado</span>';
        else if (est === "gratis") etiqueta = '<span class="etiqueta">Gratis</span>';
        else if (est === "entradas" && lleno(f.link)) etiqueta = '<a class="etiqueta etiqueta--entradas" ' + attrLink(f.link) + ">Entradas</a>";
        else if (lleno(f.link)) etiqueta = '<a class="etiqueta" ' + attrLink(f.link) + ">Info</a>";
        var dia = x.d ? dos(x.d.getDate()) + "." + dos(x.d.getMonth() + 1) : esc(f.fecha);
        return '<li class="fecha"><span class="fecha__dia">' + dia + '</span><div><div class="fecha__evento">' + esc(f.evento) + "</div>" +
          (lleno(f.lugar) ? '<div class="fecha__lugar">' + esc(f.lugar) + "</div>" : "") + '</div><span class="fecha__ciudad">' + esc(f.ciudad) + "</span>" + (etiqueta || "<span></span>") + "</li>";
      }).join("");
      return cabecera("fechas", s.titulo || "Tour", extra) +
        (filas ? '<ul class="fechas">' + filas + "</ul>" : '<p class="vacio">Próximas fechas muy pronto.</p>') + "</section>";
    },

    musica: function (s) {
      var extra = lleno(s.dato_destacado) ? '<p class="seccion__extra"><strong>' + esc(s.dato_destacado) + "</strong></p>" : "";
      var sellos = lista(s.sellos).filter(Boolean).map(function (x) {
        return '<span class="sellos__item">' + (lleno(x.logo) ? '<img src="' + esc(x.logo) + '" alt="' + esc(x.nombre) + '" loading="lazy">' : esc(x.nombre)) + "</span>";
      }).join("");
      var banda = sellos ? '<div class="sellos"><div class="sellos__pista">' + sellos + '</div><div class="sellos__pista" aria-hidden="true">' + sellos + "</div></div>" : "";
      var tarjetas = lista(s.lanzamientos).map(function (l, i) {
        var links = lista(l.links).filter(function (k) { return k && lleno(k.link); })
          .map(function (k) { return '<a class="boton boton--chico" ' + attrLink(k.link) + ">" + esc(k.texto || "Escuchar") + "</a>"; }).join("");
        var meta = [l.tipo, l.sello, l["año"] || l.anio].filter(lleno).map(esc).join(" · ");
        var play = lleno(l.audio) ? '<button class="lanzamiento__play" data-audio="' + esc(l.audio) + '" aria-label="Reproducir">▶</button>' : "";
        return '<article class="lanzamiento"><div class="lanzamiento__portada"><img src="' + esc(l.portada) + '" alt="' + esc(l.titulo) + '" loading="lazy">' + play + "</div>" +
          '<h3 class="lanzamiento__titulo">' + esc(l.titulo) + '</h3><p class="lanzamiento__meta">' + meta + '</p><div class="lanzamiento__links">' + links + "</div></article>";
      }).join("");
      var rep = lleno(s.reproductor) ? reproductorMusica(s.reproductor) : "";
      return cabecera("musica", s.titulo || "Música", extra + (tarjetas ? flechas("car-musica") : "")) + banda +
        (tarjetas ? '<div class="carrusel" id="car-musica">' + tarjetas + "</div>" : "") +
        (rep ? '<div class="reproductor">' + rep + "</div>" : "") + "</section>";
    },

    live_sets: function (s) {
      var tarjetas = lista(s.lista).map(function (x) {
        var puedeIncrustar = !!(youtubeId(x.link) || vimeoId(x.link) || esVideoArchivo(x.link));
        var interior = (lleno(x.imagen) ? '<img src="' + esc(x.imagen) + '" alt="' + esc(x.titulo) + '" loading="lazy">' : "") +
          '<span class="tarjeta__play">▶</span><span class="tarjeta__texto"><span>' + esc(x.titulo) + "</span><small>" + esc(x["año"] || x.anio || "") + "</small></span>";
        if (puedeIncrustar) return '<button class="tarjeta" data-video="' + esc(x.link) + '">' + interior + "</button>";
        if (lleno(x.link)) return '<a class="tarjeta" ' + attrLink(x.link) + ">" + interior + "</a>";
        return '<div class="tarjeta">' + interior + "</div>";
      }).join("");
      return cabecera("live-sets", s.titulo || "Live sets", tarjetas ? flechas("car-sets") : "") +
        '<div class="carrusel carrusel--anchas" id="car-sets">' + tarjetas + "</div></section>";
    },

    bio: function (s) {
      var parrafos = String(s.texto || "").trim().split(/\n\s*\n/).map(function (p) { return "<p>" + esc(p.replace(/\s*\n\s*/g, " ")) + "</p>"; }).join("");
      var desc = lista(s.descargas).filter(function (d) { return d && lleno(d.archivo); })
        .map(function (d) { return '<a class="boton" ' + attrLink(d.archivo) + (esExterno(d.archivo) ? "" : " download") + ">↓ " + esc(d.texto || "Descargar") + "</a>"; }).join("");
      return cabecera("bio", s.titulo || "Bio") + '<div class="bio">' +
        (lleno(s.foto) ? '<div class="bio__foto"><img src="' + esc(s.foto) + '" alt="" loading="lazy"></div>' : "<div></div>") +
        '<div class="bio__texto">' + parrafos + (desc ? '<div class="descargas">' + desc + "</div>" : "") + "</div></div></section>";
    },

    videos: function (s) {
      var items = lista(s.lista).map(function (v) {
        var html = incrustar(v.link, false);
        if (!html) html = (lleno(v.link) && !/X{11}/.test(v.link)) ? '<a class="boton" ' + attrLink(v.link) + ">Ver video</a>" : '<div class="incrustado incrustado--vacio">Pega el link de YouTube o Vimeo en contenido.yml</div>';
        return "<div>" + html + (lleno(v.titulo) ? '<p class="video__titulo">' + esc(v.titulo) + "</p>" : "") + "</div>";
      }).join("");
      return cabecera("videos", s.titulo || "Videos") + '<div class="videos">' + items + "</div></section>";
    },

    multimedia: function (s) {
      var extra = lleno(s.link_carpeta) ? '<a class="boton boton--chico" ' + attrLink(s.link_carpeta) + ">↓ Descargar todo</a>" : "";
      var fotos = lista(s.fotos).filter(function (f) { return f && lleno(f.archivo); }).map(function (f) {
        return '<button data-foto="' + esc(f.archivo) + '" data-credito="' + esc(f.credito || "") + '"><img src="' + esc(f.archivo) + '" alt="' + esc(f.credito || "Foto de prensa") + '" loading="lazy">' +
          (lleno(f.credito) ? "<small>" + esc(f.credito) + "</small>" : "") + "</button>";
      }).join("");
      return cabecera("multimedia", s.titulo || "Multimedia", extra) +
        (lleno(s.texto) ? '<p class="seccion__extra" style="margin:-1.2rem 0 2rem">' + esc(s.texto) + "</p>" : "") +
        '<div class="galeria">' + fotos + "</div></section>";
    },

    prensa: function (s) {
      var citas = lista(s.citas).filter(function (c) { return c && lleno(c.texto); })
        .map(function (c) { return '<blockquote class="cita"><p>' + esc(c.texto) + "</p>" + (lleno(c.fuente) ? "<cite>— " + esc(c.fuente) + "</cite>" : "") + "</blockquote>"; }).join("");
      var arts = lista(s.articulos).filter(function (a) { return a && lleno(a.titulo); })
        .map(function (a) { var dentro = esc(a.titulo) + "<span>" + esc(a.medio || "") + " ↗</span>"; return "<li>" + (lleno(a.link) ? "<a " + attrLink(a.link) + ">" + dentro + "</a>" : "<a>" + dentro + "</a>") + "</li>"; }).join("");
      return cabecera("prensa", s.titulo || "Prensa") + (citas ? '<div class="citas">' + citas + "</div>" : "") +
        (arts ? '<ul class="articulos">' + arts + "</ul>" : "") + "</section>";
    },

    contacto: function (s) {
      var items = lista(s.lista).filter(Boolean).map(function (c) {
        return '<div class="contacto"><div class="contacto__rol">' + esc(c.rol) + "</div>" + (lleno(c.nombre) ? '<div class="contacto__nombre">' + esc(c.nombre) + "</div>" : "") +
          (lleno(c.email) ? '<a class="contacto__email" href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>" : "") +
          (lleno(c.telefono) ? '<div><a class="contacto__email" href="tel:' + esc(String(c.telefono).replace(/\s/g, "")) + '">' + esc(c.telefono) + "</a></div>" : "") + "</div>";
      }).join("");
      return cabecera("contacto", s.titulo || "Contacto") + '<div class="contactos">' + items + "</div></section>";
    }
  };
  var ORDEN = [["fechas", "fechas"], ["musica", "musica"], ["live_sets", "live-sets"], ["bio", "bio"], ["videos", "videos"], ["multimedia", "multimedia"], ["prensa", "prensa"], ["contacto", "contacto"]];

  // ---------- Construcción ----------
  function construir(d) {
    var a = d.artista || {};
    document.title = (a.nombre || "Press kit") + " — Press kit";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", a.descripcion_seo || "");
    if (lleno(a.color_acento)) document.documentElement.style.setProperty("--acento", a.color_acento);

    $("nav-marca").innerHTML = lleno(a.logo) ? '<img src="' + esc(a.logo) + '" alt="' + esc(a.nombre) + '">' : esc(a.nombre);
    $("hero-nombre").textContent = a.nombre || "";
    $("hero-lema").textContent = a.lema || "";
    $("hero-media").innerHTML = lleno(a.video_portada)
      ? '<video src="' + esc(a.video_portada) + '" autoplay muted loop playsinline' + (lleno(a.foto_portada) ? ' poster="' + esc(a.foto_portada) + '"' : "") + "></video>"
      : (lleno(a.foto_portada) ? '<img src="' + esc(a.foto_portada) + '" alt="' + esc(a.nombre) + '">' : "");
    $("hero-botones").innerHTML = lista(d.botones_portada).filter(function (b) { return b && lleno(b.link); }).map(function (b, i) {
      return '<a class="boton' + (i === 0 ? " boton--lleno" : "") + '" ' + attrLink(b.link) + ">" + esc(b.texto) + "</a>";
    }).join("");
    $("hero-redes").innerHTML = redesHTML(d.redes);
    $("pie-redes").innerHTML = redesHTML(d.redes);
    $("pie-texto").textContent = "© " + new Date().getFullYear() + " " + (a.nombre || "");

    var html = "", nav = "";
    ORDEN.forEach(function (par) {
      var s = d[par[0]];
      if (!s || s.mostrar === false) return;
      html += SECCIONES[par[0]](s);
      nav += '<li><a href="#' + par[1] + '">' + esc(s.titulo || par[0]) + "</a></li>";
    });
    $("secciones").innerHTML = html;
    $("nav-links").innerHTML = nav;
    activar();
    // Si se abrió con un enlace a una sección (p. ej. .../#contacto), ir a ella ahora que existe.
    if (location.hash.length > 1) {
      var destino = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (destino) destino.scrollIntoView();
    }
  }

  // ---------- Interacción ----------
  var audioActual = null, botonActual = null;

  function abrirVisor(html) {
    $("visor-contenido").innerHTML = html;
    $("visor").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function cerrarVisor() {
    $("visor").hidden = true;
    $("visor-contenido").innerHTML = "";
    document.body.style.overflow = "";
  }

  function activar() {
    var nav = $("nav");
    $("nav-toggle").onclick = function () {
      var abierto = nav.classList.toggle("abierto");
      this.setAttribute("aria-expanded", abierto);
    };
    $("nav-links").onclick = function (e) { if (e.target.tagName === "A") nav.classList.remove("abierto"); };

    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-video],[data-foto],[data-audio],[data-dir]");
      if (!t) return;
      if (t.dataset.video) { abrirVisor(incrustar(t.dataset.video, true)); }
      else if (t.dataset.foto) {
        abrirVisor('<img src="' + esc(t.dataset.foto) + '" alt="">' +
          '<div style="display:flex;gap:1rem;align-items:center"><small style="color:#aaa">' + esc(t.dataset.credito) + '</small><a class="boton boton--chico boton--lleno" href="' + esc(t.dataset.foto) + '" download>↓ Descargar</a></div>');
      } else if (t.dataset.audio) {
        if (botonActual === t && audioActual && !audioActual.paused) { audioActual.pause(); t.textContent = "▶"; return; }
        if (audioActual) { audioActual.pause(); if (botonActual) botonActual.textContent = "▶"; }
        audioActual = new Audio(t.dataset.audio); botonActual = t;
        audioActual.play(); t.textContent = "❚❚";
        audioActual.onended = function () { t.textContent = "▶"; };
      } else if (t.dataset.dir) {
        var c = $(t.parentNode.dataset.carrusel);
        if (c) c.scrollBy({ left: +t.dataset.dir * c.clientWidth * 0.8, behavior: "smooth" });
      }
    });
    $("visor-cerrar").onclick = cerrarVisor;
    $("visor").onclick = function (e) { if (e.target === this) cerrarVisor(); };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrarVisor(); });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
      }, { threshold: 0.08 });
      document.querySelectorAll(".aparecer").forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll(".aparecer").forEach(function (el) { el.classList.add("visible"); });
    }
  }

  function mostrarError(msg) {
    $("secciones").innerHTML = '<section class="seccion"><h2 class="seccion__titulo">Hay un problema con contenido.yml</h2>' +
      '<pre style="white-space:pre-wrap;color:#ff8a8a;margin-top:1rem">' + esc(msg) + "</pre>" +
      '<p class="vacio" style="margin-top:1rem">Revisa la línea indicada (espacios, comillas o dos puntos). Si abriste index.html con doble clic, mira el README: hay que verlo desde un servidor.</p></section>';
  }

  fetch("contenido.yml", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("No se encontró contenido.yml (" + r.status + ")"); return r.text(); })
    .then(function (txt) {
      var datos;
      try { datos = jsyaml.load(txt); } catch (e) { throw new Error(e.message); }
      construir(datos || {});
    })
    .catch(function (e) { mostrarError(e.message); });
})();
