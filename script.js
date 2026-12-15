'use strict';
/* ===== ANTESSALA · script =====
   O conteúdo (lista ITEMS) fica em content.js.
   Aqui: 2) CENAS (canvas)  3) PÁGINAS  4) ÁUDIO */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 2) CENAS ---------- */
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

function glow(x, px, py, r, col){
  const g = x.createRadialGradient(px, py, 0, px, py, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
}

function draw(c, s, t = 0){
  const x = c.getContext('2d'), w = c.width, h = c.height, R = rng(s.seed), hz = h * .62;
  const g = x.createLinearGradient(0, 0, 0, h);
  [0, .6, 1].forEach((p, i) => g.addColorStop(p, s.sky[i]));
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for(let i = 0; i < 9; i++){ // nuvens à deriva
    const cx = ((R() * 1.4 + t * 1e-5 * (.3 + R())) % 1.4 - .2) * w, cy = R() * h * .5, r = (.08 + R() * .16) * w;
    glow(x, cx, cy, r, 'rgba(255,255,255,.55)');
  }
  x.lineWidth = Math.max(1, w / 600);
  const K = {
    field(){
      x.fillStyle = s.gnd; x.fillRect(0, hz, w, h - hz);
      x.strokeStyle = 'rgba(255,255,255,.28)';
      for(let i = 0; i < 160; i++){
        const px = R() * w, py = hz + R() * (h - hz), l = (py - hz) / (h - hz) * h * .09 + 4, sw = Math.sin(t * .0012 + i) * l * .25;
        x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + sw * .4, py - l * .5, px + sw, py - l); x.stroke();
      }
      const lx = w * .72, ly = hz - h * .22;
      x.fillStyle = 'rgba(20,20,50,.85)'; x.fillRect(lx, ly, Math.max(2, w * .005), h * .24);
      glow(x, lx, ly, h * .13, `rgba(255,240,200,${.8 + .2 * Math.sin(t * .003) * Math.sin(t * .0071)})`);
    },
    hall(){
      const m = w / 2;
      x.fillStyle = s.gnd; x.beginPath(); x.moveTo(0, h); x.lineTo(w, h); x.lineTo(m, hz); x.fill();
      x.fillStyle = 'rgba(13,15,34,.25)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(m, hz); x.fill();
      x.fillStyle = 'rgba(255,255,255,.12)';
      x.beginPath(); x.moveTo(0, 0); x.lineTo(0, h); x.lineTo(m, hz); x.fill();
      x.beginPath(); x.moveTo(w, 0); x.lineTo(w, h); x.lineTo(m, hz); x.fill();
      for(let k = 0; k < 10; k++){
        const f = Math.pow(.78, k), fw = w * .9 * f, fh = h * .9 * f;
        x.strokeStyle = `rgba(255,255,255,${.1 + .5 * f})`; x.strokeRect(m - fw / 2, hz - fh * .62, fw, fh);
      }
      glow(x, m, hz - h * .02, h * (.09 + .01 * Math.sin(t * .002)), 'rgba(255,255,255,.95)');
    },
    pool(){
      x.fillStyle = s.gnd; x.fillRect(0, hz, w, h - hz);
      x.strokeStyle = 'rgba(255,255,255,.4)';
      for(let i = -10; i <= 10; i++){ x.beginPath(); x.moveTo(w / 2, hz); x.lineTo(w / 2 + i * w * .12, h); x.stroke(); }
      for(let k = 1; k <= 12; k++){ const y = hz + (h - hz) * Math.pow(k / 12, 2); x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
      for(let i = 0; i < 5; i++){ x.beginPath(); x.arc(w * (.1 + i * .2), hz, w * .07, Math.PI, 0); x.stroke(); }
      const p = (t * 2e-4) % 1; x.strokeStyle = `rgba(255,255,255,${.6 * (1 - p)})`;
      x.beginPath(); x.ellipse(w / 2, hz + (h - hz) * .55, w * .25 * p + 4, h * .04 * p + 2, 0, 0, 7); x.stroke();
    },
    stairs(){
      for(let i = 0; i < 14; i++){
        const sw = w * (.62 - i * .035), sy = h * .95 - i * h * .052;
        x.fillStyle = `rgba(255,255,255,${.14 + i * .03})`; x.fillRect(w / 2 - sw / 2, sy, sw, h * .05);
        x.fillStyle = 'rgba(13,15,34,.18)'; x.fillRect(w / 2 - sw / 2, sy + h * .04, sw, h * .01);
      }
      glow(x, w / 2, h * .2, h * (.22 + .02 * Math.sin(t * .0018)), 'rgba(255,255,255,.95)');
    },
    moon(){
      const mx = w / 2, my = hz - h * .14, r = w * .11;
      glow(x, mx, my, r * 3, 'rgba(255,245,230,.45)');
      x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(mx, my, r, 0, 7); x.fill();
      x.fillStyle = s.gnd; x.fillRect(0, hz, w, h - hz);
      for(let i = 0; i < 22; i++){
        const y = hz + i * (h - hz) / 22, wv = Math.sin(t * .002 + i) * w * .01, ww = r * 2 * (1 - i / 30);
        x.fillStyle = 'rgba(255,250,240,.35)'; x.fillRect(mx - ww / 2 + wv, y, ww, (h - hz) / 44);
      }
    },
    window(){
      x.fillStyle = s.gnd; x.fillRect(0, 0, w, h);
      const fw = w * .42, fh = h * .6, fx = (w - fw) / 2, fy = h * .12;
      x.save(); x.beginPath(); x.rect(fx, fy, fw, fh); x.clip();
      const g2 = x.createLinearGradient(0, fy, 0, fy + fh); g2.addColorStop(0, s.sky[0]); g2.addColorStop(1, s.sky[2]);
      x.fillStyle = g2; x.fillRect(fx, fy, fw, fh);
      for(let i = 0; i < 5; i++) glow(x, fx + ((R() + t * 2e-5) % 1) * fw, fy + R() * fh * .6, fw * .3, 'rgba(255,255,255,.6)');
      x.restore();
      x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth *= 2; x.strokeRect(fx, fy, fw, fh);
      x.beginPath(); x.moveTo(w / 2, fy); x.lineTo(w / 2, fy + fh); x.moveTo(fx, fy + fh / 2); x.lineTo(fx + fw, fy + fh / 2); x.stroke();
      const sw = Math.sin(t * .0009) * w * .02; x.fillStyle = 'rgba(255,255,255,.35)';
      x.beginPath(); x.moveTo(fx - w * .04, 0); x.lineTo(fx + fw * .3 + sw, 0); x.quadraticCurveTo(fx + fw * .1 + sw, fh * .6, fx + fw * .25 - sw, fy + fh * 1.05); x.lineTo(fx - w * .04, fy + fh * 1.05); x.fill();
      x.beginPath(); x.moveTo(fx + fw + w * .04, 0); x.lineTo(fx + fw * .7 - sw, 0); x.quadraticCurveTo(fx + fw * .9 - sw, fh * .6, fx + fw * .75 + sw, fy + fh * 1.05); x.lineTo(fx + fw + w * .04, fy + fh * 1.05); x.fill();
      x.fillStyle = 'rgba(255,250,240,.18)'; x.beginPath(); x.moveTo(fx, fy + fh); x.lineTo(fx + fw, fy + fh); x.lineTo(w * .85, h); x.lineTo(w * .15, h); x.fill();
    },
    balloons(){
      x.fillStyle = s.gnd; x.fillRect(0, hz, w, h - hz);
      const cols = ['#f2b8d0', '#9fc3e8', '#ffffff', '#d9c8f5'];
      for(let i = 0; i < 14; i++){
        const bx = R() * w, by = h * (1.1 - ((R() + t * 1.5e-5 * (.5 + R())) % 1.2)), r = w * (.03 + R() * .03);
        x.strokeStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.moveTo(bx, by + r * 1.2); x.quadraticCurveTo(bx + Math.sin(t * .001 + i) * r, by + r * 3, bx, by + r * 5); x.stroke();
        x.fillStyle = cols[i % 4]; x.globalAlpha = .85; x.beginPath(); x.ellipse(bx, by, r, r * 1.2, 0, 0, 7); x.fill(); x.globalAlpha = 1;
      }
    },
    door(){
      x.fillStyle = s.gnd; x.fillRect(0, hz, w, h - hz);
      const dw = w * .05, dh = h * .16, m = w / 2;
      x.fillStyle = 'rgba(255,250,240,.14)'; x.beginPath();
      x.moveTo(m - dw / 2, hz); x.lineTo(m + dw / 2, hz); x.lineTo(w * .75, h); x.lineTo(w * .25, h); x.fill();
      glow(x, m, hz - dh / 2, h * .16, 'rgba(255,250,240,.8)');
      x.fillStyle = '#fffaf4'; x.fillRect(m - dw / 2, hz - dh, dw, dh);
    }
  };
  K[s.kind]();
  if(s.dust){ // partículas de poeira no ar
    x.fillStyle = 'rgba(255,255,255,.7)';
    for(let i = 0; i < 40; i++){ const px = R() * w + Math.sin(t * 3e-4 + i) * 20, py = ((R() * h - t * (.01 + R() * .02)) % h + h) % h; x.fillRect(px, py, 2, 2); }
  }
}

function size(c){
  const d = Math.min(devicePixelRatio || 1, 1.5), r = c.getBoundingClientRect();
  c.width = Math.max(2, r.width * d | 0); c.height = Math.max(2, r.height * d | 0);
}
function paint(c, s){ size(c); c._s = s; draw(c, s, 0); }

let stop = () => {};
function loop(c, s){ // animação contínua de uma tela só (início ou detalhe)
  stop(); if(RM){ draw(c, s, 0); return; }
  let on = true, last = 0; const f = t => { if(on){ if(t - last > 33){ last = t; draw(c, s, t); } requestAnimationFrame(f); } };
  requestAnimationFrame(f); stop = () => { on = false; };
}
function hover(c, s){ // cartões animam só com o cursor em cima
  let on = false; const f = t => { if(on){ draw(c, s, t); requestAnimationFrame(f); } };
  c.addEventListener('pointerenter', e => { if(!RM && e.pointerType === 'mouse'){ on = true; requestAnimationFrame(f); } });
  c.addEventListener('pointerleave', () => { on = false; });
}

/* ---------- 3) PÁGINAS ---------- */
const win = (t, body, close = '#/') => `<div class="tb"><span class="ti">${esc(t)}</span><span class="tbb"><a href="${close}" aria-label="Fechar">×</a></span></div><div class="wb">${body}</div>`;
const fmt = s => { s |= 0; return [s / 3600 | 0, s / 60 % 60 | 0, s % 60].map(n => String(n).padStart(2, '0')).join(':'); };
const MES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const stamp = i => `${MES[i.seed % 12]} ${String(i.seed * 7 % 28 + 1).padStart(2, '0')} ${1993 + i.seed % 9}`;
const U = p => (window.MEDIA && MEDIA[p]) || p;
const IMG = i => `<img src="${U(i.cat === 'videos' ? i.poster : i.src)}" alt="${esc(i.title)}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`;
const media = (i, list) => (i.yt && !(list && i.poster)) ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(i.yt)}" title="${esc(i.title)}" loading="lazy" allowfullscreen allow="encrypted-media; picture-in-picture"></iframe>` : i.src
  ? (i.cat !== 'videos' || (list && i.poster) ? IMG(i) : `<video src="${U(i.src)}${/^data:/.test(U(i.src)) ? '' : '#t=3'}" ${i.poster ? `poster="${U(i.poster)}"` : ''} controls playsinline loop preload="metadata"></video>`)
  : '<canvas aria-hidden="true"></canvas>';
