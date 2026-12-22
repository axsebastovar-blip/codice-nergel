# Códice de Nergel — Enciclopedia Ilustrada de Thanatos

Enciclopedia interactiva de coleccionista para novela y juego de mesa (estilo D&D / artbook AAA) dedicada al continente de **Nergel** en el universo **Thanatos**.

## Edición Web Interactiva en Vivo
* **Abrir el Códice de Nergel (GitHub Pages):** https://axsebastovar-blip.github.io/codice-nergel/

## Nomenclatura Oficial Unificada
* **Nergel** · **Archeronia** · **Queer** · **Lykopolis Gravita**

## Volúmenes Integrados Actualmente
1. **Tomo I — El Imperio de Namtar** *(Canon Oficial Aprobado · **5 Reinos** · **5 Grandes Casas Reales**)*
   * 11 láminas AAA y de mundo vivo (incluidas las versiones v2 definitivas del *Castillo Gótico estilo Castlevania/Notre-Dame*, *Galerno con garras de cristal eléctrico*, *Sabuesos de Dureza/Fuego* y *Namtarianos licántropos/vampíricos ≥ 1.90 m*).
   * Mapa cartográfico SVG interactivo de los **5 Reinos** (*Vargaz, Kormac, Dravik, Mórval, Syrak*), Simulador de Transformación y Purga Energética, Calculadora Inversa del *Galápago de Sima* y Fichas de Mesa (Rol).
2. **Tomo II — El Reino de Aurum Cruor** *(Edición Ilustrada · **4 Dinastías de Oasis**)*
   * 6 láminas originales AAA y de mundo vivo (*Valle de las Esclusas y Cataratas de Celestis*, *Eclipsados con Tatuajes de Oro Vivo y Avatar Noctis*, *Vida de Oasis y Escarabajo Orfebre*, *Varano Real vs. Áspid de Ámbar*, *Alacrán de Umbría en el Mar de Sombra* y *Estudio Botánico del Ámbar y Loto de Sombra*).
   * Mapa cartográfico SVG de las **4 Dinastías** (*Seth-Umbra, Khem-Aur, Nebet-Ámbar, Ra-Sefir*), Simulador de *Tatuaje de Oro Vivo* y *Avatar Noctis* (Grados 1–6), Balanza de *Lastre en Vuelo* y enlaces cruzados con Namtar.

## Características Editoriales e Interactivas
* **Atril de los IX Tomos:** Biblioteca general del continente lista para sumar los Tomos III al IX.
* **Doble Modo de Lectura:** **Modo Folio** (pasa-páginas con flechas `←` / `→` y encabezados de archivo) o **Crónica Continua**, con tema **Obsidiana de Archivo** / **Pergamino de Cronista** y exportación a PDF.
* **Bestiario Dual:** Interruptor instantáneo entre **Crónica Naturalista** y **Ficha de Mesa (Rol / D&D)** con rangos recomendados, habilidades, debilidades, botín y semillas de aventura.
* **Buscador Global Multi-Tomo (`/`):** Salta directamente a cualquier criatura, casa, dinastía, don o planta en todos los volúmenes publicados.
* **Visor de Láminas de Museo:** Galería navegable a pantalla completa por cada volumen.

## Estructura Modular (Extensible a los IX Tomos)
* `index.html` — Portada y contenedor semántico de la enciclopedia.
* `css/codex.css` — Diseño editorial Vanilla CSS con atmósferas cromáticas por región (`[data-tome]`).
* `js/engine.js` — Motor modular multi-tomo (cartografía, simuladores, buscador global, lightbox y fichas de rol).
* `data/codex-meta.js` — Registro de los IX Tomos de Nergel.
* `data/tomo-01-namtar.js` — Datos completos del **Tomo I: Imperio de Namtar (5 Reinos)**.
* `data/tomo-02-aurum-cruor.js` — Datos completos del **Tomo II: Reino de Aurum Cruor (4 Dinastías)**.
* `docs/COMO_AGREGAR_REGIONES.md` — Guía paso a paso para añadir los Tomos III al IX sin modificar el motor.
* `docs/codice_01_namtar.md` y `docs/codice_02_aurum_cruor.md` — Versiones de referencia en Markdown.
* `images/` — 17 láminas ilustradas AAA y de mundo vivo.
* `prompts/kling_expansion_prompts.md` — Prompts listos para `kling-image-v4_0`.
