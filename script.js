'use strict';
/* ===== ANTESSALA · script =====
   1) CONTEÚDO  2) CENAS (desenhadas em canvas)  3) PÁGINAS  4) ÁUDIO
   Para adicionar conteúdo, edite só a lista ITEMS. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1) CONTEÚDO ----------
   cat: 'galeria' | 'videos' | 'lugares'
   kind: hall | pool | stairs | moon | field | door
   Para usar imagem/vídeo reais: src:'assets/images/foto.jpg' (galeria/lugares)
   ou src:'assets/video/fita.mp4' (videos). Sem src, a cena é desenhada. */
const SKY = {
  dia:   ['#bcd4f5', '#f7d5e8', '#8d9bd6'],
  bruma: ['#eef0fb', '#cfe0ff', '#f2b8d0'],
  ocaso: ['#2a2650', '#8f7fc4', '#f2b8d0'],
  noite: ['#0d0f22', '#2a2650', '#6f8fc9']
};
const ITEMS = [
  { id:'corredor-azul', cat:'galeria', title:'Corredor sem fim', sub:'Luzes acesas, ninguém em casa', kind:'hall', seed:3, sky:SKY.bruma, gnd:'#a9b9e6',
    text:'As luzes funcionam, o carpete está limpo e há portas dos dois lados. Nenhuma delas tem número.\nVocê caminha o que parecem minutos e o fundo do corredor continua do mesmo tamanho.' },
  { id:'piscina-vazia', cat:'galeria', title:'A piscina às três da tarde', sub:'A água parada lembra de alguém', kind:'pool', seed:8, sky:SKY.dia, gnd:'#9fd0e8',
    text:'Azulejos brancos, arcos baixos, um eco de risada que vem de outro andar.\nA água nunca balança, mas há uma marca de pé molhado na borda.' },
  { id:'escada-ceu', cat:'galeria', title:'Escada para o céu errado', sub:'Todos os degraus levam para cima', kind:'stairs', seed:12, sky:SKY.ocaso, gnd:'#2a2650',
    text:'A escada não está presa a nada. No topo, uma luz branca que não esquenta.\nQuem sobe diz que já ouviu o próprio nome, uma vez, em voz de criança.' },
  { id:'lua-baixa', cat:'galeria', title:'Lua baixa demais', sub:'Ela chegou mais perto enquanto você dormia', kind:'moon', seed:5, sky:SKY.noite, gnd:'#1b2150',
    text:'O lago reflete uma lua maior do que a do céu. Os dois nunca combinam.\nÉ melhor não conferir qual das duas é a verdadeira.' },
  { id:'poste-ligado', cat:'galeria', title:'O poste que ainda funciona', sub:'Um campo inteiro esperando uma carona', kind:'field', seed:21, sky:SKY.dia, gnd:'#8aa0d6',
    text:'Capim na altura do joelho, vento morno e um único poste aceso em pleno dia.\nAlguém combinou de te buscar aqui. Você só não lembra quem.' },
  { id:'porta-horizonte', cat:'galeria', title:'Porta no horizonte', sub:'Entreaberta há muito tempo', kind:'door', seed:30, sky:SKY.bruma, gnd:'#c6b4e0',
    text:'Uma porta sozinha, longe, com luz saindo pela fresta.\nQuanto mais você anda, mais ela parece uma lembrança do que uma porta.' },

  { id:'fita-shopping', cat:'videos', title:'Fita 01: Shopping às 6h', sub:'Sem som, sem funcionários', kind:'hall', seed:41, sky:SKY.dia, gnd:'#c9b6e4',
    text:'Corredores de loja com a música desligada e as vitrines acesas. Alguém esqueceu a câmera ligada no balcão da praça de alimentação.\nPara usar um vídeo real, coloque o arquivo em assets/video/ e adicione src neste item.' },
  { id:'fita-festa', cat:'videos', title:'Fita 02: A festa acabou', sub:'Balões ainda no teto', kind:'pool', seed:52, sky:SKY.bruma, gnd:'#f0c3dc',
    text:'Uma sala de festa depois do último convidado. Os balões descem devagar, um por hora.\nA fita termina quando alguém, fora do quadro, diz "pode apagar".' },
  { id:'fita-estrada', cat:'videos', title:'Fita 03: Estrada sem nome', sub:'Dirigir devagar, janelas abertas', kind:'field', seed:63, sky:SKY.ocaso, gnd:'#4a4690',
    text:'O entardecer dura mais do que deveria. A estrada tem faixas pintadas para um carro que ninguém dirige.\nO rádio chia uma música que você conhece, mas não sabe de onde.' },

  { id:'casa-vovo', cat:'lugares', title:'A casa que você lembra', sub:'Nunca visitou, conhece cada cômodo', kind:'door', seed:71, sky:SKY.ocaso, gnd:'#7d6aa8',
    text:'Cheiro de bolo e janelas fechadas. O sofá fica onde você sabia que ficaria.\nNa cozinha, um calendário parado num dia de verão de 1998.' },
  { id:'escola-verao', cat:'lugares', title:'Escola em férias', sub:'Os corredores guardam o barulho', kind:'hall', seed:82, sky:SKY.dia, gnd:'#b5c6ee',
    text:'Armários abertos, giz no quadro, a quadra com a luz de fim de tarde.\nO sinal toca e ninguém aparece. Só os sapatos de alguém, alinhados na porta.' },
  { id:'aeroporto', cat:'lugares', title:'Aeroporto sem voos', sub:'O painel mostra horários impossíveis', kind:'stairs', seed:93, sky:SKY.bruma, gnd:'#cfd8f5',
    text:'Esteiras rolando sem malas e portões numerados até um número que não existe.\nO alto-falante pede, com muita calma, que você não se preocupe.' },
  { id:'lago-hotel', cat:'lugares', title:'Hotel do lago', sub:'Reserva em seu nome, desde sempre', kind:'moon', seed:104, sky:SKY.noite, gnd:'#1f2a62',
    text:'O saguão tem poltronas de veludo e um aquário sem peixes. A chave já está no balcão.\nO quarto dá para o lago, e o lago dá para o céu invertido.' }
];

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
}