const tag = i => i.cat === 'videos' ? `<span class="osd play">▶ PLAY</span><span class="osd tc" data-tc>00:00:00</span><span class="osd date">${stamp(i)}</span><span class="osd sp">SP</span><i class="track" aria-hidden="true"></i>` : '';
const card = i => `<a class="card ${i.cat === 'videos' ? 'vhs' : ''}" href="#/item/${i.id}"><div class="frame">${media(i, true)}${tag(i)}</div><div class="cap"><b>${esc(i.title)}</b><small>${esc(i.sub)}</small></div></a>`;
const place = i => `<article class="place"><a class="frame" href="#/item/${i.id}" aria-label="${esc(i.title)}">${media(i)}</a><div><h3>${esc(i.title)}</h3><p>${esc(i.text.split('\n')[0])}</p><a class="more" href="#/item/${i.id}">Visitar este lugar</a></div></article>`;

function fill(sel, cat, tpl){
  const el = $(sel), L = ITEMS.filter(i => i.cat === cat);
  if(!el.dataset.b){
    el.innerHTML = L.map(tpl).join(''); el.dataset.b = 1;
    $$('canvas', el).forEach((c, k) => { c._s = L.filter(i => !i.src && !i.yt)[k]; hover(c, c._s); });
  }
  $$('canvas', el).forEach(c => paint(c, c._s));
}

