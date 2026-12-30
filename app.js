(() => {
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const WA = '34643397387';

/* ---------- Catálogo: para añadir un modelo, copia una línea ---------- */
const MODELOS = [
 {id:'roys',n:'Roys',t:'relax',s:'Relax con balancín',sc:1,v3d:1,d:'Asiento amplio y respaldo ergonómico, con un balanceo suave. Muy cómoda para dar el pecho o para levantarse sin esfuerzo.',l:['Estructura de madera de pino','Asiento de espuma de 35 kg suave','Respaldo de fibra hueca siliconada','Opción Power Lift']},
 {id:'atenea',n:'Atenea',t:'relax',s:'Relax motorizada',sc:1,d:'Cómoda, duradera y elegante. Lleva reposapiés y botones para subir y bajar el respaldo.',l:['Madera de pino y tablero de 19 mm','Asiento de 35 kg más 4 cm supersuaves','Conexión USB','Opción de batería recargable']},
 {id:'aris',n:'Aris',t:'fija',s:'Butaca fija',v3d:1,d:'Para leer, escribir o charlar sentado bien recto. Una butaca ligera que queda bien en cualquier rincón.',l:['Respaldo con botones','Patas blancas, negras o pino natural']},
 {id:'priego',n:'Priego',t:'relax',s:'Relax',d:'Lleva el nombre del pueblo donde nació Tapimobac.',l:['Reclinable','Apertura con palanca']},
 {id:'granada',n:'Granada',t:'fija',s:'Orejera clásica',sc:1,d:'La butaca de lectura de toda la vida, con orejeras y patas de madera torneada.',l:['Fija, giratoria o balancín','Tapicería resistente y lavable','Respaldo suave']},
 {id:'sofa',n:'Sofá Córdoba',t:'sofa',s:'Dos plazas relax',d:'La comodidad de un sillón reclinable con la amplitud de un sofá.',l:['Asientos y respaldo supersuaves','Dos plazas reclinables','Opción de batería recargable']},
 {id:'cordoba',n:'Córdoba',t:'relax',s:'Relax',d:'La versión individual de nuestro sofá Córdoba.',l:['Reclinable','Mando integrado en el lateral']},
 {id:'tokio',n:'Tokio',t:'relax',s:'Relax elevable',d:'Sencilla y sofisticada. Su sistema elevable facilita el movimiento a personas mayores o con movilidad reducida.',l:['Sistema elevable','Muelles en zigzag de máxima curva']},
 {id:'cloe',n:'Cloe',t:'relax',s:'Relax con orejas',d:'Orejas que recogen la cabeza y un cuerpo compacto.',l:['Estructura de madera de pino','Asiento de espuma de 20 kg','Opción cardio con talonera','Opción de batería recargable']},
 {id:'onix',n:'Onix',t:'relax',s:'Relax',sc:1,d:'En crema claro ilumina y amplía el salón. En mostaza o caldero, lo llena de color.',l:['Reclinable','Apertura con palanca']},
 {id:'paola',n:'Paola',t:'fija',s:'Fija o con sistema de empuje',sc:1,d:'Líneas rectas y asiento firme pero suave. Encaja en cualquier ambiente.',l:['Madera de pino y muelles en zigzag','Asiento de 30 kg y respaldo de 20 kg','Versión fija o con sistema de empuje']},
 {id:'mika',n:'Mika',t:'relax',s:'Relax',d:'Confort en cada detalle, con un respaldo que abraza.',l:['Estructura de madera de pino','Muelles en zigzag de máxima curva','Asiento de espuma de 30 kg suave','Respaldo de fibra hueca siliconada']},
 {id:'descanso',n:'Descanso',t:'relax',s:'Relax motorizada',d:'Su nombre lo dice todo.',l:['Reclinable','Mando integrado en el brazo']},
 {id:'carla',n:'Carla',t:'relax',s:'Relax con Power Lift',d:'Te ayuda a ponerte de pie con total suavidad y se reclina a tu medida.',l:['Power Lift','Reclinable','Opción de batería recargable']}
];

/* menú */
const nav = $('#nav'), bg = $('.burger');
const menu = o => { nav.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); bg.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); document.body.style.overflow = o ? 'hidden' : ''; };
bg.onclick = () => menu(!nav.classList.contains('open')); $$('#menu a').forEach(a => a.addEventListener('click', () => menu(false)));
$('#y').textContent = new Date().getFullYear();

