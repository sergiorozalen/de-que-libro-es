// La lista común de juegos. La cargan todos los juegos de irreflexiones.com, así que
// al publicar este archivo cambian todos a la vez (tarda unos 10 minutos por la caché).
// - Para cambiar el nombre común: MARCA.
// - Para añadir un juego: una línea más en JUEGOS (y pegar en su página el bloque del README).
//   web: subdominio; idioma: el del juego, o los dos si se puede elegir; nombreEn: su nombre en inglés, si cambia; fondo y tinta: sus colores; es y en: qué es, en cada idioma.
(()=>{try{
const MARCA={nombre:'Irreflection Games',url:'https://irreflexiones.com/vamos-a-jugar/'};
const JUEGOS=[
 {web:'libros',nombre:'¿De qué libro es?',nombreEn:'Which book is it?',idioma:'en es',fondo:'#1d3fbb',tinta:'#fff',es:'Cinco frases al día',en:'Five quotes a day'},
 {web:'peliculas',nombre:'¿De qué película es?',nombreEn:'Which film is it?',idioma:'en es',fondo:'#9c1428',tinta:'#fff',es:'Cinco frases al día',en:'Five quotes a day'},
 {web:'party',nombre:'Mr and Mrs',idioma:'en',fondo:'#4a0b2e',tinta:'#cfe25b',es:'Para parejas, en inglés',en:'For couples'},
 {web:'dilemmas',nombre:'Dilemmas',idioma:'en',fondo:'#ff5b3a',tinta:'#221433',es:'Para discutir, en inglés',en:'For arguing'},
 {web:'singroulette',nombre:'SingRoulette',idioma:'en',fondo:'#ffc91f',tinta:'#23103f',es:'Karaoke al azar, en inglés',en:'Karaoke roulette'},
];
const sitio=document.getElementById('juegos');
if(!sitio||sitio.shadowRoot)return;
const raiz=sitio.attachShadow({mode:'open'}),yo=j=>location.hostname===j.web+'.irreflexiones.com';
const pinta=()=>{
const lang=document.documentElement.lang,es=lang==='es',habla=j=>j.idioma.split(' ').includes(lang);
// Primero los juegos en el idioma de la página.
const otros=JUEGOS.filter(j=>!yo(j)).sort((a,b)=>habla(b)-habla(a));
const el=(t,p,...h)=>{const e=Object.assign(document.createElement(t),p);e.append(...h);return e};
const estilo=el('style',{textContent:`
section{padding:14px 0 18px;font-size:16px;line-height:1.25;color:inherit}
p{margin:0 0 8px;font-weight:700}
p a{color:inherit}
div{display:grid;grid-template-columns:repeat(auto-fill,minmax(134px,1fr));gap:8px}
div a{display:flex;flex-direction:column;justify-content:center;min-height:56px;padding:8px 12px;border-radius:12px;text-decoration:none;box-shadow:0 0 0 1.5px #ffffff59}
b{font-weight:700}
span{font-size:14px;font-weight:500}
a:hover b{text-decoration:underline}
a:focus-visible{outline:3px solid currentColor;outline-offset:3px}`});
const marca=el('a',{href:MARCA.url,textContent:MARCA.nombre});
const lista=el('div',{},...otros.map(j=>{
 const dos=j.idioma.includes(' ');
 const a=el('a',{href:`https://${j.web}.irreflexiones.com/`+(dos&&es?'?lang=es':'')},el('b',{textContent:!es&&j.nombreEn||j.nombre,lang:dos?(es?'es':'en'):j.idioma}),el('span',{textContent:es?j.es:j.en}));
 a.style.background=j.fondo;a.style.color=j.tinta;return a}));
raiz.replaceChildren(estilo,el('section',{ariaLabel:es?'Otros juegos':'Other games'},el('p',{},es?'Más juegos de ':'More from ',marca),lista));
};
pinta();
// Los juegos con selector cambian el idioma de la página: la lista lo sigue.
new MutationObserver(pinta).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}catch(e){console.warn('juegos.js',e)}})();