function detail(id){
  const i = ITEMS.find(v => v.id === id); if(!i){ location.hash = '#/'; return; }
  const L = ITEMS.filter(v => v.cat === i.cat), k = L.indexOf(i);
  const p = L[(k + L.length - 1) % L.length], n = L[(k + 1) % L.length];
  $('#item').innerHTML = win(i.title, `<div class="detail"><a class="back" href="#/${i.cat}">« Voltar</a>
    <div class="frame ${i.cat === 'videos' ? 'vhs' : ''}">${media(i)}${tag(i)}</div>
    <h2>${esc(i.title)}</h2><p class="sub">${esc(i.sub)}</p>${i.credit ? `<p class="credit">${i.link ? `<a href="${esc(i.link)}" target="_blank" rel="noopener">${esc(i.credit)}</a>` : esc(i.credit)}</p>` : ''}${i.text.split('\n').map(t => `<p>${esc(t)}</p>`).join('')}
    <nav class="pn" aria-label="Outros"><a href="#/item/${p.id}">Anterior: ${esc(p.title)}</a><a href="#/item/${n.id}">Próximo: ${esc(n.title)}</a></nav></div>`, '#/' + i.cat);
  const c = $('#item canvas'); if(c){ size(c); c._s = i; loop(c, i); }
  document.title = i.title + ' · Antessala';
}