function size(c){
  const d = Math.min(devicePixelRatio || 1, 1.5), r = c.getBoundingClientRect();
  c.width = Math.max(2, r.width * d | 0); c.height = Math.max(2, r.height * d | 0);
}
function paint(c, s){ size(c); c._s = s; draw(c, s, 0); }

let stop = () => {};
function loop(c, s){ // animação contínua de uma tela só (início ou detalhe)
  stop(); if(RM){ draw(c, s, 0); return; }
  let on = true; const f = t => { if(on){ draw(c, s, t); requestAnimationFrame(f); } };
  requestAnimationFrame(f); stop = () => { on = false; };
}
function hover(c, s){ // cartões animam só com o cursor em cima
  let on = false; const f = t => { if(on){ draw(c, s, t); requestAnimationFrame(f); } };
  c.addEventListener('pointerenter', () => { if(!RM){ on = true; requestAnimationFrame(f); } });
  c.addEventListener('pointerleave', () => { on = false; });
}

/* ---------- 3) PÁGINAS ---------- */
const media = i => i.src
  ? (i.cat === 'videos' ? `<video src="${i.src}" controls playsinline preload="metadata"></video>` : `<img src="${i.src}" alt="${i.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`)
  : '<canvas aria-hidden="true"></canvas>';
const tag = i => i.cat === 'videos' ? '<span class="tag">▶ PLAY</span>' : '';
const card = i => `<a class="card ${i.cat === 'videos' ? 'vhs' : ''}" href="#/item/${i.id}"><div class="frame">${media(i)}${tag(i)}</div><div class="cap"><b>${i.title}</b><small>${i.sub}</small></div></a>`;
const place = i => `<article class="place"><a class="frame" href="#/item/${i.id}" aria-label="${i.title}">${media(i)}</a><div><h3>${i.title}</h3><p>${i.text.split('\n')[0]}</p><a class="more" href="#/item/${i.id}">Visitar este lugar</a></div></article>`;

function fill(sel, cat, tpl){
  const el = $(sel), L = ITEMS.filter(i => i.cat === cat);
  if(!el.dataset.b){
    el.innerHTML = L.map(tpl).join(''); el.dataset.b = 1;
    $$('canvas', el).forEach((c, k) => { c._s = L.filter(i => !i.src)[k]; hover(c, c._s); });
  }
  $$('canvas', el).forEach(c => paint(c, c._s));
}

function detail(id){
  const i = ITEMS.find(v => v.id === id); if(!i){ location.hash = '#/'; return; }
  const L = ITEMS.filter(v => v.cat === i.cat), k = L.indexOf(i);
  const p = L[(k + L.length - 1) % L.length], n = L[(k + 1) % L.length];
  $('#item').innerHTML = `<div class="detail"><a class="back" href="#/${i.cat}">Voltar</a>
    <div class="frame ${i.cat === 'videos' ? 'vhs' : ''}">${media(i)}${tag(i)}</div>
    <h2>${i.title}</h2><p class="sub">${i.sub}</p>${i.text.split('\n').map(t => `<p>${t}</p>`).join('')}
    <nav class="pn" aria-label="Outros"><a href="#/item/${p.id}">Anterior: ${p.title}</a><a href="#/item/${n.id}">Próximo: ${n.title}</a></nav></div>`;
  const c = $('#item canvas'); if(c){ size(c); c._s = i; loop(c, i); }
  document.title = i.title + ' · Antessala';
}

