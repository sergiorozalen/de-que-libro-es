# ¿De qué libro es?

Juego diario en inglés (por defecto) y español: cinco frases de libros famosos, y hay que adivinar de qué libro es cada una.

Es una web estática, sin compilación ni cookies. El progreso y la racha se guardan en el navegador de cada jugador; la clasificación, en Supabase.

- **Probarlo en local:** abre `index.html`.
- **Añadir frases:** edita `frases.js` (español) y `frases-en.js` (inglés). Son dos mazos independientes, pero cada obra lleva la misma clave en los dos. Los campos están explicados en sus comentarios. Cada cinco frases seguidas forman una ronda.
- **Aspecto:** `ink.css` e `ink.js`, los mismos dos archivos en todos los juegos de Iramala Games.
- **Idioma:** los textos de la página están en `T`, en `index.html`. `?lang=es` o `?lang=en` abre un idioma concreto; la elección se guarda en el navegador.
- **Contenido:** usa solo obras en dominio público, y traducciones propias o también en dominio público.
- **Clasificación:** `fuente/clasificacion.sql`, en el proyecto de Supabase FootballVerdict, esquema `books`. Guarda un código al azar, el apodo, el idioma, el día y los puntos. Ni correo ni IP. Hay una por idioma, porque las frases del día son distintas. Quitarla: `drop schema books cascade` y las tres funciones `public.bk_*`.
- **Borrar un apodo y sus resultados:** en el editor SQL de Supabase, `delete from books.player where name = '...'`.
- **Práctica:** usa rondas ya pasadas, para no enseñar frases que puntuarán en los próximos días.
- **Compartir en español:** `/es/` da la vista previa en español y abre el juego en español. Imágenes: `share.png` y `share-es.png`.
- **Publicarlo:** Settings > Pages > Deploy from a branch > `main` / root.

## Lista común de juegos

La lista «Más juegos de Iramala Games» está en `games.js`, en el repositorio [iramala](https://github.com/sergiorozalen/iramala). El `juegos.js` de aquí es el antiguo: ya no lo usa ningún juego.