const VIEWS = ['home', 'galeria', 'videos', 'lugares', 'item', 'quarto', 'sala'];
function quarto(){
  found('quarto');
  let n = 1; try{ n = +localStorage.getItem('as_v') || 1; }catch(e){}
  const m = HOUR < 5 ? 'São altas horas. Foi você quem deixou a luz acesa.' : HOUR < 12 ? 'É de manhã, mas a janela mostra o fim de tarde.' : HOUR < 18 ? 'A tarde nunca termina neste cômodo.' : 'A noite aqui é mais clara do que lá fora.';
  $('#quarto').innerHTML = win('quarto.exe', `<div class="detail"><h2>O quarto</h2><p class="sub">Você encontrou o que não estava no menu.</p><div class="frame"><canvas aria-hidden="true"></canvas></div><p>${m}</p><p>Esta é a sua visita número ${n}. A cama está arrumada do jeito que você deixou, e você não lembra de ter deixado.</p><p>No canto há um espelho. Ele só responde ao nome que tem.</p><p><a class="more" href="#/">Acordar</a></p></div>`);
  const c = $('#quarto canvas'), s = { kind:'window', seed:9, sky:SKY.ocaso, gnd:'#6f6aa8' };
  size(c); c._s = s; loop(c, s); document.title = 'O quarto · Antessala';
}
const HOUR = new Date().getHours(), NIGHT = HOUR < 5 || HOUR >= 20;
const HERO = { kind:'field', seed:7, dust:true, sky: NIGHT ? SKY.noite : HOUR >= 17 ? ['#a9b4ee', '#f5c3dc', '#ffe2c8'] : ['#86b6f2', '#cfe3fb', '#f8dcec'], gnd: NIGHT ? '#34407f' : HOUR >= 17 ? '#b49ad8' : '#a6cfb0' };
if(NIGHT) document.body.classList.add('noite');

function show(name, arg){
  const v = VIEWS.includes(name) ? name : 'home';
  VIEWS.forEach(n => { $('#' + n).hidden = n !== v; });
  stop(); document.title = 'Antessala';
  if(v === 'galeria') fill('#galGrid', 'galeria', card);
  if(v === 'videos') fill('#vidGrid', 'videos', card);
  if(v === 'lugares') fill('#placeList', 'lugares', place);
  if(v === 'item') detail(arg);
  if(v === 'quarto') quarto();
  if(v === 'sala') sala(arg);
  $$('#nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.n === (v === 'item' ? (ITEMS.find(i => i.id === arg) || {}).cat : v)));
  $('#menu').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false');
  scrollTo(0, 0); $('#main').focus({ preventScroll:true }); taskLabel(v); document.body.dataset.v = v;
}

let rt;
function route(first){
  const [n, a] = location.hash.replace(/^#\/?/, '').split('/');
  const swap = () => { show(n || 'home', a); $('#main').classList.remove('out'); };
  if(first || RM){ clearTimeout(rt); swap(); return; }
  $('#main').classList.add('out'); clearTimeout(rt); rt = setTimeout(swap, 420); sfx();
}
addEventListener('hashchange', () => route());

let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => $$('canvas').forEach(c => { if(c._s && c.offsetParent){ size(c); draw(c, c._s, 0); } }), 150); });

