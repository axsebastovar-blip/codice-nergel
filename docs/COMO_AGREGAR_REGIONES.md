# Guía de Extensibilidad — Cómo Agregar los Tomos III al IX al Códice de Nergel

Este repositorio está diseñado como una **enciclopedia modular orientada a datos** para que puedas añadir el resto de las regiones de **Nergel** (*Celestis, Grænni-Líf, Exitium Phylax, Mar Blanco y Queer, Custodia y Archeronia, Imperio Corleontis Glasiaris y Libitina*) sin reescribir el motor ni los estilos.

## Pasos para añadir una nueva región (ej. Tomo III: Imperio Celestis)

1. **Añade las ilustraciones** en la carpeta `images/` (formato `.jpg` o `.webp`, relación `16:9` recomendada).
2. **Crea el archivo de datos** `data/tomo-03-celestis.js` copiando la estructura de `data/tomo-02-aurum-cruor.js` y registrando el volumen en `window.CODEX_VOLUMES['celestis'] = { ... }`.
3. **Define su atmósfera cromática opcional** en `css/codex.css` añadiendo un bloque `html[data-tome="celestis"] { --accent: ...; --accent-secondary: ...; }`.
4. **Registra el script** en `index.html` justo debajo de `tomo-02-aurum-cruor.js`:
   ```html
   <script src="./data/tomo-03-celestis.js"></script>
   ```
5. **Actualiza `data/codex-meta.js`** quitando `Tomo III` de `upcomingTomes` (el motor detectará automáticamente el volumen en `window.CODEX_VOLUMES`, lo mostrará en el Atril de los IX Tomos, en el selector superior, en el buscador global y en el lector de folios).

## Bloques interactivos reutilizables en `js/engine.js`
* `mapType`: soporta mapas SVG personalizados por tomo (`namtar-5-kingdoms`, `aurum-4-dynasties`, y puedes registrar nuevos mapas en `MAP_RENDERERS`).
* `simulatorType`: soporta simuladores mecánicos por tomo (`namtar-shift`, `aurum-gold-noctis`, ampliable en `SIMULATOR_RENDERERS`).
* `specialWidget`: widgets de reglas especiales dentro del Bestiario (`galapago-bubble`, `aurum-ballast`, ampliable en `WIDGET_RENDERERS`).
* **Bestiario Dual automático:** basta con rellenar el objeto `rpg: { rank, habitat, ability, weakness, loot, hook }` en cada criatura para habilitar al instante el interruptor **Crónica Naturalista / Ficha de Mesa (Rol)**.