/* carril */
const rail = $('#rail');
rail.innerHTML = MODELOS.map(m => `<button class="card ${m.t}" data-id="${m.id}" data-t="${m.t}"><figure><img src="img/${m.id}.webp" alt="" loading="lazy" draggable="false"></figure><b>${m.n}</b><span>${m.s}</span></button>`).join('');
const ends = () => { $('#prev').disabled = rail.scrollLeft < 8; $('#next').disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; };
const go = d => rail.scrollBy({left: d * rail.clientWidth * .7, behavior: calm ? 'auto' : 'smooth'});
$('#prev').onclick = () => go(-1); $('#next').onclick = () => go(1); rail.addEventListener('scroll', ends, {passive: true}); addEventListener('resize', ends);
$$('.filters button').forEach(b => b.onclick = () => { $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.card').forEach(c => { const ok = !b.dataset.f || c.dataset.t === b.dataset.f; c.hidden = !ok; c.style.display = ok ? '' : 'none'; if (ok && !calm) c.animate([{opacity: 0, transform: 'translateX(50px)'}, {opacity: 1, transform: 'none'}], {duration: 600, easing: 'cubic-bezier(.22,.8,.2,1)'}); }); rail.scrollLeft = 0; ends(); });

/* ficha */
const fi = $('#ficha');
rail.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c) return; const m = MODELOS.find(x => x.id === c.dataset.id);
  const im = $('.f-img img'); $('.f-img').classList.toggle('sc', !!m.sc); im.src = `img/${m.id}${m.sc ? '-salon' : ''}.webp`; im.alt = m.n;
  $('#f-n').textContent = m.n; $('.f-txt .d').textContent = m.d; $('.f-txt ul').innerHTML = m.l.map(x => `<li>${x}</li>`).join('');
  $('.f-txt .pill').href = `https://wa.me/${WA}?text=` + encodeURIComponent(`Hola, me interesa el modelo ${m.n}. ¿Me podéis dar información?`);
  const v = $('.v3d'); v.classList.toggle('hide', !m.v3d); v.onclick = () => { fi.close(); model(m.id); $('#tu-casa').scrollIntoView(); }; fi.showModal(); });
$$('dialog').forEach(d => { $('.x', d).onclick = () => d.close(); d.addEventListener('click', e => { if (e.target === d) d.close(); }); });

/* visor 3D + realidad aumentada */
const mv = $('#mv'), load = $('#load'), poses = $('.poses');
const TELAS = [['Crudo','#d9cfc0'],['Piedra','#a39c94'],['Gris perla','#c3c5c8'],['Azul acero','#5d6f84'],['Teja','#a4492c'],['Petróleo','#1f6468'],['Grafito','#3b3a3b']];
let cur = 'roys', tela = 0, T = 2, raf;
$('.sw').innerHTML = TELAS.map((t, i) => `<button aria-label="${t[0]}" aria-pressed="${!i}" style="--k:${t[1]}"><i></i></button>`).join('');
const paint = () => { const m = mv.model?.materials.find(x => x.name === 'Tejido'); if (m) m.pbrMetallicRoughness.setBaseColorFactor(TELAS[tela][1]); };
$$('.sw button').forEach((b, i) => b.onclick = () => { tela = i; $$('.sw button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#tela').textContent = TELAS[i][0]; paint(); });
const cam = t => { if (cur !== 'roys') return; const o = mv.getCameraOrbit(), lift = t > 3; mv.cameraTarget = `0m ${lift ? .70 : .52}m 0m`; mv.cameraOrbit = `${o.theta}rad ${o.phi}rad ${lift ? 4.4 : 3.7}m`; };
const pose = t => { cam(t); cancelAnimationFrame(raf); const a = T, s = performance.now(), D = calm ? 1 : 700 + 500 * Math.abs(t - a);
  const f = n => { const k = clamp((n - s) / D), e = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; T = a + (t - a) * e; mv.currentTime = Math.min(T, 3.999); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
$$('.poses button').forEach((b, i) => b.onclick = () => { $$('.poses button').forEach(x => x.setAttribute('aria-pressed', x === b)); poses.style.setProperty('--i', i); pose(+b.dataset.t); });
function model(id) { if (id === cur && mv.src) return; cur = id; load.textContent = 'Cargando la butaca…'; load.classList.remove('ok'); mv.src = `models/${id}.glb`; mv.alt = `Modelo 3D de la butaca ${id === 'roys' ? 'Roys' : 'Aris'}`;
  mv.cameraTarget = id === 'roys' ? '0m .52m 0m' : '0m .47m 0m'; mv.cameraOrbit = id === 'roys' ? '32deg 78deg 3.7m' : '-30deg 78deg 3.3m';
  $$('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.model === id)); poses.classList.toggle('off', id !== 'roys'); $$('.poses button').forEach(b => b.disabled = id !== 'roys'); }
$$('.tabs button').forEach(b => b.onclick = () => model(b.dataset.model));
mv.addEventListener('load', () => { paint(); if (cur === 'roys') { mv.play(); mv.pause(); T = +$('.poses [aria-pressed=true]').dataset.t; mv.currentTime = Math.min(T, 3.999); cam(T); } load.classList.add('ok'); });
mv.addEventListener('error', () => { load.classList.remove('ok'); load.textContent = location.protocol === 'file:' ? 'El 3D se ve al subir la web a internet (abierta como archivo no carga).' : 'No se ha podido cargar el 3D. Recarga la página.'; });
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); model('roys'); } }, {rootMargin: '900px'}).observe($('#tu-casa'));
$('#ar').onclick = () => { if (mv.canActivateAR) return mv.activateAR();
  const q = qrcode(0, 'M'); q.addData(location.href.split('#')[0] + '#tu-casa'); q.make(); $('.code').innerHTML = q.createSvgTag({cellSize: 4, margin: 0, scalable: true}); $('#qr').showModal(); };