$('#burger').onclick = e => {
  const o = $('#menu').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o);
};

const WHISPERS = ['A luz do corredor está acesa de novo.', 'Alguém deixou a porta aberta para você.', 'Esse céu é de uma tarde que você já viveu.', 'Não olhe para trás. Não tem ninguém. Ainda.', 'Você lembra o caminho? Ninguém lembra.', 'Está tudo no lugar. Isso é o estranho.'];
(function whisper(i = 0){
  const el = $('#whisper'); el.textContent = WHISPERS[i % WHISPERS.length];
  if(RM) return;
  el.style.opacity = 1;
  setTimeout(() => { el.style.opacity = 0; setTimeout(() => whisper(i + 1), 1500); }, 5500);
})();
let realTitle = document.title;
document.addEventListener('visibilitychange', () => { if(document.hidden){ realTitle = document.title; document.title = 'Ainda está aí?'; } else document.title = realTitle; });

/* ---------- 4) ÁUDIO: caixa de música em fita velha (gerada no navegador) ----------
   Para música própria, coloque assets/audio/ambiente.mp3 (ou ambiente.mp3 na raiz): ele toca no lugar do som gerado. */
let tr = null;
(async () => { for(const u of ['assets/audio/ambiente.mp3', 'ambiente.mp3']){ try{ const r = await fetch(u, { method:'HEAD' }); if(r.ok){ tr = new Audio(u); tr.loop = true; tr.preload = 'auto'; break; } }catch(e){} } })();
let AC, master, bus, musicOn = false, sfxOn = true, vol = .5, seq = null, step = 0, nextT = 0;
const mhz = n => 440 * Math.pow(2, (n - 69) / 12);
function ac(){
  if(!AC){
    AC = new (window.AudioContext || window.webkitAudioContext)();
    master = AC.createGain(); master.gain.value = 0; master.connect(AC.destination);
    bus = AC.createGain();
    const wow = AC.createDelay(.1); wow.delayTime.value = .02; // fita gasta: o tom "boia" devagar
    [[.55, .0016], [5.3, .0003]].forEach(([f, d]) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.value = d; o.connect(g); g.connect(wow.delayTime); o.start(); });
    const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400;
    bus.connect(wow); wow.connect(lp); lp.connect(master);
    const d1 = AC.createDelay(1), d2 = AC.createDelay(1), fb = AC.createGain(), wet = AC.createGain(), dl = AC.createBiquadFilter(); // eco de salão vazio
    d1.delayTime.value = .41; d2.delayTime.value = .67; fb.gain.value = .45; wet.gain.value = .5; dl.type = 'lowpass'; dl.frequency.value = 1800;
    lp.connect(d1); d1.connect(dl); dl.connect(d2); d2.connect(fb); fb.connect(d1); dl.connect(wet); d2.connect(wet); wet.connect(master);
    const len = AC.sampleRate * 2, buf = AC.createBuffer(1, len, AC.sampleRate), ch = buf.getChannelData(0); // chiado
    for(let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * .5;
    const ns = AC.createBufferSource(), hp = AC.createBiquadFilter(), ng = AC.createGain(); ns.buffer = buf; ns.loop = true; hp.type = 'highpass'; hp.frequency.value = 3500; ng.gain.value = .012;
    ns.connect(hp); hp.connect(ng); ng.connect(master); ns.start();
  }
  if(AC.state === 'suspended') AC.resume();
  return AC;
}
function pluck(f, t, g){ // nota de caixa de música
  [[1, 1], [2, .28], [3.01, .1], [4.2, .04]].forEach(([m, a]) => {
    const o = AC.createOscillator(), e = AC.createGain(); o.frequency.value = f * m;
    e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(g * a, t + .006); e.gain.exponentialRampToValueAtTime(.0001, t + 2.2 / Math.sqrt(m));
    o.connect(e); e.connect(bus); o.start(t); o.stop(t + 2.4);
  });
}
function padNote(f, t, d){ // acorde suave de teclado antigo
  [-5, 5].forEach(c => {
    const o = AC.createOscillator(), e = AC.createGain(), lp = AC.createBiquadFilter(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = c; lp.type = 'lowpass'; lp.frequency.value = 900;
    e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(.03, t + 1.6); e.gain.setValueAtTime(.03, t + d - 1.2); e.gain.linearRampToValueAtTime(.0001, t + d + .6);
    o.connect(lp); lp.connect(e); e.connect(bus); o.start(t); o.stop(t + d + .7);
  });
}
const CH = [[48, 60, 64, 67, 71], [45, 57, 60, 64, 67], [41, 53, 57, 60, 64], [43, 55, 59, 62, 64]]; // Cmaj7 · Am7 · Fmaj7 · G6
const ME = [76,0,79,0,83,0,79,76, 81,0,79,0,76,0,72,0, 77,0,81,0,84,0,81,77, 79,0,76,0,74,0,71,0];
function seqTick(){
  const sp = 60 / 56 / 2;
  while(nextT < AC.currentTime + 1.5){
    const i = step % 32, n = ME[i];
    if(i % 8 === 0) CH[i >> 3].forEach(k => padNote(mhz(k), nextT, sp * 8));
    if(n && Math.random() > .12) pluck(mhz(n + (step % 64 >= 32 && Math.random() < .3 ? 12 : 0)), nextT + (Math.random() - .5) * .02, .16);
    if(i % 16 === 4 && Math.random() < .5) pluck(mhz(95), nextT, .05);
    step++; nextT += sp;
  }
}
function level(){
  if(tr){ tr.volume = vol; if(musicOn) tr.play().catch(() => {}); else tr.pause(); return; }
  if(musicOn){ ac(); if(!seq){ step = 0; nextT = AC.currentTime + .1; seqTick(); seq = setInterval(seqTick, 300); } }
  else if(seq){ clearInterval(seq); seq = null; }
  if(master) master.gain.setTargetAtTime(musicOn ? vol * 1.1 : 0, AC.currentTime, musicOn ? 1.2 : .5);
}
function sfx(){ // plim de computador antigo
  if(!sfxOn || vol === 0) return;
  const a = ac(), t = a.currentTime;
  [[1318.5, 0], [1760, .09]].forEach(([f, dt]) => { const o = a.createOscillator(), e = a.createGain(); o.type = 'triangle'; o.frequency.value = f;
    e.gain.setValueAtTime(.0001, t + dt); e.gain.exponentialRampToValueAtTime(.18 * vol, t + dt + .01); e.gain.exponentialRampToValueAtTime(.0001, t + dt + .9);
    o.connect(e); e.connect(a.destination); o.start(t + dt); o.stop(t + dt + 1); });
}
$('#musicBtn').onclick = e => { musicOn = !musicOn; e.currentTarget.setAttribute('aria-pressed', musicOn); level(); };
$('#sfxBtn').onclick = e => { sfxOn = !sfxOn; e.currentTarget.setAttribute('aria-pressed', sfxOn); if(sfxOn) sfx(); };
$('#vol').oninput = e => { vol = +e.target.value; level(); };

addEventListener('keydown', e => { if(e.key === 'Escape'){ $('#menu').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); } });
try{ localStorage.setItem('as_v', (+localStorage.getItem('as_v') || 0) + 1); }catch(e){}
addEventListener('keydown', e => { // ← → navegam entre itens
  if(e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea,video') || $('#item').hidden) return;
  const a = $$('.pn a'); if(e.key === 'ArrowLeft' && a[0]) location.hash = a[0].getAttribute('href'); if(e.key === 'ArrowRight' && a[1]) location.hash = a[1].getAttribute('href');
});
let buf = ''; addEventListener('keydown', e => { if(e.key.length === 1){ buf = (buf + e.key.toLowerCase()).slice(-12); if(buf.endsWith('acordar')) location.hash = '#/quarto'; if(buf.endsWith('espelho')) location.hash = '#/sala/espelho'; } });
let fc = 0; $('footer').onclick = () => { if(++fc >= 3){ fc = 0; location.hash = '#/quarto'; } };
(function glitch(){ setTimeout(() => {
  const h = $('h1'); if(!$('#home').hidden && !RM){ const o = h.textContent; h.textContent = 'Você nunca saiu daqui.'; setTimeout(() => { h.textContent = o; }, 180); }
  glitch(); }, 15000 + Math.random() * 20000); })();
const gl = $('#glow');
addEventListener('pointermove', e => { if(e.pointerType === 'mouse'){ gl.style.opacity = 1; gl.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; } });

/* ---------- 5) v3: salas escondidas, segredos, brilhos ---------- */
const TOTAL = SECRETS.length + 1; // + o quarto
function foundList(){ try{ return JSON.parse(localStorage.getItem('as_r')) || []; }catch(e){ return []; } }
function tally(){ const n = foundList().length; $('#found').textContent = n ? `· ${n}/${TOTAL} salas` : ''; document.body.classList.toggle('completo', n >= TOTAL); }
let tt; function toast(m){ const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 3800); }
function found(id){
  const L = foundList();
  if(!L.includes(id)){ L.push(id); try{ localStorage.setItem('as_r', JSON.stringify(L)); }catch(e){} toast(L.length >= TOTAL ? 'Todas as salas encontradas. A porta está acesa só para você.' : `Sala escondida encontrada (${L.length}/${TOTAL})`); }
  tally(); return L.length;
}
function sala(id){
  const r = SECRETS.find(v => v.id === id); if(!r){ location.hash = '#/'; return; }
  const n = found(id);
  $('#sala').innerHTML = win(r.id + '.exe', `<div class="detail"><h2>${esc(r.title)}</h2><p class="sub">${esc(r.sub)}</p><div class="frame">${r.src ? `<img src="${U(r.src)}" alt="${esc(r.title)}" style="width:100%;height:100%;object-fit:cover">` : '<canvas aria-hidden="true"></canvas>'}</div>${r.text.split('\n').map(t => `<p>${esc(t)}</p>`).join('')}${n >= TOTAL ? '<p class="gold">Você encontrou todas as salas. Agora a porta da página inicial brilha só para você.</p>' : ''}<p><a class="more" href="#/">Acordar</a></p></div>`);
  const c = $('#sala canvas'); if(c){ size(c); c._s = r; loop(c, r); } document.title = r.title + ' · Antessala';
}
tally();
if(HOUR === 3) $('#fmsg').textContent = 'São três da manhã. Não olhe para a porta.';

