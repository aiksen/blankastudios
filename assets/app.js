'use strict';
{
/* ============================================================
   EDITA AQUÍ TUS PROYECTOS
   tipo: categoría para los filtros
   estado: texto corto (En desarrollo, Publicado, Concepto…)
   c1 / c2: colores del fondo de la portada (arriba / abajo)
   motivo: burbujas | topo | imagen (con img:'img/archivo.png') | sol | anillos | lineas | torre | grieta | ola
   enlace: dirección para jugar o ver el proyecto (opcional)
   boton: texto del botón del enlace (opcional, por defecto «Jugar ahora»)
   en: los mismos textos en inglés (tipo, estado, rol, plataforma, desc, boton)
   nota: aviso corto que aparece en la ficha (opcional)
   privado: true para mostrarlo con candado y sin enlace
   destacado: true para que ocupe todo el ancho
   ============================================================ */
const PROYECTOS = [
  {titulo:'Bubble Pop!', año:2026, tipo:'Videojuego arcade', estado:'Versión jugable',
   nota:'Ya puedes jugarlo gratis desde el navegador. Aún no está publicado en App Store ni Google Play.', rol:'Diseño y desarrollo', plataforma:'Navegador, móvil y ordenador',
   desc:'Toca dos burbujas seguidas del mismo color para hacerlas explotar, pero si tocas un color distinto pierdes al instante. Encadena parejas rápidas para multiplicar tus puntos. Tiene modo normal y contrarreloj de 60 segundos, burbujas especiales (arcoíris, reloj, bomba y hielo) que aparecen al subir de nivel, ranking online de jugadores, música, y versión en español e inglés.',
   enlace:'https://aiksen.github.io/bubble-pop-game/',
   en:{tipo:'Arcade game', estado:'Playable version', nota:'You can already play it free in your browser. Not yet published on the App Store or Google Play.', rol:'Design and development', plataforma:'Browser, mobile and desktop', boton:'Play now',
       desc:'Tap two bubbles of the same color in a row to pop them, but tap a different color and you lose instantly. Chain quick pairs to multiply your score. Includes normal mode and a 60-second time attack, special bubbles (rainbow, clock, bomb and ice) that appear as you level up, online player rankings, music, and Spanish and English versions.'},
   c1:'#0b1026', c2:'#ff4d8d', motivo:'burbujas'},
  {titulo:'Calcula Chile', año:2026, tipo:'Herramienta web', estado:'Disponible', rol:'Diseño y desarrollo', plataforma:'Web',
   desc:'Calculadoras de plata para Chile con la UF de hoy: crédito hipotecario, sueldo líquido, finiquito, jubilación e interés compuesto. La UF, la UTM y el dólar se actualizan solos cada mañana con datos del Banco Central y el SII. Sin registro, con fórmulas explicadas y resultados que se pueden compartir con un enlace.',
   enlace:'https://aiksen.github.io/calcula-chile/', boton:'Abrir calculadoras',
   en:{tipo:'Web tool', estado:'Available', rol:'Design and development', plataforma:'Web', boton:'Open calculators',
       desc:'Money calculators for Chile using today\'s UF: mortgage, net salary, severance pay, retirement and compound interest. The UF, UTM and dollar rate update automatically every morning with data from the Central Bank and the SII. No sign-up, formulas explained, and results you can share with a link.'},
   c1:'#bfe3ee', c2:'#8fc8da', motivo:'topo'},
  {titulo:'Catering con Todo', año:2026, tipo:'Sitio web', estado:'Próximamente', rol:'Diseño y desarrollo web', plataforma:'Web',
   desc:'Web de presentación para una empresa de catering de Santiago de Chile que cocina para matrimonios, empresas, cumpleaños y eventos privados. Muestra cómo trabajan, sus trabajos y clientes, y un formulario que prepara la cotización para enviarla por Instagram.',
   privado:true,
   en:{tipo:'Website', estado:'Coming soon', rol:'Web design and development', plataforma:'Web',
       desc:'Showcase website for a catering company in Santiago, Chile, that cooks for weddings, companies, birthdays and private events. It shows how they work, their past events and clients, and a form that prepares a quote to send through Instagram.'},
   c1:'#0d0e10', c2:'#0d0e10', motivo:'imagen', img:'img/catering-con-todo.png'}
];

/* ============================================================ */

const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let uid = 0;

function motif(m, light){
  const L = light, D = '#050506';
  switch(m){
    case 'sol': return `<circle cx="300" cy="180" r="70" fill="${L}"/><circle cx="300" cy="180" r="120" fill="${L}" opacity=".08"/>
      <path d="M0 300 C80 285 160 292 240 280 S360 290 400 284 V500 H0Z" fill="${D}" opacity=".7"/>
      <path d="M0 340 H400 V500 H0Z" fill="${D}"/>
      <path d="M118 339 v-26 l-3-3 v-16 a5 5 0 0 1 10 0 v16 l-3 3 v26Z" fill="${D}"/><circle cx="120" cy="287" r="4.5" fill="${D}"/>
      <path d="M118 341 L0 372 V378 L122 342Z" fill="#000" opacity=".6"/>`;
    case 'ola': return `<circle cx="310" cy="120" r="34" fill="${L}" opacity=".85"/>
      ${[0,1,2,3,4,5].map(i=>`<path d="M0 ${260+i*40} C60 ${240+i*40} 110 ${285+i*40} 170 ${262+i*40} S290 ${240+i*40} 400 ${265+i*40}" stroke="${L}" stroke-opacity="${.55-i*.08}" stroke-width="2" fill="none"/>`).join('')}
      <path d="M70 250 V150 h16 v100Z" fill="${D}"/><path d="M66 150 h24 l-4 -16 h-16Z" fill="${D}"/><path d="M86 142 L240 110 L240 124Z" fill="${L}" opacity=".35"/>`;
    case 'lineas': return `${Array.from({length:14},(_,i)=>`<path d="M200 230 L${-200+i*57} 500" stroke="${L}" stroke-opacity=".35" stroke-width="1.5"/>`).join('')}
      <path d="M0 230 H400 V500 H0Z" fill="${D}" opacity=".55"/><path d="M200 230 L150 500 H250Z" fill="${L}" opacity=".2"/>
      <rect x="190" y="200" width="20" height="30" fill="${L}"/><path d="M0 230 H400" stroke="${L}" stroke-width="2"/>`;
    case 'torre': return `<circle cx="200" cy="160" r="110" fill="${L}" opacity=".25"/>
      <path d="M170 500 V170 l30 -60 l30 60 V500Z" fill="${D}"/><path d="M200 110 l30 60 V500 h-30Z" fill="#000" opacity=".4"/>
      <path d="M40 500 V300 h50 v200Z M300 500 V260 h60 v240Z M110 500 V350 h40 v150Z" fill="${D}" opacity=".85"/>
      ${[0,1,2,3,4,5,6].map(i=>`<circle cx="${60+i*48}" cy="${80+((i*53)%90)}" r="${2+(i%3)}" fill="${L}" opacity=".7"/>`).join('')}`;
    case 'grieta': return `${Array.from({length:22},(_,i)=>`<rect x="0" y="${i*23}" width="400" height="${(i%4)+1}" fill="${L}" opacity="${.05+(i%5)*.04}"/>`).join('')}
      <rect x="60" y="120" width="280" height="200" fill="none" stroke="${L}" stroke-width="2"/>
      <path d="M200 120 L188 180 L214 214 L192 268 L206 320" stroke="${L}" stroke-width="3" fill="none"/>
      <circle cx="320" cy="140" r="6" fill="#e8392b"/>`;
    case 'anillos': return `<circle cx="200" cy="230" r="54" fill="${L}"/><circle cx="214" cy="218" r="54" fill="#000" opacity=".35"/>
      ${[90,130,175].map((r,i)=>`<ellipse cx="200" cy="230" rx="${r*1.5}" ry="${r*.42}" stroke="${L}" stroke-opacity="${.6-i*.15}" stroke-width="2" fill="none" transform="rotate(-14 200 230)"/>`).join('')}
      <circle cx="80" cy="300" r="7" fill="${L}"/><circle cx="330" cy="160" r="4" fill="${L}"/>`;
    case 'imagen': return '';
    case 'topo': {
      const B = '#a8551b', M = '#d6127e', I = '#13242e';
      const en = typeof lang !== 'undefined' && lang === 'en';
      const calc = en
        ? ['Net salary','Severance pay','Mortgage','Retirement','Compound interest']
        : ['Sueldo líquido','Finiquito','Crédito hipotecario','Jubilación','Interés compuesto'];
      const rings = [[320,120,[40,75,110,150,195]],[70,420,[30,60,95,135]]];
      const pill = (x, y, w, t, hot) => `<rect x="${x}" y="${y}" width="${w}" height="36" rx="18" fill="${hot ? M : '#ffffff'}" stroke="${hot ? M : I}" stroke-width="1.5"/>`
        + (hot ? '' : `<circle cx="${x+18}" cy="${y+18}" r="5" fill="${M}"/>`)
        + `<text x="${hot ? x + w/2 : x+31}" y="${y+23}" ${hot ? 'text-anchor="middle"' : ''} font-family="Overpass, Archivo, sans-serif" font-weight="800" font-size="${t.length > 16 ? 13 : 14.5}" fill="${hot ? '#ffffff' : I}">${esc(t)}</text>`;
      return rings.map(([x,y,rs]) => rs.map((r,i) => `<path d="M${x-r} ${y} C${x-r} ${y-r*.8} ${x+r*.7} ${y-r*1.05} ${x+r} ${y-r*.1} S${x+r*.4} ${y+r*.95} ${x-r*.2} ${y+r*.85} S${x-r} ${y+r*.4} ${x-r} ${y}Z" fill="none" stroke="${B}" stroke-opacity="${.5-i*.08}" stroke-width="1.3"/>`).join('')).join('')
        + `<text x="24" y="134" font-family="Overpass, Archivo, sans-serif" font-weight="800" font-size="18" fill="${I}">${en ? 'UF · UTM · dollar' : 'UF · UTM · dólar'}</text>`
        + `<text x="24" y="155" font-family="Overpass, Archivo, sans-serif" font-weight="800" font-size="14" fill="${B}">${en ? 'updated every morning' : 'al día, cada mañana'}</text>`
        + `<path class="ruta" d="M24 170 H376" stroke="${M}" stroke-width="2.5" stroke-dasharray="8 7"/>`
        + pill(24, 184, 170, calc[0]) + pill(206, 184, 170, calc[1])
        + pill(24, 228, 170, calc[2]) + pill(206, 228, 170, calc[3])
        + pill(24, 272, 170, calc[4]) + pill(206, 272, 170, en ? 'Calculate →' : 'Calcular →', true);
    }
    case 'burbujas': {
      const b = [[120,330,70,'#ffd166'],[270,250,52,'#06d6a0'],[205,140,38,'#5ec8ff'],[320,400,34,'#ffffff'],[70,180,26,'#b388ff'],[330,110,20,'#ff9f43'],[160,440,22,'#06d6a0']];
      return b.map(([x,y,r,c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="3"/>
        <path d="M${x-r*.55} ${y-r*.2} a${r*.6} ${r*.6} 0 0 1 ${r*.45} ${-r*.4}" stroke="#fff" stroke-width="${Math.max(3,r*.12)}" stroke-linecap="round" fill="none" opacity=".85"/>`).join('')
        + `<g fill="#fff">${[[240,330],[255,312],[228,350],[262,348]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`;
    }
  }
  return '';
}

/* Solo se aceptan colores #rgb / #rrggbb, para que ningún texto se cuele en el SVG */
const col = v => /^#[0-9a-f]{3,8}$/i.test(v) ? v : '#000000';

function cover(p){
  const id = 'g' + (uid++);
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col(p.c1)}"/><stop offset="1" stop-color="${col(p.c2)}"/></linearGradient></defs>
    <rect width="400" height="500" fill="url(#${id})"/>${p.motivo==='burbujas' ? '' : motif(p.motivo, '#f4ece0')}${p.motivo==='imagen' && /^img\/[\w.-]+$/.test(p.img || '') ? `<image href="${p.img}" x="90" y="130" width="220" height="220" preserveAspectRatio="xMidYMid meet"/>` : ''}</svg>`
    + (p.motivo==='burbujas' ? '<canvas class="bp" aria-label="Minijuego: toca dos burbujas del mismo color"></canvas>' : '');
}


/* Burbujas animadas de Bubble Pop! (mismos colores y dibujo que el juego) */
const bubbles = (() => {
  const COLORS = [
    {main:'#ff4d8d', light:'#ffb3cf', dark:'#a31649', glow:'rgba(255,77,141,.7)'},
    {main:'#06d6a0', light:'#a8ffea', dark:'#036b50', glow:'rgba(6,214,160,.7)'},
    {main:'#ffd166', light:'#fff2cc', dark:'#9e7411', glow:'rgba(255,209,102,.7)'},
    {main:'#3a86ff', light:'#b8d4ff', dark:'#14428c', glow:'rgba(58,134,255,.7)'},
    {main:'#9b5de5', light:'#e2c7ff', dark:'#4f1e8a', glow:'rgba(155,93,229,.7)'},
    {main:'#ff7b00', light:'#ffd4ab', dark:'#8f4300', glow:'rgba(255,123,0,.7)'}
  ];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scenes = new Set();
  let last = 0, running = false;

  function make(cv){
    const S = {cv, ctx:cv.getContext('2d'), w:1, h:1, list:[], parts:[], waves:[], texts:[], sel:null, bad:null, badT:0, timer:1.5, queue:[], visible:true};
    const size = () => {
      const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
      if(!r.width) return;
      S.w = r.width; S.h = r.height; cv.width = r.width*d; cv.height = r.height*d;
      S.ctx.setTransform(d,0,0,d,0,0);
      if(still) draw(S);
    };
    S.ro = new ResizeObserver(size); S.ro.observe(cv);
    S.io = new IntersectionObserver(es => { S.visible = es[0].isIntersecting; }); S.io.observe(cv);
    cv.addEventListener('click', e => tap(S, e));
    size();
    return S;
  }

  function pairs(S){ return Math.max(3, Math.min(6, Math.round(S.w*S.h/70000))); }

  function spawn(S, color){
    const base = Math.min(S.w, S.h);
    const radius = Math.max(18, base*(.07 + Math.random()*.05));
    let x = 0, y = 0;
    for(let i=0;i<30;i++){
      x = radius + Math.random()*Math.max(1, S.w - radius*2);
      y = radius + Math.random()*Math.max(1, S.h - radius*2);
      if(!S.list.some(o => Math.hypot(o.x-x, o.y-y) < o.r + radius + 12)) break;
    }
    const a = Math.random()*Math.PI*2, sp = 14 + Math.random()*20;
    S.list.push({x, y, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, r:radius, scale:still?1:.1, grow:-Math.random()*.6, color, ph:Math.random()*6.3, ws:2.5+Math.random()*2});
  }
  function spawnPair(S){
    const used = S.list.map(b => b.color);
    const free = COLORS.filter(c => !used.includes(c));
    const pool = free.length ? free : COLORS;
    const c = pool[Math.floor(Math.random()*pool.length)];
    spawn(S, c); spawn(S, c);
  }

  function pop(S, b, label){
    const i = S.list.indexOf(b); if(i < 0) return;
    S.list.splice(i, 1);
    if(S.sel === b) S.sel = null;
    S.waves.push({x:b.x, y:b.y, r:b.r*.5, max:b.r*2.3, a:.9, c:b.color.light});
    for(let k=0;k<12;k++){
      const an = Math.PI*2*k/12 + (Math.random()-.5)*.3, sp = 90 + Math.random()*190;
      S.parts.push({x:b.x, y:b.y, vx:Math.cos(an)*sp, vy:Math.sin(an)*sp, r:3+Math.random()*5, c:k%2 ? b.color.light : b.color.main, life:.45+Math.random()*.25});
    }
    if(label) S.texts.push({x:b.x, y:b.y-8, life:.9, t:label});
  }

  function tap(S, e){
    const r = S.cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const hit = S.list.slice().reverse().find(b => Math.hypot(b.x-x, b.y-y) < b.r*b.scale + 6);
    if(!hit) return;
    e.bpHit = true;
    if(!S.sel){ S.sel = hit; S.timer = Math.max(S.timer, 3); }
    else if(S.sel === hit){ S.sel = null; }
    else if(S.sel.color === hit.color){ const a = S.sel; pop(S, a, null); pop(S, hit, 'POP!'); }
    else { S.bad = [S.sel, hit]; S.badT = .6; S.sel = null; }
    if(still){ step(S, 0); draw(S); }
  }

  function step(S, dt){
    while(S.list.length < pairs(S)*2) spawnPair(S);
    for(const b of S.list){
      b.grow += dt;
      if(b.grow > 0) b.scale += (1 - b.scale)*Math.min(1, dt*5);
      b.ph += b.ws*dt; b.x += b.vx*dt; b.y += b.vy*dt;
      if(b.x < b.r){ b.x = b.r; b.vx = Math.abs(b.vx); }
      if(b.x > S.w-b.r){ b.x = S.w-b.r; b.vx = -Math.abs(b.vx); }
      if(b.y < b.r){ b.y = b.r; b.vy = Math.abs(b.vy); }
      if(b.y > S.h-b.r){ b.y = S.h-b.r; b.vy = -Math.abs(b.vy); }
    }
    for(let i=S.queue.length-1;i>=0;i--){ const q = S.queue[i]; q.d -= dt; if(q.d <= 0){ pop(S, q.b, null); S.queue.splice(i,1); } }
    if(S.badT > 0){ S.badT -= dt; if(S.badT <= 0) S.bad = null; }
    S.timer -= dt;
    if(S.timer <= 0 && !S.queue.length && !S.sel){
      S.timer = 1.4 + Math.random()*2.8;
      const ready = S.list.filter(b => b.scale > .95);
      const f = ready[Math.floor(Math.random()*ready.length)];
      if(f){ const s2 = ready.find(o => o !== f && o.color === f.color); pop(S, f, null); if(s2) S.queue.push({b:s2, d:.16+Math.random()*.1}); }
    }
    for(let i=S.parts.length-1;i>=0;i--){ const p = S.parts[i]; p.x += p.vx*dt; p.y += p.vy*dt; p.vx *= .94; p.vy *= .94; p.life -= dt; if(p.life <= 0) S.parts.splice(i,1); }
    for(let i=S.waves.length-1;i>=0;i--){ const w = S.waves[i]; w.r += (w.max-w.r)*10*dt; w.a -= 2.4*dt; if(w.a <= 0) S.waves.splice(i,1); }
    for(let i=S.texts.length-1;i>=0;i--){ const t = S.texts[i]; t.y -= 65*dt; t.life -= dt; if(t.life <= 0) S.texts.splice(i,1); }
  }

  function draw(S){
    const c = S.ctx, now = performance.now();
    c.clearRect(0, 0, S.w, S.h);
    for(const b of S.list){
      const sel = S.sel === b, bad = S.bad && S.bad.includes(b);
      const pulse = (sel || bad) ? 1.14 + Math.sin(now*.016)*.06 : 1;
      const r = b.r*b.scale*pulse;
      if(r < .5) continue;
      const wx = 1 + Math.sin(b.ph)*.03, wy = 1 - Math.sin(b.ph)*.03;
      const sx = bad ? Math.sin(now*.06)*4 : 0;
      c.save(); c.translate(b.x + sx, b.y);
      if(bad){ c.beginPath(); c.arc(0,0,r+11,0,7); c.strokeStyle = '#ff3b5c'; c.lineWidth = 4.5; c.stroke(); c.shadowColor = '#ff3b5c'; c.shadowBlur = 26; }
      else if(sel){ c.save(); c.rotate(now*.003); c.beginPath(); c.arc(0,0,r+9,0,7); c.strokeStyle = '#fff'; c.lineWidth = 3.5; c.setLineDash([8,6]); c.stroke(); c.restore(); c.shadowColor = '#fff'; c.shadowBlur = 22; }
      else { c.shadowColor = b.color.glow; c.shadowBlur = 12; }
      c.scale(wx, wy);
      const g = c.createRadialGradient(-r*.32, -r*.35, r*.1, 0, 0, r);
      g.addColorStop(0, b.color.light); g.addColorStop(.55, b.color.main); g.addColorStop(1, b.color.dark);
      c.beginPath(); c.arc(0,0,r,0,7); c.fillStyle = g; c.fill();
      c.lineWidth = sel ? 3 : 2; c.strokeStyle = sel ? '#fff' : 'rgba(255,255,255,.55)'; c.stroke();
      c.shadowBlur = 0;
      c.rotate(-Math.PI/4);
      c.beginPath(); c.ellipse(0, -r*.52, r*.36, r*.16, 0, 0, 7); c.fillStyle = 'rgba(255,255,255,.65)'; c.fill();
      c.beginPath(); c.arc(r*.34, -r*.35, r*.09, 0, 7); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill();
      c.restore();
    }
    for(const w of S.waves){ c.globalAlpha = Math.max(0, w.a); c.beginPath(); c.arc(w.x, w.y, w.r, 0, 7); c.strokeStyle = w.c; c.lineWidth = 3; c.stroke(); }
    for(const p of S.parts){ c.globalAlpha = Math.max(0, p.life/.6); c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fillStyle = p.c; c.fill(); }
    c.font = '700 22px Fredoka, Archivo, sans-serif'; c.textAlign = 'center'; c.lineJoin = 'round';
    for(const t of S.texts){ c.globalAlpha = Math.min(1, t.life*1.8); c.lineWidth = 5; c.strokeStyle = '#0b1026'; c.strokeText(t.t, t.x, t.y); c.fillStyle = '#fff'; c.fillText(t.t, t.x, t.y); }
    c.globalAlpha = 1;
  }

  function loop(t){
    const dt = Math.min(.05, (t - last)/1000 || 0); last = t;
    for(const S of scenes){
      if(!S.cv.isConnected){ S.ro.disconnect(); S.io.disconnect(); scenes.delete(S); continue; }
      if(S.visible && S.w > 1){ step(S, dt); draw(S); }
    }
    if(scenes.size) requestAnimationFrame(loop); else running = false;
  }

  return { scan(){
    document.querySelectorAll('canvas.bp:not([data-on])').forEach(cv => {
      cv.dataset.on = '1';
      const S = make(cv); scenes.add(S);
      if(still){ step(S, 0); for(const b of S.list) b.scale = 1; draw(S); }
    });
    if(!still && scenes.size && !running){ running = true; last = performance.now(); requestAnimationFrame(loop); }
  }};
})();

/* Textos fijos de la página en los dos idiomas */
const TXT = {
  es:{nProy:'Proyectos', nCon:'Contacto', idioma:'Idioma', inicio:'Blanka Studios, inicio',
    heroP:'Creamos juegos para móviles y soluciones digitales para tu negocio. Tú traes la idea, nosotros le damos vida.',
    verProy:'Ver proyectos', proyP:'Nuestro trabajo. Pulsa un proyecto para ver la ficha completa.',
    nota:'Para añadir más proyectos, edita la lista PROYECTOS en assets/app.js.', filtrar:'Filtrar por tipo', todos:'Todos',
    conH:'Hablemos.', volver:'Volver a proyectos', chile:'Hecho en Chile', cerrar:'Cerrar',
    tipo:'Tipo', año:'Año', estado:'Estado', rol:'Rol', formato:'Formato', jugar:'Jugar ahora',
    juego:'Minijuego: toca dos burbujas del mismo color', privado:'Nuevo proyecto en desarrollo', privadoNota:'Nuevo proyecto en desarrollo. Muy pronto podrás verlo.', titulo:'Blanka Studios'},
  en:{nProy:'Projects', nCon:'Contact', idioma:'Language', inicio:'Blanka Studios, home',
    heroP:'We make mobile games and digital solutions for your business. You bring the idea, we bring it to life.',
    verProy:'See projects', proyP:'Our work. Tap a project to see the full details.',
    nota:'To add more projects, edit the PROYECTOS list in assets/app.js.', filtrar:'Filter by type', todos:'All',
    conH:'Let\'s talk.', volver:'Back to projects', chile:'Made in Chile', cerrar:'Close',
    tipo:'Type', año:'Year', estado:'Status', rol:'Role', formato:'Format', jugar:'Play now',
    juego:'Mini game: tap two bubbles of the same color', privado:'New project in development', privadoNota:'New project in development. Coming soon.', titulo:'Blanka Studios'}
};
let lang = 'es';
try { if(localStorage.getItem('bk-lang') === 'en') lang = 'en'; } catch(e) {}
const t = k => TXT[lang][k] ?? TXT.es[k];
const f = (o, k) => (lang !== 'es' && o.en && o.en[k]) || o[k];

const grid = document.getElementById('grid');
const filters = document.getElementById('filters');
let actual = 'Todos';
let abierto = null;

function render(){
  grid.innerHTML = PROYECTOS.map((p,i) => ({p,i})).filter(({p}) => actual==='Todos' || p.tipo===actual).map(({p,i}) =>
    `<button class="card${p.destacado && actual==='Todos' ? ' big':''}" data-i="${i}" aria-label="${esc(p.titulo)}, ${esc(f(p,'tipo'))}, ${esc(p.año)}">
      <div class="art">${cover(p)}${p.privado ? `<span class="lock" title="${esc(t('privado'))}">${LOCK}</span>` : ''}</div>
      <div class="meta"><h3>${esc(p.titulo)}</h3><small><span>${esc(f(p,'tipo'))} · ${esc(p.año)}</span><span class="st">${esc(f(p,'estado'))}</span></small></div>
    </button>`).join('');
  grid.querySelectorAll('canvas.bp').forEach(c => c.setAttribute('aria-label', t('juego')));
}

function renderFilters(){
  const tipos = ['Todos', ...new Set(PROYECTOS.map(p => p.tipo))];
  filters.hidden = PROYECTOS.length < 4 || tipos.length < 3;
  filters.innerHTML = tipos.map(x => {
    const lbl = x === 'Todos' ? t('todos') : f(PROYECTOS.find(p => p.tipo === x), 'tipo');
    return `<button type="button" aria-pressed="${x===actual}" data-t="${esc(x)}">${esc(lbl)}</button>`;
  }).join('');
}

filters.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  actual = b.dataset.t; renderFilters(); render(); bubbles.scan();
});

const dlg = document.getElementById('dlg');
function fillDialog(p, fresh){
  if(fresh){ document.getElementById('d-art').innerHTML = cover(p); }
  document.getElementById('d-title').textContent = p.titulo;
  document.getElementById('d-desc').textContent = f(p,'desc');
  document.getElementById('d-meta').innerHTML = [['tipo',f(p,'tipo')],['año',p.año],['estado',f(p,'estado')],['rol',f(p,'rol')],['formato',f(p,'plataforma')]]
    .filter(r => r[1]).map(([k,v]) => `<dt>${esc(t(k))}</dt><dd>${esc(v)}</dd>`).join('');
  const lk = document.getElementById('d-link');
  const ok = !p.privado && typeof p.enlace === 'string' && /^https:\/\//.test(p.enlace);
  const info = document.getElementById('d-nota');
  info.hidden = !p.nota; info.lastChild.textContent = ' ' + (f(p,'nota') || '');
  const nota = document.getElementById('d-priv');
  nota.hidden = !p.privado; nota.lastChild.textContent = ' ' + t('privadoNota');
  lk.hidden = !ok; lk.href = ok ? p.enlace : '#';
  document.getElementById('d-link-t').textContent = f(p,'boton') || t('jugar');
  dlg.querySelectorAll('canvas.bp').forEach(c => c.setAttribute('aria-label', t('juego')));
}
grid.addEventListener('click', e => {
  if(e.bpHit) return;
  const c = e.target.closest('.card'); if(!c) return;
  abierto = PROYECTOS[+c.dataset.i];
  fillDialog(abierto, true);
  dlg.showModal();
  dlg.scrollTop = 0;
  try { history.pushState({ficha:1}, ''); pushed = true; } catch(e) {}
  bubbles.scan();
});
document.getElementById('dlg-x').addEventListener('click', () => dlg.close());
document.getElementById('d-close').addEventListener('click', () => dlg.close());
/* El botón Atrás del móvil también cierra la ficha */
let pushed = false;
dlg.addEventListener('close', () => { if(pushed){ pushed = false; try { history.back(); } catch(e) {} } });
addEventListener('popstate', () => { if(dlg.open){ pushed = false; dlg.close(); } });
dlg.addEventListener('click', e => { if(e.target === dlg) dlg.close(); });

function setLang(l){
  lang = l;
  try { localStorage.setItem('bk-lang', l); } catch(e) {}
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  document.querySelectorAll('.lang button[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  document.getElementById('lang-cur').textContent = l.toUpperCase();
  renderFilters(); render(); bubbles.scan();
  if(abierto && dlg.open) fillDialog(abierto, false);
}
const langEl = document.getElementById('lang'), langBtn = document.getElementById('lang-btn');
const openLang = o => { langEl.classList.toggle('open', o); langBtn.setAttribute('aria-expanded', o); };
langBtn.addEventListener('click', () => openLang(!langEl.classList.contains('open')));
langEl.addEventListener('click', e => {
  const b = e.target.closest('button[data-lang]'); if(!b) return;
  if(b.dataset.lang !== lang) setLang(b.dataset.lang);
  openLang(false); langBtn.focus();
});
document.addEventListener('click', e => { if(!langEl.contains(e.target)) openLang(false); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && langEl.classList.contains('open')){ openLang(false); langBtn.focus(); } });

document.getElementById('yr').textContent = new Date().getFullYear();
setLang(lang);
}
