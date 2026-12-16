# Press kit — web de artista

Web de una sola página para tu press kit: portada, fechas, música, live sets, bio, videos, fotos de prensa, prensa y contacto. Estilo oscuro y minimalista, se ve bien en móvil.

**No necesitas saber programar.** Todo el contenido (textos, links, fotos, audios, videos, PDFs) se cambia en un único archivo: **`contenido.yml`**.

---

## 📁 Qué hay en cada carpeta

```
contenido.yml        ← EL ÚNICO ARCHIVO QUE EDITAS
media/
  fotos/             ← foto de portada, foto de bio, fotos de prensa, miniaturas de sets
  portadas/          ← portadas de tus lanzamientos (cuadradas, ~1000×1000)
  audio/             ← mp3 cortos para escuchar en la web (opcional)
  videos/            ← video .mp4 de fondo para la portada (opcional)
  prensa/            ← PDFs: press kit, rider técnico, etc.
  logos/             ← tu logo y logos de sellos/clubes (PNG o SVG con fondo transparente)
index.html, assets/  ← el diseño (no hace falta tocarlos)
```

Las imágenes que vienen ahora (`.svg` con texto tipo "FOTO PRENSA 1") son **de ejemplo**: reemplázalas por las tuyas.

---

## ✏️ Cómo editar desde la web de GitHub (sin instalar nada)

### Cambiar textos y links
1. Abre el repositorio en github.com y haz clic en **`contenido.yml`**.
2. Pulsa el **lápiz ✏️** (arriba a la derecha del archivo).
3. Cambia lo que quieras (nombre, links de Spotify, fechas, emails…).
4. Pulsa **Commit changes**. En 1–2 minutos la web se actualiza sola.

### Subir fotos, audios, PDFs
1. Entra en la carpeta, por ejemplo `media/fotos`.
2. **Add file → Upload files**, arrastra tus archivos y pulsa **Commit changes**.
3. En `contenido.yml`, escribe la ruta del archivo, por ejemplo:
   ```yaml
   foto_portada: media/fotos/mi-foto.jpg
   ```

> 💡 Usa nombres de archivo sin espacios ni tildes: `foto-club-2026.jpg` mejor que `Foto Club 2026.JPG`. Las mayúsculas importan: `Foto.jpg` y `foto.jpg` son distintos.
>
> 💡 GitHub admite archivos de hasta 100 MB (25 MB si los subes desde el navegador). Para videos largos, súbelos a YouTube/Vimeo y pega el link. Para carpetas grandes de fotos, usa `link_carpeta` (Drive/Dropbox) en la sección multimedia.

---

## 🧩 Ejemplos rápidos

**Agregar una fecha**
```yaml
fechas:
  lista:
    - fecha: 2027-03-08          # AAAA-MM-DD. Las fechas pasadas se ocultan solas
      ciudad: "Madrid, España"
      evento: "NOMBRE DEL EVENTO"
      lugar: "Nombre del club"
      estado: entradas           # entradas | agotado | gratis
      link: "https://link-de-entradas"
```

**Agregar un lanzamiento**
```yaml
    - titulo: "Mi nuevo EP"
      tipo: "EP"
      año: 2027
      sello: "Mi sello"
      portada: media/portadas/mi-ep.jpg
      audio: media/audio/mi-ep-preview.mp3   # opcional
      links:
        - texto: "Spotify"
          link: "https://open.spotify.com/album/..."
        - texto: "Beatport"
          link: "https://www.beatport.com/release/..."
```

**Reproductor de Spotify/SoundCloud** — en `musica`, pega el link de una canción, álbum o playlist:
```yaml
  reproductor: "https://open.spotify.com/artist/TU_ID"
```

**Live sets y videos** — si el link es de YouTube o Vimeo se reproduce dentro de la web; si es de SoundCloud/Mixcloud abre en otra pestaña.

**Ocultar una sección** — pon `mostrar: false` en esa sección.

**Cambiar el color de acento** — `artista.color_acento: "#ff3d8b"`.

**Redes sociales** — en `redes`, los nombres válidos son: `spotify, soundcloud, instagram, youtube, tiktok, beatport, apple, bandcamp, facebook, x, residentadvisor, mixcloud`.

---

## ⚠️ Reglas de YAML (para no romper nada)

- Usa **espacios**, nunca tabulador. Mantén la misma sangría que las líneas de alrededor.
- Cada elemento de una lista empieza con `- `.
- Si un texto lleva `:` o empieza por `#`, ponlo **entre comillas**.
- Si algo falla, la web muestra un aviso rojo con **el número de línea** del error.

---

## 🌐 Publicar la web gratis con GitHub Pages

1. En el repositorio: **Settings → Pages**.
2. En *Source* elige **Deploy from a branch**, rama **`main`**, carpeta **`/ (root)`** → **Save**.
3. En 1–2 minutos tendrás la web en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

> GitHub Pages gratis requiere que el repositorio sea **público** (Settings → General → Danger Zone → Change visibility). Con un plan de pago también funciona en privado.

**Dominio propio** (ej. `www.tunombre.com`): en Settings → Pages → *Custom domain*, escribe tu dominio y sigue las instrucciones de DNS de GitHub.

---

## 💻 Verla en tu ordenador (opcional)

Abrir `index.html` con doble clic **no funciona** (el navegador bloquea la lectura de `contenido.yml`). En su lugar, desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

y abre <http://localhost:8000>.

---

Créditos: usa [js-yaml](https://github.com/nodeca/js-yaml) (licencia MIT), incluido en `assets/js/vendor/`.