// relógio das fitas (acompanha o vídeo quando existe)
const T0 = Date.now();
setInterval(() => $$('[data-tc]').forEach(el => { const v = $('video', el.parentNode); el.textContent = fmt(v ? v.currentTime : (Date.now() - T0) / 1000); }), 500);

// segredos
let tcn = 0; document.addEventListener('click', e => { if(e.target.closest('#item [data-tc]') && ++tcn >= 5){ tcn = 0; location.hash = '#/sala/fita-zero'; } });
const KON = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']; let kp = 0;
addEventListener('keydown', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; kp = k === KON[kp] ? kp + 1 : (k === KON[0] ? 1 : 0); if(kp === KON.length){ kp = 0; location.hash = '#/sala/subsolo'; } });
let bc = 0, bt; $('.brand').addEventListener('click', () => { clearTimeout(bt); bt = setTimeout(() => { bc = 0; }, 2500); if(++bc >= 5){ bc = 0; document.body.classList.add('dreamy'); toast('Tudo bem. Você pode ficar.'); setTimeout(() => document.body.classList.remove('dreamy'), 7000); } });
let hc = 0; $('h1').addEventListener('click', e => { if(++hc >= 3){ hc = 0; const h = e.currentTarget, o = h.textContent; h.textContent = 'Eu também estive aqui.'; setTimeout(() => { h.textContent = o; }, 1800); } });
let idle; const wake = () => { clearTimeout(idle); idle = setTimeout(() => toast('Ainda está aí? A luz continua acesa.'), 60000); };
['pointermove', 'keydown', 'scroll', 'click'].forEach(t => addEventListener(t, wake, { passive:true })); wake();
console.log('%cAntessala', 'font:italic 28px Georgia;color:#f7bfd9', 'Você abriu o console. Existe uma palavra que acorda quem dorme aqui.');