/* texto que se enciende al leer */
const lit = $('.lit'); lit.innerHTML = lit.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' '); const ws = $$('span', lit);

/* entradas */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); const n = $('[data-n]', e.target); if (n && !calm) { const N = +n.dataset.n, s = performance.now(), f = t => { const k = clamp((t - s) / 1400); n.textContent = Math.round(N * (1 - (1 - k) ** 4)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); } } }), {rootMargin: '0px 0px -8%'});
$$('.duo>*,.head>*,dl>div,.taller h2,.telas>div>*,.telas figure,.nums>div,.grid>*,.panel').forEach(el => { el.classList.add('rv'); el.style.transitionDelay = Math.min(3, [...el.parentNode.children].indexOf(el)) * 90 + 'ms'; io.observe(el); });

/* movimiento ligado al scroll, suavizado */
const E = {h: $('.hero'), c: $('.chair'), l: $('.line'), h1: $('h1'), hf: $('.hero-foot'), g: $('.grow figure'), r: $('.recline'), a: $('.pin .a'), b: $('.pin .b'), w1: $('.w1'), w2: $('.w2')};
const par = [[$('.grow figure'), $('.grow img')], [$('.taller figure'), $('.taller img')], [$('.telas figure'), $('.telas img')]];
let y = scrollY, last = scrollY, moved = true;
const top = el => el.getBoundingClientRect().top + scrollY;
let M; const measure = () => { M = {vh: innerHeight, lit: top(lit), lh: lit.offsetHeight, g: top(E.g), r: top(E.r), rh: E.r.offsetHeight, par: par.map(([b]) => [top(b), b.offsetHeight])}; moved = true; };
function frame() {
  const d = scrollY - y; if (Math.abs(d) > .3 || moved) { y = calm ? scrollY : y + d * (moved ? 1 : .16); moved = false; const v = M.vh;
    if (!calm && y < v * 1.8) { const p = clamp(y / (v * .9)); E.c.style.transform = `translateY(${-p * 5}%) scale(${1 + p * .1})`; E.l.style.transform = `translate(${4 - p * 10}%,${6 - p * 16}%) scale(${1 + p * .3})`; E.h1.style.transform = `translateY(${-p * 60}px)`; E.h1.style.opacity = 1 - ease(.25, .7, p); }
    const lp = clamp((y + v * .82 - M.lit) / (M.lh + v * .38)); ws.forEach((w, i) => w.style.opacity = calm ? 1 : .14 + .86 * clamp(lp * (ws.length + 5) - i, 0, 5) / 5);
    if (!calm) { const gp = ease(0, 1, (y + v - M.g) / (v * .8)); E.g.style.setProperty('--c', (1 - gp) * 9 + '%'); E.g.style.setProperty('--r', (1 - gp) * 60 + 'px'); par.forEach(([, i], k) => { const [t, h] = M.par[k]; if (y + v > t && y < t + h) i.style.setProperty('--p', -13 * clamp((y + v - t) / (v + h)) + '%'); }); }
    if (y > M.r - v && y < M.r + M.rh) { const p = clamp((y - M.r) / (M.rh - v)), o = ease(.34, .52, p), q = ease(.46, .68, p);
      E.a.style.opacity = 1 - o; E.a.style.transform = `translateX(${-o * 26}vw) scale(${.94 + .06 * ease(0, .2, p)})`; E.b.style.opacity = q; E.b.style.transform = `translateX(${(1 - q) * 30}vw)`; E.w1.style.opacity = 1 - o; E.w1.style.transform = `translateX(${-o * 20}vw)`; E.w2.style.opacity = q; E.w2.style.transform = `translateX(${(1 - q) * 20}vw)`; }
  }
  requestAnimationFrame(frame);
}
addEventListener('scroll', () => { const s = scrollY; if (Math.abs(s - last) > 6) { nav.classList.toggle('up', s > last && s > 500 && !nav.classList.contains('open')); last = s; } }, {passive: true});
addEventListener('resize', measure); addEventListener('load', measure); document.fonts?.ready.then(measure); new ResizeObserver(measure).observe(document.body);
measure(); ends(); frame();
})();
