# Argentex · Contexto para marketing y diseño

Archivo de traspaso para el proyecto de Claude Code con partes de **marketing** y **diseño**.
Resume lo hecho hasta ahora (sitio + primer contenido para redes), las decisiones de marca, las convenciones y lo pendiente.
Escrito el 2026-12-25 desde una sesión anterior; todo lo marcado **[verificar]** es una suposición mía, no un dato confirmado.

## 1. Qué es Argentex

- Emprendimiento argentino de **impresión 3D a pedido** (piezas, productos de catálogo, servicios).
- Sitio web estático (HTML/CSS/JS, desplegado en Vercel): https://argentex.vercel.app/index.html
- Páginas: `index.html`, `servicios.html`, `galeria.html` (catálogo, 32 productos según el historial git), más `header.html` y `footer.html` que se cargan por `fetch`.
- Imágenes del catálogo en `files_galeria/`, carrusel en `files_carrusel/`, video del banner en `video_banner.mp4`.
- Datos de contacto públicos (ya están en `footer.html`): Instagram `@argentex3d` (instagram.com/argentex3d), WhatsApp `wa.me/541171274479`, mail `contactoargentex@gmail.com`.

## 2. Marca (sacada de `variables.css`, `style.css` y `favicon.png`)

| Elemento | Valor |
|---|---|
| Celeste de marca | `#3FB5F7` (`--brand-cyan`) |
| Naranja de marca | `#FF9929` (`--brand-orange`) |
| Oscuro | `#111111` |
| Gris claro / blanco | `#F4F4F4` / `#FFFFFF` |
| Texto | `#1a1a1a`; títulos `#000000` |
| Tipografías del sitio | **Montserrat** (texto) y **Michroma** (títulos / navegación, mayúsculas) |
| Logo | `favicon.png`: "ARGENTEX" en bloque con relleno celeste/blanco/celeste y borde negro, dentro de un marco negro, con "IMPRESIÓN 3D" en celeste debajo. Está sobre fondo blanco |

Decisiones tomadas por el dueño durante la sesión:
- **Subtítulos de video en celeste `#3FB5F7`** (la palabra clave resaltada), texto blanco con borde/sombra negra. Pidió celeste explícitamente; el naranja quedó solo como detalle (línea del cierre).
- El cierre del video usa **fondo blanco** con el logo, no fondo oscuro.
- Handle a mostrar: **`@argentex3d`** (en la portada va en mayúsculas: `@ARGENTEX3D`).
- No quiso el texto "Se ve bien desde cualquier ángulo"; se eliminó.

Pendiente de definir: tono de voz (técnico vs. divertido), si habrá voz propia o generada, paleta específica para redes si difiere de la del sitio.

## 3. Lo hecho en esta sesión

**Contenido #1: "Porta lapicera en forma de columna"** (video + portada)
- Material de origen: dos `.mov` de iPhone (IMG_5374: 7,2 s, giro de la pieza con una mano; IMG_5375: 2 s, vista desde arriba) y una foto de la pieza. Ninguno está en el repo (ver sección 7).
- La pieza: porta lapicera blanco con fuste estriado y base con anillos, imitando una columna. **No es dórica ni jónica**: en los textos se dice solo "forma de columna".
- **Video final (v3)**, 1080×1920, 30 fps, 11,4 s:
  - 0–7,2 s clip largo con zoom lento (≈ +15 % al final). Subtítulos: "Un porta lapicera con forma de **columna**" (0,3–2,8 s), "Impreso en **3D** pieza por pieza" (2,9–5,0 s), "Para tu **escritorio** o el de quien quieras" (5,1–7,1 s).
  - 7,2–9,2 s clip corto desde arriba, sin texto.
  - 9,2–11,4 s cierre: logo, "Impresión 3D a pedido", `@argentex3d`.
  - Audio: música instrumental generada por código (Am–F–C–G, 96 BPM), whoosh en cada corte, golpe en el logo. Se descartó el audio original (−40 dB de media). **No se revisó a oído.**
- **Portada** 1080×1920: cuadro del video (t = 0,5 s) con degradado oscuro arriba; `@ARGENTEX3D` chico en celeste, "PORTA LAPICERA" enorme en blanco, "en forma de columna" en celeste, "Impreso en 3D · A pedido" abajo. Texto dentro del tercio central (aprox. y 300–1620).
- **Descripción propuesta** (el dueño no la confirmó):
  > Porta lapicera con forma de columna, impreso en 3D 🏛️
  > Hacemos piezas a pedido: escribinos y pedí el tuyo.
  > 📲 WhatsApp en el perfil
  > #Argentex #Impresion3D #PortaLapicera #Escritorio #DiseñoArgentino #3DPrinting

  El "WhatsApp en el perfil" es una suposición **[verificar]** que esté en la bio.

## 4. Convenciones de edición (de la guía del dueño, "ARGENTEX · Guía de edición de contenido")

La guía completa la subió el dueño como `ARGENTEX-edicion-videos.md`; **no está en el repo**. Resumen de lo que importa:

- **Formato**: 1080×1920, 30 fps. Texto importante y portada dentro del tercio central (y 300–1620); subtítulos a ~y 1400–1465, sin tapar la pieza ni nada que se anime. Revisar siempre con hoja de contactos de 5–9 cuadros.
- **Pipeline**: HTML/SVG + Playwright (Chromium `--no-sandbox`) para overlays/portadas, `ffmpeg` para el montaje, `faster-whisper` (modelo `small`, int8) si hay voz, OpenCV (Haar) para zoom que siga la cara (≤ 15 %). Todo el timing sale de los tiempos de las frases del audio, así que si cambia el audio se regenera sin rediseñar.
- **Audio**: si hay voz propia, pasarla por Adobe Podcast (Enhance Speech) y solo normalizar (`loudnorm=I=-15:TP=-1.5:LRA=7`); no usar `afftdn`/`agate` sobre voz. Efectos por encima de la voz (≈ −17 dB RMS vs. voz ≈ −20 dB), música con ducking (`sidechaincompress=threshold=0.03:ratio=3:attack=30:release=500`, música a 0,55), sin clipping, y `ffprobe` para que la duración de audio ≈ video. Música sin derechos (generada o libre), efectos de Mixkit.
- **Estilo**: un solo concepto por video; números que crecen; gancho en los primeros 2–3 s; cortes cada 1–2 s en recaps; subtítulos palabra por palabra o de 2–4 palabras con borde; cierre con logo sobre fondo plano 2–3 s; dejar 0,3–0,5 s de aire al final de cada frase.
- **Formatos sugeridos para impresión 3D**: timelapse + dato (horas/gramos), antes/después, "cuánto cuesta realmente", errores de impresión (una regla numerada por error), un material por video (PLA/PETG/TPU/ABS), del pedido del cliente al producto, mitos ("es frágil", "es solo para juguetes"). La gente responde más a problemas/conflictos que a ofertas.
- **Descripciones**: 1–2 oraciones con el dato clave, contexto, fuentes si hay datos, 4–6 hashtags (marca + tema).
- **Reglas duras**: **no inventar datos** (precios, horas, resistencia, medidas deben venir de Argentex o ser verificables); difuminar rostros de terceros; sin marcas de agua de otras plataformas; memes y clips de TV tienen derechos; si se usa voz generada por IA, la etiqueta de IA de Instagram es responsabilidad de quien publica.
- Limitaciones: animación 2D estilizada (no 3D tipo Pixar); no se puede "escuchar" el resultado, se verifica por medición y siempre hay que revisar a oído; Canva depende del plan; IG/YouTube/TikTok no se leen por scraping (datos de rendimiento vía conector Windsor.ai).

## 5. Scripts y archivos de esta sesión

Todo en `contenido/scripts/` (recreado al cierre de la sesión a partir de lo que se ejecutó; los originales estaban en un scratchpad que se perdió):

| Archivo | Qué hace |
|---|---|
| `contenido/scripts/build_overlays.js` | Playwright: genera `h1/h2/h3.png` (subtítulos transparentes), `end.png` (cierre con `favicon.png`) y `portada.png` (recibe el cuadro como argumento) |
| `contenido/scripts/make_music.py` | numpy: genera `aud.wav` (música + whooshes + golpe del logo, 11,4 s) |
| `contenido/scripts/build_video.sh` | ffmpeg: arma el video final a partir de los dos clips, los PNG y `aud.wav` |

Notas técnicas que costaron tiempo:
- Los `.mov` de iPhone son 1920×1080 con metadato de rotación −90; ffmpeg autorota y quedan 1080×1920.
- En `page.setContent` Playwright no carga `file://`; el logo y el cuadro de fondo van como `data:` base64.
- Las Google Fonts (Montserrat, Michroma) se cargan por red; esperar ~1,2–1,5 s antes del screenshot o cae a la fuente por defecto.
- Las fuentes del sitio **no están instaladas** en el contenedor.

Reproducir: `ffmpeg -ss 0.5 -i clipA.mov -frames:v 1 -vf scale=1080:1920 -q:v 2 frame.jpg`, luego `node build_overlays.js frame.jpg`, `python3 make_music.py`, `./build_video.sh clipA.mov clipB.mov`.

## 6. Pendientes

1. **Datos reales de la pieza**: material, tiempo de impresión, medidas, precio. Con eso, agregar una escena con contador ("14 h · X g · $Y") y completar la descripción.
2. Confirmar que **WhatsApp está en la bio** y la descripción/hashtags finales.
3. Revisar a oído la mezcla del video (nunca se escuchó).
4. Decidir si se agrega voz (grabada y mejorada en Adobe Podcast) o se mantiene solo con subtítulos.
5. Variantes de portada (otro cuadro de fondo, con la mano) si hacen falta.
6. Plan de contenido: elegir los próximos formatos de la sección 4 y definir tono.
7. Decidir si los videos/portadas finales se versionan en el repo (hoy no; archivos pesados, ver abajo).
8. Diseño: ¿extender la marca de redes (plantillas de carrusel/placas 1080×1920, estilo de portada) y alinearla con el sitio?

## 7. Estado de archivos al cierre de esta sesión

- **Se perdieron** (cambio de contenedor, no estaban en el repo): los dos `.mov` originales, `argentex_columna_v1/v2/v3.mp4`, `portada_columna.png` y los PNG intermedios. Hay que pedirle los originales al dueño y volver a renderizar con los scripts de arriba; el dueño ya recibió v3 y la portada en el chat de la sesión anterior.
- En el repo (rama `main`) solo está el sitio. Esta rama agrega únicamente este archivo y `contenido/scripts/`.
- Sin conexión a la cuenta de Instagram en esta sesión; no se publicó nada.