// estrelas cadentes: pegue 5 para abrir uma sala
function fallingStar(){
  const el = document.createElement('button'); el.className = 'fstar'; el.textContent = '✦'; el.setAttribute('aria-label', 'Uma estrela caiu. Pegar');
  el.style.left = (8 + Math.random() * 84) + 'vw';
  el.onclick = () => {
    el.remove(); sfx(); let n = 0; try{ n = (+localStorage.getItem('as_s') || 0) + 1; localStorage.setItem('as_s', n >= 5 ? 0 : n); }catch(e){ n = 1; }
    if(n >= 5) location.hash = '#/sala/estrelas'; else toast(`Você pegou uma estrela (${n}/5)`);
  };
  document.body.appendChild(el); setTimeout(() => el.remove(), 13000);
}
(function sched(first){ setTimeout(() => { if(!document.hidden) fallingStar(); sched(); }, first ? 9000 + Math.random() * 6000 : 22000 + Math.random() * 30000); })(true);

// brilhos flutuando pela tela
(function sparkles(){
  const c = $('#stars'); c.remove(); return;
  const x = c.getContext('2d'), N = matchMedia('(hover:none)').matches ? 14 : 30, COL = ['#ffffff', '#f7bfd9', '#cdb8f5', '#a9cdf7'];
  let W, H; const fit = () => { W = c.width = innerWidth; H = c.height = innerHeight; }; fit(); addEventListener('resize', fit);
  const mk = fresh => ({ x:Math.random() * W, y:fresh ? Math.random() * H : H + 10, r:1 + Math.random() * 2.4, v:.1 + Math.random() * .35, p:Math.random() * 6.3, s:.6 + Math.random() * 1.4, c:COL[Math.random() * 4 | 0] });
  const P = Array.from({ length:N }, () => mk(true));
  const star = (px, py, r) => { x.beginPath(); x.moveTo(px, py - r * 2.4); x.quadraticCurveTo(px, py, px + r * 2.4, py); x.quadraticCurveTo(px, py, px, py + r * 2.4); x.quadraticCurveTo(px, py, px - r * 2.4, py); x.quadraticCurveTo(px, py, px, py - r * 2.4); x.fill(); };
  (function f(t){
    x.clearRect(0, 0, W, H);
    if(!document.hidden) P.forEach((q, i) => { q.y -= q.v; q.x += Math.sin(t / 2000 + q.p) * .15; if(q.y < -10) P[i] = mk(); x.globalAlpha = .25 + .55 * Math.abs(Math.sin(t / 1000 * q.s + q.p)); x.fillStyle = q.c; x.shadowColor = q.c; x.shadowBlur = 8; star(q.x, q.y, q.r); });
    requestAnimationFrame(f);
  })(0);
})();


