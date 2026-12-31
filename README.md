# ¿De qué libro es?

Juego diario en inglés (por defecto) y español: cinco frases de libros famosos, y hay que adivinar de qué libro es cada una.

Es una web estática, sin compilación, servidor ni cookies. El progreso y la racha se guardan en el navegador de cada jugador.

- **Probarlo en local:** abre `index.html`.
- **Añadir frases:** edita `frases.js` (español) y `frases-en.js` (inglés). Son dos mazos independientes, pero cada obra lleva la misma clave en los dos. Los campos están explicados en sus comentarios. Cada cinco frases seguidas forman una ronda.
- **Aspecto:** `ink.css` e `ink.js`, los mismos dos archivos en todos los juegos de Irreflection Games.
- **Idioma:** los textos de la página están en `T`, en `index.html`. `?lang=es` o `?lang=en` abre un idioma concreto; la elección se guarda en el navegador.
- **Contenido:** usa solo obras en dominio público, y traducciones propias o también en dominio público.
- **Publicarlo:** Settings > Pages > Deploy from a branch > `main` / root.

## Lista común de juegos

`juegos.js` pinta «Más juegos de…» en todos los juegos de irreflexiones.com. Todos cargan este mismo archivo desde https://libros.irreflexiones.com/juegos.js, así que la lista y el nombre común se cambian solo aquí. No lo muevas ni lo borres sin cambiar antes los demás juegos. Si no carga, cada juego sigue funcionando sin la lista.

Para que un juego nuevo la muestre, añade su línea en `juegos.js` y pega esto en su página:

```html
<div id="juegos"></div>
<script async src="https://libros.irreflexiones.com/juegos.js" onerror="document.getElementById('juegos').style.display='none'"></script>
```
