// La lista común de juegos. La cargan todos los juegos de irreflexiones.com, así que
// al publicar este archivo cambian todos a la vez (en un minuto o dos, al recargar).
// - Para cambiar el nombre común: MARCA.
// - Para añadir un juego: una línea más en JUEGOS (y pegar en su página el bloque del README).
//   web: subdominio; idioma: el del juego, o los dos si se puede elegir; nombreEn: su nombre en inglés, si cambia; icono: su dibujo, de 64 por 64, en dos trazos (la forma, que va rellena, y los detalles); es y en: qué es, en cada idioma.
(()=>{try{
const MARCA={nombre:'Irreflection Games',url:'https://irreflexiones.com/vamos-a-jugar/'};
const JUEGOS=[
 {web:'libros',nombre:'¿De qué libro es?',nombreEn:'Which book is it?',idioma:'en es',icono:['M12 6H52V58H12Q6 58 6 52V12Q6 6 12 6Z','M6 52Q6 46 12 46H52M20 17H42M20 26H34'],es:'Cinco frases al día',en:'Five quotes a day'},
 {web:'peliculas',nombre:'¿De qué película es?',nombreEn:'Which film is it?',idioma:'en es',icono:['M6 28H58V58H6ZM5 16 54 5 57 15 8 27Z','M17 14 25 23M31 10 39 19M44 8 51 16M27 37 38 43 27 50Z'],es:'Cinco frases al día',en:'Five quotes a day'},
 {web:'whereabouts',nombre:'Whereabouts',idioma:'en es',icono:['M32 4C46 4 54 14 54 26 54 40 32 60 32 60S10 40 10 26C10 14 18 4 32 4ZM32 17A9 9 0 1 0 32 35 9 9 0 1 0 32 17Z',''],es:'Geografía cada día',en:'Daily geography'},
 {web:'party',nombre:'Mr and Mrs',idioma:'en',icono:['M22 24A17 17 0 1 0 22 58 17 17 0 1 0 22 24ZM22 32A9 9 0 1 1 22 50 9 9 0 1 1 22 32ZM44 24A17 17 0 1 0 44 58 17 17 0 1 0 44 24ZM44 32A9 9 0 1 1 44 50 9 9 0 1 1 44 32Z','M37 14 41 7H47L51 14 44 23Z'],es:'Para parejas, en inglés',en:'For couples'},
 {web:'dilemmas',nombre:'Dilemmas',idioma:'en',icono:['M29 10H35V50H46V58H18V50H29ZM4 36H26Q24 46 15 46 6 46 4 36ZM38 36H60Q58 46 49 46 40 46 38 36Z','M10 16H54M15 16 6 36M15 16 24 36M49 16 40 36M49 16 58 36'],es:'Para discutir, en inglés',en:'For arguing'},
 {web:'singroulette',nombre:'SingRoulette',idioma:'en',icono:['M44 4A16 16 0 1 1 44 36 16 16 0 1 1 44 4ZM29 27 37 35 13 58Q9 61 6 58 3 55 6 51Z','M32 12 52 32M44 4 60 20M29 20 44 35'],es:'Karaoke al azar, en inglés',en:'Karaoke roulette'},
 {web:'humroulette',nombre:'HumRoulette',idioma:'en',icono:['M4 36H14Q18 36 18 40V54Q18 58 14 58H10Q4 58 4 50ZM60 36H50Q46 36 46 40V54Q46 58 50 58H54Q60 58 60 50Z','M7 36V32A25 25 0 0 1 57 32V36'],es:'Para tararear, en inglés',en:'Hum it, guess it'},
 {web:'lasthandup',nombre:'Last Hand Up',idioma:'en',icono:['M20 60V46L7 33Q5 26 12 27L20 34V15Q23 10 27 15V28 9Q31 4 35 9V28 12Q39 7 43 12V30 19Q47 14 51 19V42Q50 50 44 54V60Z',''],es:'Para confesar, en inglés',en:'For owning up'},
 {web:'movieroulette',nombre:'MovieRoulette',idioma:'en es',icono:['M12 26H52L46 60H18ZM12 26Q4 18 14 14 16 4 26 8 34 2 40 8 52 6 51 15 60 20 52 26Z','M25 26 27 60M39 26 37 60'],es:'Películas con mímica',en:'Film charades'},
];
const sitio=document.getElementById('juegos');
if(!sitio)return;
// El navegador guarda este archivo 10 minutos. Por eso la copia guardada pinta la lista
// enseguida y pide otra recién publicada, que solo repinta si algo ha cambiado.
const src=document.currentScript?.src||'',version=JSON.stringify([MARCA,JUEGOS]);
if(src&&!src.includes('?'))document.head.append(Object.assign(document.createElement('script'),{async:true,src:src+'?t='+Date.now()}));
if(sitio.version===version)return;
sitio.version=version;sitio.vigia?.disconnect();
const raiz=sitio.shadowRoot||sitio.attachShadow({mode:'open'}),yo=j=>location.hostname===j.web+'.irreflexiones.com';
const pinta=()=>{
const lang=document.documentElement.lang,es=lang==='es',habla=j=>j.idioma.split(' ').includes(lang);
// Primero los juegos en el idioma de la página.
const otros=JUEGOS.filter(j=>!yo(j)).sort((a,b)=>habla(b)-habla(a));
const el=(t,p,...h)=>{const e=Object.assign(document.createElement(t),p);e.append(...h);return e};
const estilo=el('style',{textContent:`
section{container-type:inline-size;padding:16px 5px 20px 0;font-size:16px;line-height:1.25;color:#1a1f4d}
p{margin:0 0 10px;font-weight:700}
p a{color:inherit;font-family:"Alfa Slab One",Rockwell,serif;font-weight:400;text-decoration-color:#ff4f7b;text-decoration-thickness:3px;text-underline-offset:3px}
div{display:grid;grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:10px}
div a{display:grid;grid-template-columns:40px minmax(0,1fr);gap:0 8px;align-items:center;min-height:76px;padding:8px;border-radius:3px;text-decoration:none;color:#1a1f4d;background:#d9e1ff}
div a:nth-child(4n+2),div a:nth-child(4n+3){background:#ffd7e0}
svg{width:40px;height:40px;grid-row:1/3}
b{font-weight:700;align-self:end}
span{font-size:14px;font-weight:500;align-self:start}
b:lang(en),b:lang(es){overflow-wrap:break-word}
@container (max-width:400px){
div{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
div a{grid-template-columns:30px minmax(0,1fr);gap:0 6px;padding:8px 5px}
svg{width:30px;height:30px}
b{font-size:15px;letter-spacing:-.01em}
}
a:hover b{text-decoration:underline;text-decoration-color:#ff4f7b;text-decoration-thickness:3px}
a:focus-visible{outline:4px solid #ff4f7b;outline-offset:3px}`});
const marca=el('a',{href:MARCA.url,textContent:MARCA.nombre});
const lista=el('div',{},...otros.map(j=>{
 const dos=j.idioma.includes(' ');
 const a=el('a',{href:`https://${j.web}.irreflexiones.com/`+(dos&&es?'?lang=es':'')},el('b',{textContent:!es&&j.nombreEn||j.nombre,lang:dos?(es?'es':'en'):j.idioma}),el('span',{textContent:es?j.es:j.en}));
 a.insertAdjacentHTML('afterbegin',`<svg viewBox="-4 -4 74 74" aria-hidden="true"><path d="${j.icono[0]}" fill="#ff4f7b" fill-rule="evenodd" transform="translate(4 4)"/><path d="${j.icono.join('')}" fill="none" stroke="#1f49d8" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>`);return a}));
raiz.replaceChildren(estilo,el('section',{ariaLabel:es?'Otros juegos':'Other games'},el('p',{},es?'Más juegos de ':'More from ',marca),lista));
};
pinta();
// Los juegos con selector cambian el idioma de la página: la lista lo sigue.
(sitio.vigia=new MutationObserver(pinta)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}catch(e){console.warn('juegos.js',e)}})();