/* ---------- 6) v4: caminho das mídias, relógio, menu iniciar ---------- */
addEventListener('error', e => { // se o arquivo não está em assets/..., procura na raiz do site (upload sem pastas)
  const t = e.target; if(!t || !/^(IMG|VIDEO)$/.test(t.tagName) || t.dataset.fb) return;
  const u = t.getAttribute('src'); if(!u || /^(https?:|data:)/.test(u) || u.indexOf('/') < 0) return;
  t.dataset.fb = 1; t.setAttribute('src', u.split('/').pop());
}, true);
function taskLabel(v){ const t = document.title.replace(' · Antessala', ''); $('#task').textContent = t !== 'Antessala' ? t : ({ home:'Início', galeria:'Galeria', videos:'Fitas', lugares:'Lugares' }[v] || t); }
const clockTick = () => { $('#clock').textContent = new Date().toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' }); }; clockTick(); setInterval(clockTick, 20000);
try{ $('#vis').textContent = String(+localStorage.getItem('as_v') || 1).padStart(6, '0'); }catch(e){}
document.addEventListener('click', e => { if(!e.target.closest('#menu,#burger')){ $('#menu').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); } });


/* ---------- 7) v6: colagem da página inicial ---------- */
const WARN = ['Sua existência foi salva com sucesso.', 'Você está seguro aqui. Pode ficar.', 'Alguém deixou a porta aberta para você.', 'Nada aqui vai te esquecer.', 'Este aviso é só para dizer que está tudo bem.'];
const fitScene = () => $('.scene').setAttribute('viewBox', innerWidth < 700 ? '110 150 780 550' : '0 0 1000 700'); fitScene(); addEventListener('resize', fitScene);
let wi = 0; $('#warnBox').addEventListener('click', () => { wi = (wi + 1) % WARN.length; $('#warnMsg').textContent = WARN[wi]; sfx(); });
addEventListener('pointermove', e => { const s = document.documentElement.style; s.setProperty('--ex', (e.clientX / innerWidth * 2 - 1).toFixed(2)); s.setProperty('--ey', (e.clientY / innerHeight * 2 - 1).toFixed(2)); }, { passive:true });
let sc = 0; $('.skyeye').addEventListener('click', () => { sfx(); if(++sc % 3 === 0) toast('Ele sempre pisca quando alguém olha.'); });
$('.fdoor').addEventListener('click', () => { sfx(); toast('Essa porta ainda não abre daqui de baixo.'); });

route(true);