const VIEWS = ['home', 'galeria', 'videos', 'lugares', 'item'];
const HERO = { kind:'field', seed:7, sky:SKY.bruma, gnd:'#9fb4e6' };

function show(name, arg){
  const v = VIEWS.includes(name) ? name : 'home';
  VIEWS.forEach(n => { $('#' + n).hidden = n !== v; });
  stop(); document.title = 'Antessala';
  if(v === 'home'){ const c = $('#sky'); size(c); c._s = HERO; loop(c, HERO); }
  if(v === 'galeria') fill('#galGrid', 'galeria', card);
  if(v === 'videos') fill('#vidGrid', 'videos', card);
  if(v === 'lugares') fill('#placeList', 'lugares', place);
  if(v === 'item') detail(arg);
  $$('#nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.n === (v === 'item' ? (ITEMS.find(i => i.id === arg) || {}).cat : v)));
  $('#menu').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false');
  scrollTo(0, 0);
}

function route(first){
  const [n, a] = location.hash.replace(/^#\/?/, '').split('/');
  const swap = () => { show(n || 'home', a); $('#main').classList.remove('out'); };
  if(first || RM){ swap(); return; }
  $('#main').classList.add('out'); setTimeout(swap, 420); sfx();
}
addEventListener('hashchange', () => route());

addEventListener('resize', () => $$('canvas').forEach(c => { if(c._s && c.offsetParent){ size(c); if(!c.closest('#home,#item')) draw(c, c._s, 0); } }));

$('#burger').onclick = e => {
  const o = $('#menu').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o);
};

const WHISPERS = ['A luz do corredor está acesa de novo.', 'Alguém deixou a porta aberta para você.', 'Esse céu é de uma tarde que você já viveu.', 'Não olhe para trás. Não tem ninguém. Ainda.', 'Você lembra o caminho? Ninguém lembra.', 'Está tudo no lugar. Isso é o estranho.'];
(function whisper(i = 0){
  const el = $('#whisper'); el.textContent = WHISPERS[i % WHISPERS.length];
  if(RM) return;
  setTimeout(() => { el.style.opacity = 0; setTimeout(() => whisper(i + 1), 1500); el.style.opacity = 1; }, 5500);
  el.style.opacity = 1;
})();
document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'Ainda está aí?' : 'Antessala'; });

/* ---------- 4) ÁUDIO (gerado no navegador, sem arquivos) ----------
   Para música própria, coloque um .mp3 em assets/audio/ e troque pad() por
   new Audio('assets/audio/arquivo.mp3').play() */
let AC, master, echo, padOn = false, musicOn = false, sfxOn = true, vol = .5;
function ac(){
  if(!AC){ AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = 0; master.connect(AC.destination); }
  if(AC.state === 'suspended') AC.resume();
  return AC;
}
function pad(){
  if(padOn) return; padOn = true; const a = ac();
  const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(master);
  echo = a.createDelay(); echo.delayTime.value = .55; const fb = a.createGain(); fb.gain.value = .45;
  echo.connect(fb); fb.connect(echo); echo.connect(master);
  [220, 277.18, 329.63, 415.3, 493.88].forEach((f, i) => [-6, 6].forEach(d => {
    const o = a.createOscillator(), g = a.createGain(), l = a.createOscillator(), lg = a.createGain();
    o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = d; g.gain.value = .05;
    l.frequency.value = .05 + i * .03; lg.gain.value = .03; l.connect(lg); lg.connect(g.gain);
    o.connect(g); g.connect(lp); o.start(); l.start();
  }));
  (function bell(){
    if(musicOn){
      const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
      o.frequency.value = [659.25, 739.99, 880, 987.77, 1108.73][Math.random() * 5 | 0];
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .05); g.gain.exponentialRampToValueAtTime(.0001, t + 6);
      o.connect(g); g.connect(master); g.connect(echo); o.start(); o.stop(t + 6.2);
    }
    setTimeout(bell, 6000 + Math.random() * 9000);
  })();
}
function level(){ if(master) master.gain.setTargetAtTime(musicOn ? vol * .6 : 0, AC.currentTime, musicOn ? 1.5 : .6); }
function sfx(){
  if(!sfxOn || vol === 0) return;
  const a = ac(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
  o.frequency.value = [523.25, 659.25, 783.99][Math.random() * 3 | 0];
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12 * vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + 1.4);
  o.connect(g); g.connect(a.destination); o.start(); o.stop(t + 1.5);
}
$('#musicBtn').onclick = e => { musicOn = !musicOn; e.currentTarget.setAttribute('aria-pressed', musicOn); if(musicOn) pad(); level(); };
$('#sfxBtn').onclick = e => { sfxOn = !sfxOn; e.currentTarget.setAttribute('aria-pressed', sfxOn); if(sfxOn) sfx(); };
$('#vol').oninput = e => { vol = +e.target.value; level(); };

route(true);
