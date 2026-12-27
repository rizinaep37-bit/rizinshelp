const menu=document.getElementById('menu'),nav=document.getElementById('nav');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
const ease=document.getElementById('ease'),curve=document.getElementById('curve'),dot=document.getElementById('dot');
const draw=()=>{const k=ease.value*2.6;curve.setAttribute('d',`M20 280C${20+k} 280 ${280-k} 20 280 20`)};
ease.oninput=draw;draw();
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
(function move(t){const len=curve.getTotalLength(),p=curve.getPointAtLength(still?len:len*(t/2000%1));dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);requestAnimationFrame(move)})(0);
