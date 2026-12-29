
{
const $ = s => document.getElementById(s);
const FIFA = !window.SERIES_KEY || window.SERIES_KEY==='fifa';
const ERAS = {chrome:'The early 2000s', gloss:'The late 2000s', stripe:'The early 2010s', flat:'The late 2010s', volta:'VOLTA street football', retro:'The 90s', fc:'The FC era', wc:'FIFA World Cup'};
if(!FIFA) ERAS.fc = 'The 2020s';
const eraFromYear = y => { y = +y || 0; return y && y<2000 ? 'retro' : y<=2005 ? 'chrome' : y<=2010 ? 'gloss' : y<=2016 ? 'stripe' : y<=2019 ? 'flat' : 'fc' };
const GAMES = (window.GAME_LIST || []).map(([id,name,short,year],i)=>{
  const n = +id.replace(/\D/g,'');
  const era = FIFA ? (id.startsWith('wc') ? 'wc' : id.endsWith('v') ? 'volta' : n>=96 ? 'retro' : id.startsWith('fc') ? 'fc' : n<=5 ? 'chrome' : n<=10 ? 'gloss' : n<=16 ? 'stripe' : 'flat') : eraFromYear(year);
  const fixed = window.GAME_COLORS || {};
  return {id, name, short, year: year||0, era, col: fixed[id] || 'hsl('+((((i-7)*137+200)%360+360)%360)+' 68% 46%)'};
});
const VOLTA2 = window.GAME_COLORS2 || {};
const SLOGANS = {f96:'Next Generation Soccer', f97:'FIFA 97, it will blow you away', f98:'For the good of the game', f99:"EA Sports: It's In The Game", f00:"EA Sports: It's In The Game", f01:'Get Out Of The Stands And Into The Action - 90 Minutes Of Pure Adrenaline.', f02:'Dreams Come True', f03:'Be the 12th man.', f04:'Create Brilliance', f05:'A great player needs a great first touch', f06:'You Play, They Obey', f07:'This Is the Season', f08:'Can you FIFA 08?', f09:"Let's FIFA 09", f10:'How big can football get?', f11:'We Are 11', f12:'Love Football. Play Football.', f13:'Join the Clu13', f14:'We are FIFA 14', f15:'Feel the Game', f16:'Play Beautiful', f17:'Football Has Changed', f18:'More Than A Game', f19:'Champions Rise', f20:'The stadium is anywhere', f21:'Win As One', f22:'Powered by Football', f23:"The World's Game", f23v:"The World's Game", fc24:'Football Is Yours', f24v:'Football Is Yours', fc25:'Welcome to the Club', fc26:"The World's Game", fc27:"Welcome to The World's Game"};
const ART = new Map();
const REMOTE = {};  /* covers from IGDB, loaded by /api/covers */
const N = GAMES.length, STEP = 360 / N;
const byId = Object.fromEntries(GAMES.map(g=>[g.id,g]));
const AUDIO_EXT = /\.(mp3|m4a|aac|wav|ogg|oga|flac|opus)$/i;
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);


const YTV = {};
for(const [gid, txt] of Object.entries(PRESET_VIDS)){
  YTV[gid] = txt.split('\n').map(l => {
    const [id, len, name] = l.split('|'); const [m, s] = len.split(':');
    const k = name.indexOf(' - ');
    return {id, dur: +m*60 + +s, artist: name.slice(0,k).trim(), title: name.slice(k+3).trim()};
  });
}
let mode = 'file';          // 'file' or 'yt'

const LIB = new Map();
const has = gid => tracksOf(gid).length > 0 || !!YTL[gid] || !!YTV[gid];
const SHUF = {}, CYC = {};   // each station's shuffled order for its current pass, and which pass it's on
// Each pass through a soundtrack gets its own random order. The order comes from a seed, so a station
// keeps "playing" while you're on other stations: tune back in and it's further along, like real radio.
function rng(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
let SEED = null;
function seed(){ if(SEED) return SEED; SEED = ls('fifa-radio-seed'); if(!SEED){ SEED = String(Math.floor(Math.random()*1e9)); ls('fifa-radio-seed', SEED) } return SEED }
function passOrder(gid, k){
  const r = rng(hash(gid+':'+k+':'+seed())), b = YTV[gid].slice();
  for(let i=b.length-1;i>0;i--){ const j = Math.floor(r()*(i+1)); [b[i],b[j]] = [b[j],b[i]] }
  if(k > 0 && b.length > 1){ const prev = passOrder.last && passOrder.last[gid+':'+(k-1)]; if(prev && b[0].id === prev){ const j = 1 + Math.floor(r()*(b.length-1)); [b[0],b[j]] = [b[j],b[0]] } }
  (passOrder.last = passOrder.last || {})[gid+':'+k] = b[b.length-1].id;
  return b;
}
function stationNow(gid){   // where this station is right now: [order, song index, seconds into that song]
  const total = YTV[gid].reduce((s,v)=>s+v.dur,0) || 1;
  const pos = Date.now()/1000 + hash(gid) % 100000, k = Math.floor(pos / total);
  if(k > 0) passOrder(gid, k-1);   // so a new pass never opens with the song that just ended
  const vl = passOrder(gid, k); let t = pos - k*total, i = 0;
  while(i < vl.length-1 && t >= vl[i].dur){ t -= vl[i].dur; i++ }
  CYC[gid] = k; SHUF[gid] = vl; return [vl, i, Math.floor(t)];
}
const multi = gid => !YTL[gid] && YTV[gid] ? (SHUF[gid] || YTV[gid]) : null;   // song-by-song YouTube station
function ytNext(p){ p = p || player; let vl = multi(cur), n = ytIdx + 1; if(n >= vl.length){ CYC[cur] = (CYC[cur]||0) + 1; SHUF[cur] = passOrder(cur, CYC[cur]); vl = SHUF[cur]; n = 0 } ytIdx = n; p.loadVideoById({videoId:vl[n].id}) }
let cur = null, playing = false, started = false, order = [], idx = -1, url = null, tuneSeq = 0;
const au = $('au');

/* ---------- storage ---------- */
let dbp = null;
function db(){
  if(!dbp) dbp = new Promise((res,rej)=>{
    try{const r = indexedDB.open('fifa-radio',2);
      r.onupgradeneeded = () => { const d = r.result;
        if(!d.objectStoreNames.contains('songs')) d.createObjectStore('songs',{keyPath:'id'});
        if(!d.objectStoreNames.contains('art')) d.createObjectStore('art',{keyPath:'id'}); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }catch(e){rej(e)}
  });
  return dbp;
}
async function dbDo(mode, fn, store){
  store = store || 'songs';
  try{const d = await db(); return await new Promise((res,rej)=>{
    const tx = d.transaction(store,mode), st = tx.objectStore(store); const out = fn(st);
    tx.oncomplete = () => res(out && out.result); tx.onerror = () => rej(tx.error);
  })}catch(e){return null}
}
const remember = () => $('remember').checked;
const persist = recs => remember() && dbDo('readwrite', st => { recs.forEach(r=>st.put(r)) });
const ls = (k,v) => { try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v) }catch(e){ return null } };

/* ---------- matching folders to games ---------- */
function gameFor(path){
  const parts = path.split('/').slice(0,-1).reverse();
  for(const p of parts){
    const s = p.toLowerCase().replace(/[_.]/g,' ');
    if(/\bvolta\b/.test(s)){ const v = (s.match(/\b(2[0-4])\b/)||[])[1]; return v ? (v==='24' ? 'f24v' : 'f'+v+'v') : 'f23v' }
    if(/world\s*cup/.test(s) && !/road/.test(s)){ const y = (s.match(/\b(?:19|20)?(98|02|06|10|14)\b/)||[])[1]; if(y) return 'wc'+y }
    let m = s.match(/\bfc\s*-?\s*(2[4-9])\b/);
    if(m && byId['fc'+m[1]]) return 'fc'+m[1];
    m = s.match(/\b(199[6-9]|20[0-2]\d)\b/);
    if(m){ const y = +m[1]; if(y>=1996 && y<=1999) return 'f'+(y-1900); if(y>=2000 && y<=2005) return 'f0'+(y-2000); if(y>=2006 && y<=2023) return 'f'+String(y-2000).padStart(2,'0'); if(y>=2024 && y<=2027) return 'fc'+(y-2000); }
    m = s.match(/(?:^|\b(?:fifa|football|ea sports|soccer)\s*-?\s*)(\d{2})\b/);
    if(m){ const n = +m[1]; if(n>=96) return 'f'+n; if(n<=23) return 'f'+String(n).padStart(2,'0'); if(n>=24 && n<=27) return 'fc'+n; }
  }
  return 'uns';
}
function nameParts(path){
  let b = path.split('/').pop().replace(AUDIO_EXT,'').replace(/^\s*\d{1,3}\s*[-.)_]?\s*/,'').trim();
  const p = b.split(/\s+[-–]\s+/);
  return p.length>1 ? {artist:p[0].trim(), title:p.slice(1).join(' - ').trim()} : {artist:'', title:b};
}

/* ---------- reading tags and lengths ---------- */
function syncsafe(b,o){ return (b[o]&127)<<21 | (b[o+1]&127)<<14 | (b[o+2]&127)<<7 | (b[o+3]&127) }
function decodeText(b){
  const enc = b[0]; let d = b.subarray(1), s;
  try{
    if(enc===0) s = new TextDecoder('iso-8859-1').decode(d);
    else if(enc===1){ if(d[0]===0xFE && d[1]===0xFF) s = new TextDecoder('utf-16be').decode(d.subarray(2)); else s = new TextDecoder('utf-16le').decode(d[0]===0xFF?d.subarray(2):d) }
    else if(enc===2) s = new TextDecoder('utf-16be').decode(d);
    else s = new TextDecoder('utf-8').decode(d);
  }catch(e){ return '' }
  return s.split('\0')[0].trim();
}
async function readTags(file){
  try{
    const h = new Uint8Array(await file.slice(0,10).arrayBuffer());
    if(h[0]!==73 || h[1]!==68 || h[2]!==51 || h[3]<3) return {};
    const ver = h[3], size = syncsafe(h,6);
    const b = new Uint8Array(await file.slice(10, 10+Math.min(size, 262144)).arrayBuffer());
    let p = 0; const out = {};
    if(h[5] & 0x40) p = ver===4 ? syncsafe(b,0) : ((b[0]<<24|b[1]<<16|b[2]<<8|b[3])>>>0) + 4;
    while(p+10 < b.length){
      const id = String.fromCharCode(b[p],b[p+1],b[p+2],b[p+3]);
      if(!/^[A-Z0-9]{4}$/.test(id)) break;
      const fs = ver===4 ? syncsafe(b,p+4) : ((b[p+4]<<24|b[p+5]<<16|b[p+6]<<8|b[p+7])>>>0);
      if(id==='TIT2') out.title = decodeText(b.subarray(p+10,p+10+fs));
      if(id==='TPE1') out.artist = decodeText(b.subarray(p+10,p+10+fs));
      if(out.title && out.artist) break;
      p += 10 + fs;
    }
    return out;
  }catch(e){ return {} }
}
function getDuration(file){
  return new Promise(res=>{
    const a = new Audio(), u = URL.createObjectURL(file); let done = false;
    const fin = d => { if(done) return; done = true; URL.revokeObjectURL(u); a.removeAttribute('src'); a.load(); res(d) };
    a.preload = 'metadata';
    a.onloadedmetadata = () => fin(isFinite(a.duration) && a.duration>1 ? a.duration : 0);
    a.onerror = () => fin(0);
    setTimeout(()=>fin(0), 12000);
    a.src = u;
  });
}
async function prepare(gid){
  const todo = tracksOf(gid).filter(t=>t.dur===undefined);
  if(!todo.length) return;
  let n = 0; const total = todo.length;
  const work = async t => {
    if(!t.tagged){ const tg = await readTags(t.file); if(tg.title) t.title = tg.title; if(tg.artist) t.artist = tg.artist; t.tagged = true }
    t.dur = await getDuration(t.file);
    n++; if(cur===gid) say('Tuning in… '+n+' of '+total+' songs checked');
  };
  const q = todo.slice();
  await Promise.all(Array.from({length:4}, async ()=>{ while(q.length) await work(q.shift()) }));
  persist(todo);
}

/* ---------- broadcast clock ---------- */
function hash(s){ let h = 2166136261; for(const c of s){ h ^= c.charCodeAt(0); h = Math.imul(h,16777619) } return h>>>0 }
function rng(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed>>>15, 1|seed); t = t + Math.imul(t ^ t>>>7, 61|t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296 } }
const tracksOf = gid => [...LIB.values()].filter(t=>t.game===gid);
function lineup(gid){
  const list = tracksOf(gid).filter(t=>t.dur>0).sort((a,b)=>a.id<b.id?-1:1);
  const r = rng(hash(gid + list.length));
  for(let i=list.length-1;i>0;i--){ const j = Math.floor(r()*(i+1)); [list[i],list[j]] = [list[j],list[i]] }
  return list;
}
function livePoint(gid, list){
  const total = list.reduce((s,t)=>s+t.dur,0);
  let t = (Date.now()/1000 + hash(gid) % 100000) % total;
  for(let i=0;i<list.length;i++){ if(t < list[i].dur) return {i, at:t}; t -= list[i].dur }
  return {i:0, at:0};
}

/* ---------- sound: static between stations, analyser for the visualizer ---------- */
let actx = null, analyser = null, freq = null;
function ctx(){
  try{ actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if(actx.state==='suspended') actx.resume(); }catch(e){}
  return actx;
}
function hookAnalyser(){
  if(analyser || IOS || !ctx()) return;
  try{
    const src = actx.createMediaElementSource(au);
    analyser = actx.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = .78;
    src.connect(analyser); analyser.connect(actx.destination);
    freq = new Uint8Array(analyser.frequencyBinCount);
  }catch(e){ analyser = null }
}
function crackle(){
  const c = ctx(); if(!c) return;
  try{
    const len = c.sampleRate * 0.35, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for(let i=0;i<len;i++) d[i] = (Math.random()*2-1) * (1 - i/len);
    const src = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 1800; g.gain.value = 0.12 * +$('vol').value;
    src.buffer = buf; src.connect(f).connect(g).connect(c.destination); src.start();
  }catch(e){}
}

/* ---------- tuning ---------- */
const fmt = s => { s = Math.max(0, Math.floor(s||0)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0') };
const say = t => { $('msg').textContent = t; const w = document.getElementById('dkW'); if(w) w.textContent = t };
const label = t => t.title || nameParts(t.path).title;
const artistOf = t => t.artist || nameParts(t.path).artist;

function theme(){
  const c = cur ? byId[cur].col : '#3fbf6a';
  document.documentElement.style.setProperty('--st', c);
}
async function tune(gid, quiet){
  const seq = ++tuneSeq;
  cur = gid; ls('fifa-radio-station', gid); theme(); setBg(gid); render();
  if(!quiet) crackle();
  const g = byId[gid];
  if(!tracksOf(gid).length){
    if(YTL[gid] || YTV[gid]){ ytTune(gid, seq); return }
    stop(); ytStop(); show('No music for this station yet', 'Add a YouTube link or a "'+g.name+'" folder below');
    say(''); return;
  }
  ytStop();
  show('Tuning in…', '');
  await prepare(gid);
  if(seq !== tuneSeq) return;
  order = lineup(gid);
  if(!order.length){ stop(); show('These files won\'t play here','Try MP3 versions'); say(''); return }
  const p = livePoint(gid, order);
  say('');
  play(p.i, p.at);
}
function play(i, at){
  mode = 'file'; $('vidBox').hidden = true;
  idx = i; const t = order[i];
  if(url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(t.file);
  hookAnalyser(); ctx();
  au.src = url;
  au.onloadedmetadata = () => { try{ au.currentTime = at || 0 }catch(e){} };
  playing = true;
  au.play().then(()=>setPlay(true)).catch(()=>{ playing = false; setPlay(false); say('Press play to start the station') });
  show(label(t), artistOf(t));
  renderList();
  if('mediaSession' in navigator){
    const art = ART.get(cur);
    try{ navigator.mediaSession.metadata = new MediaMetadata({title:label(t), artist:artistOf(t), album:byId[cur].name+' · PressX FM', artwork: art ? [{src:art.url}] : []}) }catch(e){}
  }
}
function stop(){ au.pause(); au.removeAttribute('src'); playing = false; order = []; idx = -1; setPlay(false); renderList() }
function setPlay(on){
  $('playIco').innerHTML = on ? '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>' : '<path d="M7 4v16l13-8z"/>';
  $('playBtn').setAttribute('aria-label', on ? 'Pause' : 'Play');
  $('eq').classList.toggle('on', on);
  $('eyebrow').classList.toggle('off', !on);
  $('eyeT').textContent = on ? 'On air' : (cur ? 'Paused' : 'Off air');
  $('dkIco').innerHTML = $('playIco').innerHTML; $('dkPlay').setAttribute('aria-label', on ? 'Pause' : 'Play'); $('dkBars').classList.toggle('on', on);
  $('sbIco').innerHTML = $('playIco').innerHTML; $('sbPlay').setAttribute('aria-label', on ? 'Pause' : 'Play');
  $('sbLive').classList.toggle('paused', !on);
  if($('fxl')) renderFixtures();
  if(typeof tlLive==='function') tlLive();
}
function show(t, a){
  const g = cur && byId[cur];
  $('cG').textContent = g ? g.name : 'Off air';
  $('cT').textContent = t; $('cA').textContent = a || '';
  $('cArt').innerHTML = g ? badge(g, 'c') : '';
  $('stName').textContent = g ? g.name : 'PressX FM';
  const n = g ? tracksOf(g.id).length : 0;
  $('era').textContent = g ? (SLOGANS[g.id] || ERAS[g.era]) : 'Soundtracks from '+(window.SERIES_RANGE||'FIFA 96 to FC 27')+', live.';
  $('npTitle').textContent = t; $('npArtist').textContent = a || ' ';
  $('npArt').innerHTML = g ? badge(g, 'n') : '';
  $('sb').hidden = !g;
  $('dkN').textContent = g ? g.name : 'PressX FM';
  $('dkM').innerHTML = g ? '<button class="dk-songs" id="dkSongs" aria-haspopup="dialog">'+esc(srcLabel(g.id))+'</button>' : (window.SERIES_NAME||'')+' · '+GAMES.length+' stations · '+(window.SERIES_RANGE||'');
  $('dkS').textContent = g ? g.name : 'Off air'; $('dkT').textContent = (a && a.trim() && g) ? a + ' - ' + t : t;
  $('hcap').hidden = !!g;
  if(g){ $('sbSt').innerHTML = badge(g,'s')+'<span>'+g.name+'</span>'; $('sbT').textContent = t; $('sbA').textContent = a || ''; }
  const line = g && a && playing ? 'Now playing on '+g.name+': '+t+' by '+a : g ? g.name+': '+t : 'PressX FM · '+(window.SERIES_NAME||'')+' Radio · '+(window.SERIES_RANGE||'')+' · pick a game below';
  const items = [line, 'Up next: more from '+(g?g.name:GAMES.length+' stations'), 'Press X to pick a game', 'Live, mid-song, like real radio'];
  const run = items.map(s=>'<span>'+esc(s)+'</span>').join('');
  $('tk').innerHTML = run + run;
}
au.addEventListener('ended', () => cur && tune(cur, true));
au.addEventListener('pause', () => { if(!au.ended && mode==='file'){ playing = false; setPlay(false) } });
au.addEventListener('play', () => { if(mode==='file'){ playing = true; setPlay(true) } });

function step(dir){
  const ready = GAMES.filter(g=>has(g.id));
  const pool = ready.length ? ready : GAMES;
  let i = pool.findIndex(g=>g.id===cur);
  i = i<0 ? (dir>0?0:pool.length-1) : (i+dir+pool.length)%pool.length;
  tune(pool[i].id);
}
function togglePlay(){
  ctx();
  if(mode==='custom'){ cuToggle(); return }
  if(!cur){ step(1); return }
  if(mode==='yt' && player){ if(playing) player.pauseVideo(); else tune(cur, true); return }
  if(playing) au.pause(); else tune(cur, true);
}

/* ---------- badges: original crests, one look per era ---------- */
const SH = 'M-32 -37H32V5C32 24 14 34 0 39C-14 34-32 24-32 5Z';
function defs(p){
  return '<defs><linearGradient id="'+p+'chr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfdff"/><stop offset=".45" stop-color="#a9b4ba"/><stop offset=".56" stop-color="#dfe5e8"/><stop offset="1" stop-color="#76848b"/></linearGradient>' +
    '<linearGradient id="'+p+'gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".48" stop-color="#fff" stop-opacity=".1"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient></defs>';
}
function crest(g, p){
  const art = ART.get(g.id), cid = p + g.id;
  if(art) return '<clipPath id="'+cid+'"><path d="'+SH+'"/></clipPath><path d="'+SH+'" fill="#0d1512"/><path d="'+SH+'" fill="'+g.col+'" fill-opacity=".18"/><image href="'+art.url+'" x="-27" y="-31" width="54" height="52" preserveAspectRatio="xMidYMid meet" clip-path="url(#'+cid+')"/><path d="'+SH+'" fill="none" stroke="#f4f7f2" stroke-width="2.5"/>';
  let body;
  if(g.era==='chrome') body = '<path d="'+SH+'" fill="url(#'+p+'chr)" stroke="'+g.col+'" stroke-width="5"/>';
  else if(g.era==='gloss') body = '<path d="'+SH+'" fill="'+g.col+'"/><path d="'+SH+'" fill="url(#'+p+'gl)"/><path d="'+SH+'" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>';
  else if(g.era==='stripe') body = '<clipPath id="'+cid+'"><path d="'+SH+'"/></clipPath><path d="'+SH+'" fill="#0d1f14"/><path d="M-52 46L46 -52H68L-30 46Z" fill="'+g.col+'" clip-path="url(#'+cid+')"/><path d="'+SH+'" fill="none" stroke="'+g.col+'" stroke-width="3"/>';
  else if(g.era==='flat') body = '<path d="'+SH+'" fill="'+g.col+'"/>';
  else if(g.era==='volta') body = '<clipPath id="'+cid+'"><path d="'+SH+'"/></clipPath><path d="'+SH+'" fill="#111"/><g clip-path="url(#'+cid+')"><path d="M-60 10L60 -40V-26L-60 24Z" fill="'+g.col+'"/><path d="M-60 30L60 -20V-12L-60 38Z" fill="'+(VOLTA2[g.id]||'#20e3d2')+'"/></g><path d="'+SH+'" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 4"/>';
  else if(g.era==='wc') body = '<clipPath id="'+cid+'"><path d="'+SH+'"/></clipPath><path d="'+SH+'" fill="#0a1630"/><g clip-path="url(#'+cid+')" fill="none" stroke="'+g.col+'" stroke-opacity=".55" stroke-width="2"><circle cx="0" cy="-4" r="24"/><ellipse cx="0" cy="-4" rx="10" ry="24"/><path d="M-24 -4H24M-20 -17H20M-20 9H20"/></g><path d="'+SH+'" fill="none" stroke="#e6c35c" stroke-width="3.5"/>';
  else if(g.era==='retro') body = '<clipPath id="'+cid+'"><path d="'+SH+'"/></clipPath><path d="'+SH+'" fill="#0b1030"/><g clip-path="url(#'+cid+')" fill="'+g.col+'"><rect x="-40" y="14" width="80" height="6"/><rect x="-40" y="24" width="80" height="4"/><rect x="-40" y="-37" width="80" height="6"/></g><path d="'+SH+'" fill="none" stroke="#ffd84a" stroke-width="4" stroke-linejoin="miter"/>';
  else body = '<path d="'+SH+'" fill="#06140c" stroke="'+g.col+'" stroke-width="4.5"/><path d="M-20 26H20" stroke="'+g.col+'" stroke-width="4" stroke-linecap="round"/>';
  const tc = g.era==='chrome' ? '#14261a' : '#fff';
  const fs = g.short.length>4 ? 14 : g.short.length>2 ? 20 : 30;
  return body + '<text y="-3" font-size="'+fs+'" fill="'+tc+'"'+(g.era==='retro'?' font-family="ui-monospace,Menlo,Consolas,monospace" letter-spacing="1"':'')+'>'+g.short+'</text>';
}
const badge = (g, p) => '<svg class="cr" viewBox="-37 -41 74 84" aria-hidden="true">'+defs(p)+crest(g,p)+'</svg>';

/* ---------- wheel ---------- */
const R0 = 300, R1 = 486;
function sector(i, r0, r1){
  const a0 = (-90 + i*STEP - STEP/2 + 0.6) * Math.PI/180, a1 = (-90 + i*STEP + STEP/2 - 0.6) * Math.PI/180;
  const P = (r,a) => (r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1);
  return 'M'+P(r1,a0)+' A'+r1+' '+r1+' 0 0 1 '+P(r1,a1)+' L'+P(r0,a1)+' A'+r0+' '+r0+' 0 0 0 '+P(r0,a0)+'Z';
}
const FORM = [
  [150,['fc26','fc27']],
  [245,['f23v','fc24','fc25','f24v']],
  [335,['f21','f22','f23']],
  [500,['f17','f18',null,'f19','f20']],
  [670,['f11','f12','f13','f14','f15','f16']],
  [760,['f06','f07','f08','f09','f10']],
  [850,['f00','f01','f02','f03','f04','f05']],
  [940,['f96','f97','f98','f99']]
];
const POS = {};
FORM.forEach(([y,ids])=>{
  const xs = ids.length===5 && ids[2]===null ? [70,170,350,530,630] : ids.map((_,k)=>Math.round(50+600*(k+.5)/ids.length));
  ids.forEach((id,k)=>{ if(id) POS[id] = [xs[k], y] });
});
function pitchLines(){
  let b = '<rect class="grass" x="0" y="0" width="700" height="1000" rx="18"/>';
  for(let k=0;k<10;k+=2) b += '<rect class="band" x="0" y="'+(k*100)+'" width="700" height="100"/>';
  b += '<rect class="ln" x="22" y="22" width="656" height="956" rx="4"/><path class="ln" d="M22 500H678"/><circle class="ln" cx="350" cy="500" r="112"/><circle class="dot" cx="350" cy="500" r="5"/>';
  b += '<rect class="ln" x="160" y="22" width="380" height="150"/><rect class="ln" x="255" y="22" width="190" height="56"/><path class="ln" d="M285 172A82 82 0 0 0 415 172"/><circle class="dot" cx="350" cy="122" r="4"/>';
  b += '<rect class="ln" x="160" y="828" width="380" height="150"/><rect class="ln" x="255" y="922" width="190" height="56"/><path class="ln" d="M285 828A82 82 0 0 1 415 828"/><circle class="dot" cx="350" cy="878" r="4"/>';
  b += '<path class="ln" d="M22 40A18 18 0 0 0 40 22M660 22A18 18 0 0 0 678 40M22 960A18 18 0 0 1 40 978M678 960A18 18 0 0 0 660 978"/>';
  return b;
}
function drawWheel(svg, big){
  const p = big?'o':'w';
  svg.innerHTML = defs(p) + pitchLines() +
    GAMES.map(g=>{
      const [x,y] = POS[g.id] || [350,500];
      const cls = 'seg' + (has(g.id)?'':' empty') + (g.id===cur?' on':'');
      return '<g class="'+cls+'" data-g="'+g.id+'" role="button" tabindex="'+(big?-1:0)+'" aria-label="'+g.name+'"><g transform="translate('+x+' '+y+')"><ellipse class="spot" cx="0" cy="34" rx="38" ry="11"/><g class="b" transform="scale(1.02)">'+crest(g,p)+'</g></g></g>';
    }).join('');
}
$('wheel').addEventListener('click', e => { const s = e.target.closest('.seg'); if(s) tune(s.dataset.g) });
$('wheel').addEventListener('keydown', e => { const s = e.target.closest('.seg'); if(s && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); e.stopPropagation(); tune(s.dataset.g) } });

/* visualizer: bars around the inside of the ring, in the station's colour */
const viz = $('viz'), vc = viz.getContext('2d');
let vt = 0;
function frame(){
  requestAnimationFrame(frame);
  const box = viz.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  const w = Math.round(box.width*dpr);
  if(!w) return;
  const h = Math.round(box.height*dpr);
  if(viz.width !== w || viz.height !== h){ viz.width = w; viz.height = h }
  vc.clearRect(0,0,w,h);
  const s = w/700, cx = w/2, cy = h/2, bars = 72, rIn = 118*s;
  const col = getComputedStyle(document.documentElement).getPropertyValue('--st').trim() || '#3fbf6a';
  const real = analyser && mode==='file';
  if(real && playing) analyser.getByteFrequencyData(freq);
  vt += .03;
  vc.lineCap = 'round'; vc.lineWidth = 4*s; vc.strokeStyle = col;
  for(let i=0;i<bars;i++){
    let v;
    if(!playing) v = .04;
    else if(real){ const k = Math.min(freq.length-1, Math.floor((i<bars/2? i : bars-i) / (bars/2) * freq.length * .7)); v = freq[k]/255 }
    else v = .25 + .25*Math.sin(vt*3 + i*.7) * Math.sin(vt*1.3 + i*.23) + .2*Math.sin(vt*5+i);
    const len = (4 + Math.max(0,v) * 26) * s, a = i/bars*Math.PI*2 - Math.PI/2;
    vc.globalAlpha = playing ? .35 + v*.65 : .25;
    vc.beginPath();
    vc.moveTo(cx + Math.cos(a)*rIn, cy + Math.sin(a)*rIn);
    vc.lineTo(cx + Math.cos(a)*(rIn+len), cy + Math.sin(a)*(rIn+len));
    vc.stroke();
  }
  vc.globalAlpha = 1;
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(frame);

let hl = null;
function openOv(){ return; hl = cur; drawWheel($('wheel2'), true); mark(); $('ov').hidden = false }
function closeOv(pick){ if($('ov').hidden) return; $('ov').hidden = true; if(pick && hl && hl!==cur) tune(hl) }
function aim(x, y){
  let best = null, bd = 1e9;
  $('wheel2').querySelectorAll('.seg').forEach(el=>{ const r = el.getBoundingClientRect(), d = Math.hypot(x-(r.left+r.width/2), y-(r.top+r.height/2)); if(d<bd){ bd = d; best = el.dataset.g } });
  if(best){ hl = best; mark() }
}
function mark(){
  $('wheel2').querySelectorAll('.seg').forEach(s=>s.classList.toggle('hl', s.dataset.g===hl));
  const g = byId[hl]; $('oG').textContent = g ? g.name : 'Off air';
  $('oArt').innerHTML = g ? badge(g,'oc') : '';
  $('oT').textContent = g ? (tracksOf(g.id).length ? tracksOf(g.id).length+' songs' : (YTL[g.id] || YTV[g.id]) ? 'On YouTube' : 'No music yet') : 'Let go to tune in';
}
addEventListener('mousemove', e => { if(!$('ov').hidden) aim(e.clientX, e.clientY) });

let holdT = null, holding = false;
addEventListener('pointerdown', e => {
  if(e.pointerType==='mouse' || e.target.closest('button,input,select,a,label,.seg,.tile,.drop,ol,.rail')) return;
  holdT = setTimeout(()=>{ holding = true; openOv(); aim(e.clientX,e.clientY) }, 450);
});
addEventListener('pointermove', e => { if(holding) aim(e.clientX, e.clientY) });
addEventListener('pointerup', () => { clearTimeout(holdT); if(holding){ holding = false; closeOv(true) } });
addEventListener('pointercancel', () => { clearTimeout(holdT); if(holding){ holding = false; closeOv(false) } });

/* ---------- keys ---------- */
/* your own background pictures, as a slideshow for each game:
   img/bg-<station code>-1.jpg, -2.jpg ... up to -10 (or .png / .webp). img/bg-<station code>.jpg works for a single picture.
   img/bg-<series>-1.jpg ... is used for any game that has none of its own. While pictures show, the video shrinks to a small player. */
/* Cover pictures: img/covers/<series>/<game code>.jpg (e.g. img/covers/madden/m05.jpg), or straight in img/covers/.
   One lookup per game, shared by the game tiles, the X picker and the background. */
const COVERS = {};
function coverFind(id){
  if(!(id in COVERS)) COVERS[id] = (async () => {
    const sk = window.SERIES_KEY, bases = (sk ? ['/img/covers/'+sk+'/'+id] : []).concat('/img/covers/'+id);
    for(const b of bases) for(const x of ['jpg','png','webp','jpeg']){ const u = await new Promise(r => { const im = new Image(); im.onload = () => r(im.src); im.onerror = () => r(null); im.src = b+'.'+x }); if(u) return u }
    return null;
  })();
  return COVERS[id];
}
const BG = {}, BGEXT = ['jpg','png','webp','jpeg','gif'], BGMAX = 10, BGSHOW = 8000;
function bgLoad(url){ return new Promise(res => { const im = new Image(); im.onload = () => res(url); im.onerror = () => res(null); im.src = url }) }
async function bgOne(base){ for(const x of BGEXT){ const u = await bgLoad(base+'.'+x); if(u) return u } return null }
async function bgSet(name){
  const out = [], solo = await bgOne('/img/bg-'+name); if(solo) out.push(solo);
  for(let n=1; n<=BGMAX; n++){ const u = await bgOne('/img/bg-'+name+'-'+n); if(!u) break; out.push(u) }
  return out;
}
/* hand-picked background slideshows (fade in and out behind the radio) */
const IG = id => 'https://images.igdb.com/igdb/image/upload/t_1080p/'+id+'.webp';
const BG_URLS = {wr01:['tvnskhodfdpr6mwcsjhl','wgvbi9yrbpybw6k41v2e','ukksc78xwi99x1nlykey','rrxnoswzgmhqicgz9izd','yhvgkdgjsc7gtzvpoxd5','hsqp6vnuv9xbnsxsssft'].map(IG)};
async function bgFind(gid){
  if(BG[gid]) return BG[gid];
  BG[gid] = (async () => { const own = BG_URLS[gid] || await bgSet(gid); if(own.length) return own; const cov = await coverFind(gid) || (ART.get(gid) && ART.get(gid).remote && ART.get(gid).url); if(cov) return [cov]; const sk = window.SERIES_KEY; if(!sk) return []; if(!BG['@'+sk]) BG['@'+sk] = bgSet(sk); return BG['@'+sk] })();
  return BG[gid];
}
let bgSeq = 0, bgTimer = 0, bgList = [], bgAt = 0, bgFront = 0;
function bgShow(url){
  const els = [$('bgImg'), $('bgImg2')], nxt = els[1-bgFront], old = els[bgFront];
  nxt.style.backgroundImage = 'url("'+url+'")'; nxt.classList.remove('in','kb'); void nxt.offsetWidth;
  nxt.classList.add('in','kb'); old.classList.remove('in'); bgFront = 1-bgFront;
}
/* Animated backgrounds: a looping video at img/anim/<game code>.mp4 (or .webm) plays behind everything,
   silent, in place of the pictures. */
const ANIM = {};
function animFind(gid){
  if(!(gid in ANIM)) ANIM[gid] = (async () => {
    for(const x of ['mp4','webm']){ try{ const r = await fetch('/img/anim/'+gid+'.'+x, {method:'HEAD'}); if(r.ok && !/text\/html/.test(r.headers.get('content-type')||'')) return '/img/anim/'+gid+'.'+x }catch(e){} }
    return null;
  })();
  return ANIM[gid];
}
function animShow(url){
  const v = $('bgAnim'); if(!v) return;
  if(!url){ v.classList.remove('in'); v.pause(); v.removeAttribute('src'); v.load(); return }
  if(v.getAttribute('src') !== url){ v.src = url; }
  v.muted = true; const p = v.play(); if(p && p.catch) p.catch(()=>{});
  v.classList.add('in');
}
async function setBg(gid){
  const seq = ++bgSeq; clearInterval(bgTimer);
  const anim = gid ? await animFind(gid) : null;
  if(seq !== bgSeq) return;
  if(anim){ animShow(anim); bgList = []; $('bgImg').classList.remove('in'); $('bgImg2').classList.remove('in'); $('bgv').classList.add('has-img'); return }
  animShow(null);
  const list = gid ? await bgFind(gid) : [];
  if(seq !== bgSeq) return;
  bgList = list; $('bgv').classList.toggle('has-img', list.length > 0);
  if(!list.length){ $('bgImg').classList.remove('in'); $('bgImg2').classList.remove('in'); return }
  bgAt = Math.floor(Math.random()*list.length); bgShow(list[bgAt]);
  if(list.length > 1) bgTimer = setInterval(() => {
    if(document.hidden) return;
    bgAt = (bgAt + 1) % bgList.length; bgShow(bgList[bgAt]);
  }, BGSHOW);
}
function kickoff(){
  if(started) return; started = true; $('start').hidden = true; ctx();
  const last = ls('fifa-radio-station');
  if(last && byId[last] && has(last)) tune(last);
  else { const opts = GAMES.filter(g => has(g.id)); if(opts.length) tune(opts[Math.floor(Math.random()*opts.length)].id); else say('Press X to pick a game') }
}
addEventListener('keydown', e => {
  if(!started){ kickoff(); e.preventDefault(); return }
  if(e.target.closest('input,select,textarea')) return;
  const k = e.key.toLowerCase();
  if(k==='x' && !e.metaKey && !e.ctrlKey && !e.altKey){ if(!e.repeat) gpXDown(); e.preventDefault(); return }
  if(GP.open && gpKey(e)) return;
  if(k==='q' && !e.repeat){ openOv(); e.preventDefault() }
  else if(k==='arrowright'){ if(mode==='custom') cuNext(1); else step(1); e.preventDefault() }
  else if(k==='arrowleft'){ if(mode==='custom') cuPrev(); else step(-1); e.preventDefault() }
  else if(k===' ' && !e.target.closest('button,.seg')){ togglePlay(); e.preventDefault() }
  else if(k==='m'){ au.muted = !au.muted; say(au.muted?'Muted':'') }
  else if(k==='escape') closeOv(false);
});
addEventListener('keyup', e => { const k = e.key.toLowerCase(); if(k==='q') closeOv(true); if(k==='x') gpXUp() });
$('start').addEventListener('click', kickoff);
/* Coming from another PressX page (home page, series bar, another station): skip the start screen and go
   straight to music. If the browser blocks sound anyway, the start screen comes back for one tap. */
try{
  const fromHere = document.referrer && new URL(document.referrer).origin === location.origin;
  if(fromHere && $('start') && !$('start').hidden){
    $('start').hidden = true;
    setTimeout(() => {
      if(started) return; kickoff();
      setTimeout(() => { if(!playing && started && mode === 'yt'){ started = false; document.documentElement.classList.remove('autostart'); $('start').hidden = false } }, 3500);
    }, 0);
  } else document.documentElement.classList.remove('autostart');
}catch(e){}

if('mediaSession' in navigator){
  try{
    navigator.mediaSession.setActionHandler('nexttrack', ()=>mode==='custom'?cuNext(1):step(1));
    navigator.mediaSession.setActionHandler('previoustrack', ()=>mode==='custom'?cuPrev():step(-1));
    navigator.mediaSession.setActionHandler('play', ()=>togglePlay());
    navigator.mediaSession.setActionHandler('pause', ()=>{ if(mode==='custom'||mode==='yt'){ try{ player.pauseVideo() }catch(e){} } else au.pause() });
  }catch(e){}
}

/* ---------- controls ---------- */
$('playBtn').addEventListener('click', togglePlay);
$('prevSt').addEventListener('click', ()=>step(-1));
$('nextSt').addEventListener('click', ()=>step(1));
$('railL').addEventListener('click', ()=>$('tiles').scrollBy({left:-560, behavior:'smooth'}));
$('railR').addEventListener('click', ()=>$('tiles').scrollBy({left:560, behavior:'smooth'}));
$('vol').addEventListener('input', e => { au.volume = +e.target.value; if(player && player.setVolume) player.setVolume(Math.round(+e.target.value*100)); ls('fifa-radio-vol', e.target.value) });
{ const v = ls('fifa-radio-vol'); if(v!==null){ $('vol').value = v; au.volume = +v } }
setInterval(()=>{
  let d = au.duration || 0, c = au.currentTime || 0;
  if(mode==='yt'){
    try{ d = player.getDuration() || 0; c = player.getCurrentTime() || 0 }catch(e){ d = c = 0 }
    const l = cur && !multi(cur) ? ytList(cur) : [];
    if(l.length && playing){
      ytTick();
      const i = Math.max(0, ytIdx), st = l[i].t, en = l[i+1] ? l[i+1].t : d;
      c = Math.max(0, c - st); d = Math.max(0, en - st);
    }
  }
  $('npBar').style.width = d ? (c/d*100)+'%' : '0';
  $('npCur').textContent = fmt(c); $('npDur').textContent = fmt(d);
}, 500);

/* ---------- loading music ---------- */
function ingest(items){
  const added = [];
  for(const {file, path} of items){
    if(!AUDIO_EXT.test(file.name) && !(file.type||'').startsWith('audio/')) continue;
    const id = path + '|' + file.size;
    if(LIB.has(id)) continue;
    const np = nameParts(path);
    const rec = {id, path, game:gameFor(path), file, title:np.title, artist:np.artist};
    LIB.set(id, rec); added.push(rec);
  }
  persist(added);
  render();
  const ok = added.filter(r=>r.game!=='uns').length;
  say(added.length ? 'Added '+added.length+' songs'+(ok<added.length?' ('+(added.length-ok)+' unsorted)':'') : 'No new songs found');
  if(started && !cur && ok){ const g = GAMES.find(g=>tracksOf(g.id).length); if(g) tune(g.id) }
}
$('pickDir').addEventListener('click', ()=>$('dirIn').click());
$('pickFiles').addEventListener('click', ()=>$('fileIn').click());
$('dirIn').addEventListener('change', e => { ingest([...e.target.files].map(f=>({file:f, path:f.webkitRelativePath||f.name}))); e.target.value = '' });
$('fileIn').addEventListener('change', e => { ingest([...e.target.files].map(f=>({file:f, path:f.name}))); e.target.value = '' });

const drop = $('drop');
['dragenter','dragover'].forEach(t=>drop.addEventListener(t, e=>{ e.preventDefault(); drop.classList.add('over') }));
['dragleave','drop'].forEach(t=>drop.addEventListener(t, ()=>drop.classList.remove('over')));
addEventListener('dragover', e=>e.preventDefault());
addEventListener('drop', e=>{ if(!e.target.closest('#drop')) e.preventDefault() });
drop.addEventListener('drop', async e => {
  e.preventDefault();
  const out = [];
  const walk = (entry, base) => new Promise(res => {
    if(entry.isFile) entry.file(f => { out.push({file:f, path:base+f.name}); res() }, ()=>res());
    else if(entry.isDirectory){
      const rd = entry.createReader(), all = [];
      const more = () => rd.readEntries(async ents => {
        if(!ents.length){ for(const en of all) await walk(en, base+entry.name+'/'); res() }
        else { all.push(...ents); more() }
      }, ()=>res());
      more();
    } else res();
  });
  const entries = [...(e.dataTransfer.items||[])].map(i=>i.webkitGetAsEntry && i.webkitGetAsEntry()).filter(Boolean);
  if(entries.length){ say('Reading folder…'); for(const en of entries) await walk(en, '') }
  else [...e.dataTransfer.files].forEach(f=>out.push({file:f, path:f.name}));
  ingest(out);
});
$('clearLib').addEventListener('click', async () => {
  stop(); LIB.clear(); cur = null; theme(); await dbDo('readwrite', st => st.clear());
  show('Nothing playing','Pick a station to tune in');
  render(); say('Library cleared');
});
$('remember').addEventListener('change', e => { ls('fifa-radio-remember', e.target.checked?'1':'0'); if(e.target.checked) persist([...LIB.values()]); else dbDo('readwrite', st=>st.clear()) });
$('unsGo').addEventListener('click', () => {
  const g = $('unsSel').value, moved = tracksOf('uns');
  moved.forEach(t=>{ t.game = g }); persist(moved); render(); say('Moved '+moved.length+' songs to '+byId[g].name);
});

/* ---------- rendering ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- timeline ---------- */
const TL = $('tl');
let tlCur = null, tlAt = null;
const yLabel = g => FIFA && g.id.endsWith('v') ? 'V'+g.id.slice(1,3) : g.short;
function renderTimeline(){
  const keep = TL.scrollLeft;
  TL.innerHTML = GAMES.map(g=>{
    const art = ART.get(g.id), on = g.id===cur;
    return '<div class="tc'+(art?' pic':'')+(has(g.id)?'':' empty')+(on?' on':'')+'" data-g="'+g.id+'" style="--c:'+g.col+(art?';--pic:url(&quot;'+art.url+'&quot;)':'')+'">'+
      (art?'':'<span class="wm">'+g.short+'</span><span class="bg">'+badge(g,'tl'+g.id+'-')+'</span>')+'<span class="fade"></span>'+
      (on?'<span class="live'+(playing?'':' paused')+'"><i></i>'+(playing?'LIVE':'PAUSED')+'</span>':'')+
      '<div class="tb2"><div class="k">'+ERAS[g.era]+'</div><h3>'+g.name+'</h3><p>'+(SLOGANS[g.id]||'')+'</p><div class="ft"><span class="ct2">'+srcLabel(g.id)+'</span><button class="tune" data-g="'+g.id+'"><svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>'+(on?'On air':'Tune in')+'</button></div></div></div>';
  }).join('');
  $('ys').innerHTML = GAMES.map(g=>'<button class="yc'+(g.id===cur?' on':'')+'" data-g="'+g.id+'">'+yLabel(g)+'</button>').join('');
  TL.scrollLeft = keep;
  if(tlWant){ const c = tlCard(tlWant); if(c){ const L = TL.scrollLeft; if(c.offsetLeft < L || c.offsetLeft + c.offsetWidth > L + TL.clientWidth) TL.scrollLeft = c.offsetLeft - (TL.clientWidth - c.offsetWidth)/2 } }   // a redraw mid-glide lands on the right card
  tlPaint();
  if(cur && cur !== tlCur){ tlCur = cur; requestAnimationFrame(()=>tlGo(cur, tlAt ? 'smooth' : 'auto')) }
  else if(!tlAt){ tlAt = GAMES[0].id }
}
function tlCard(id){ return TL.querySelector('.tc[data-g="'+id+'"]') }
let tlWant = null;
['wheel','touchstart','pointerdown'].forEach(ev=>TL.addEventListener(ev, ()=>{ tlWant = null }, {passive:true}));   // the visitor is browsing by hand
function tlGo(id, behavior){ const c = tlCard(id); if(!c) return; const L = TL.scrollLeft, R = L + TL.clientWidth; if(c.offsetLeft >= L && c.offsetLeft + c.offsetWidth <= R){ tlWant = null; return } tlWant = id; TL.scrollTo({left: c.offsetLeft - (TL.clientWidth - c.offsetWidth)/2, behavior: behavior||'smooth'}) }
function tlPaint(){
  const first = TL.querySelector('.tc'); if(first) $('tlw').style.setProperty('--ch', first.offsetHeight+'px');
  const at = cur || tlAt; if(at && at !== tlAt){ tlAt = at; if(typeof ownSync==='function') ownSync() }
  document.querySelectorAll('.dk-i').forEach(d=>d.classList.toggle('at', d.dataset.g===at));
}
let tlRaf = 0;
TL.addEventListener('scroll', ()=>{ if(!tlRaf) tlRaf = requestAnimationFrame(()=>{ tlRaf = 0; tlPaint() }) }, {passive:true});
// the timeline and the icon bar follow each other by station, never by scroll position
addEventListener('resize', ()=>{ tlPaint(); if(tlAt) tlGo(tlAt,'auto') });
TL.addEventListener('click', e=>{
  const b = e.target.closest('.tune'); if(b){ tune(b.dataset.g); return }
  const c = e.target.closest('.tc'); if(!c) return;
  tune(c.dataset.g);
});
function tlStep(d){ tlWant = null; TL.scrollBy({left: d * TL.clientWidth * .8, behavior:'smooth'}) }
$('tlPrev').addEventListener('click', ()=>tlStep(-1));
$('tlNext').addEventListener('click', ()=>tlStep(1));
$('ys').addEventListener('click', e=>{ const y = e.target.closest('.yc'); if(y) tune(y.dataset.g) });
document.querySelector('.vt').addEventListener('click', e=>{ const b = e.target.closest('.vtb'); if(!b) return; const list = b.dataset.v==='list';
  document.querySelectorAll('.vtb').forEach(x=>x.classList.toggle('on', x===b)); $('tlw').hidden = list; $('stations-top').hidden = !list;
  if(!list){ tlPaint(); if(tlAt) tlGo(tlAt,'auto') } else requestAnimationFrame(scrollFx); });
function tlLive(){ const c = cur && tlCard(cur); if(!c) return; const l = c.querySelector('.live'); if(l){ l.classList.toggle('paused', !playing); l.innerHTML = '<i></i>'+(playing?'LIVE':'PAUSED') } }

function renderAbout(){
  const el = $('about'); const a = cur && ABOUT[cur];
  if(!a){ el.hidden = true; return }
  el.hidden = false;
  $('aboutH').textContent = 'About ' + byId[cur].name;
  $('aboutB').innerHTML = '<dl><div><dt>Worldwide release</dt><dd>'+a.y+'</dd></div><div><dt>Platforms</dt><dd>'+esc(a.p)+'</dd></div>'+'</dl>'+(a.c.length?'<h4>'+(a.c.length>1?'Cover athletes':'Cover athlete')+'</h4><ul class="covers">'+a.c.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
    (a.n.length?'<h4>What was new</h4><ul>'+a.n.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+(a.m?'<h4>The music</h4><p>'+esc(a.m)+'</p>':'');
  if(matchMedia('(min-width: 700px)').matches) el.open = true;
}
function svc(title, artist){
  if(!title || /original score|removed from this video|^intro|^credits/i.test((artist||'')+' '+title)) return '';
  const q = encodeURIComponent(((artist||'')+' '+title.replace(/\s*\((?:feat|ft)\.?[^)]*\)/i,'')).trim());
  return '<span class="sv"><a href="https://open.spotify.com/search/'+q+'" target="_blank" rel="noopener" aria-label="Find on Spotify" title="Find on Spotify"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1ed760"/><path d="M6.5 9.3c3.8-1.1 7.9-.8 11 1M7.2 12.4c3.1-.9 6.4-.6 9 .9M7.8 15.3c2.5-.6 4.9-.4 6.9.7" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round"/></svg></a>'+
    '<a href="https://music.apple.com/search?term='+q+'" target="_blank" rel="noopener" aria-label="Find on Apple Music" title="Find on Apple Music"><svg viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6" fill="#fa2d48"/><path d="M15.5 6v8.2a2 2 0 1 1-1.4-1.9V8.4L10 9.3v6.4a2 2 0 1 1-1.4-1.9V7.2z" fill="#fff"/></svg></a>'+
    '<a href="https://www.youtube.com/results?search_query='+q+'" target="_blank" rel="noopener" aria-label="Find on YouTube" title="Find on YouTube"><svg viewBox="0 0 24 24"><rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="#ff0000"/><path d="M10 9v6l5.2-3z" fill="#fff"/></svg></a></span>';
}

/* ---------- dock ---------- */
let dkCur = null;
const SL = window.SERIES_LIST || {}, SKEY = window.SERIES_KEY;
function renderDock(){
  if($('dkRail').dataset.built) return;
  $('dkRail').dataset.built = '1';
  $('dkRail').innerHTML = Object.keys(SL).map(k=>{ const S = SL[k], here = k===SKEY, live = window.SERIES_LIVE && SERIES_LIVE(k);
    return '<button class="dk-s'+(here?' on':'')+(live?'':' soon')+'" data-s="'+k+'" aria-label="'+esc(S.name)+(here?', '+GAMES.length+' games, press X to pick one':live?'':', coming soon')+'"'+(here?' aria-haspopup="dialog"':'')+'><span class="dk-si">'+S.icon+'</span><span class="dk-sn">'+esc(S.name)+'</span>'+(here?'<span class="dk-sx"><kbd>X</kbd></span>':live?'':'<span class="dk-ss">Soon</span>')+'</button>'; }).join('');
  requestAnimationFrame(()=>{ const el = $('dkRail').querySelector('.dk-s.on'); if(el){ const R = $('dkRail'); R.scrollLeft = el.offsetLeft - R.clientWidth/2 + el.offsetWidth/2 } });
}
$('dkRail').addEventListener('click', e=>{ const b = e.target.closest('.dk-s'); if(!b) return;
  const k = b.dataset.s;
  if(k === SKEY){ gpOpen(); return }
  if(window.SERIES_LIVE && SERIES_LIVE(k)){ location.href = '/'+k+'/'; return }
  say((SL[k] ? SL[k].name : 'That')+' Radio is coming soon. '+(SL[SKEY] ? SL[SKEY].name : '')+' is live now.');
});
$('dkRail').addEventListener('wheel', e=>{ if(Math.abs(e.deltaY) > Math.abs(e.deltaX)){ $('dkRail').scrollLeft += e.deltaY; e.preventDefault() } }, {passive:false});
$('dkPlay').addEventListener('click', ()=>togglePlay());
$('dkPrev').addEventListener('click', ()=>step(-1));
$('dkNext').addEventListener('click', ()=>step(1));
for(const id of ['bgImg','bgImg2']){ const bi = document.createElement('div'); bi.id = id; bi.className = 'bgimg'; $('bgv').appendChild(bi) }
{ const av = document.createElement('video'); av.id = 'bgAnim'; av.className = 'bganim'; av.muted = true; av.loop = true; av.playsInline = true; av.setAttribute('playsinline',''); av.setAttribute('aria-hidden','true'); $('bgv').appendChild(av) }
$('bgv').appendChild($('vidBox'));
$('hmid').appendChild($('tlw'));
/* keep the timeline and the bottom icons moving together */
let syncing = null;
function syncScroll(from, to){
  if(syncing && syncing !== from) return;
  syncing = from;
  const a = from.scrollWidth - from.clientWidth, b = to.scrollWidth - to.clientWidth;
  if(a > 0 && b > 0) to.scrollLeft = from.scrollLeft / a * b;
  clearTimeout(syncScroll.t); syncScroll.t = setTimeout(()=>{ syncing = null }, 120);
}


/* ---------- owner edit mode: add #edit to the address ---------- */
const isEdit = () => /edit/i.test(location.hash + location.search);
function ownSync(){
  { const id2 = (typeof tlAt !== 'undefined' && tlAt) || cur; const g2 = id2 && byId[id2]; if($('picG')){ $('picG').textContent = g2 ? g2.name : 'Pick a game'; $('picDel').hidden = !(g2 && ART.has(id2) && !ART.get(id2).remote); } }
  $('own').hidden = !isEdit();
  const id = (typeof tlAt !== 'undefined' && tlAt) || cur; const g = id && byId[id];
  $('ownG').textContent = g ? g.name : 'Centre a card';
  $('ownDel').hidden = !(g && ART.has(id) && !ART.get(id).remote);
}
addEventListener('hashchange', ownSync);
$('ownAdd').addEventListener('click', ()=>$('ownIn').click());
$('picAdd').addEventListener('click', ()=>$('ownIn').click());
$('picDel').addEventListener('click', ()=>$('ownDel').click());
$('ownIn').addEventListener('change', e=>{
  const f = e.target.files[0]; e.target.value = '';
  const gid = (typeof tlAt !== 'undefined' && tlAt) || cur;
  if(!f || !gid) return;
  if(!(f.type||'').startsWith('image/')){ say('That file isn\'t a picture'); return }
  setArt(gid, f); dbDo('readwrite', st => st.put({id:gid, blob:f}), 'art');
  say('Picture added to '+byId[gid].name); ownSync();
});
$('ownDel').addEventListener('click', ()=>{
  const gid = (typeof tlAt !== 'undefined' && tlAt) || cur; if(!gid) return;
  setArt(gid, null); dbDo('readwrite', st => st.delete(gid), 'art');
  say(byId[gid].name+' is back to its badge'); ownSync();
});
let FILTER = 'all';
const ERA_OF = id => {
  if(FIFA) return /^wc/.test(id) ? 'wc' : /v$/.test(id) ? 'volta' : /^f9/.test(id) ? '90s' : /^f0/.test(id) ? '00s' : /^f1/.test(id) ? '10s' : 'fc';
  const y = (byId[id] && byId[id].year) || 0;
  return y && y<2000 ? '90s' : y<2010 ? '00s' : y<2020 ? '10s' : 'fc';
};
if(!FIFA && $('chips')) $('chips').innerHTML = '<button class="chip on" data-f="all">All</button><button class="chip" data-f="90s">90s</button><button class="chip" data-f="00s">2000s</button><button class="chip" data-f="10s">2010s</button><button class="chip" data-f="fc">2020s</button>';
if(!FIFA){
  const n = GAMES.length, range = window.SERIES_RANGE || '';
  const h = document.querySelector('#stations h2'); if(h) h.textContent = n+' games';
  const how = document.querySelector('#how .c:nth-child(2) p'); if(how) how.textContent = n+' games, from '+range+', playing song by song from YouTube.';
}
function srcLabel(id){ const n = tracksOf(id).length; return n ? n+' songs' : multi(id) ? multi(id).length+' songs' : YTL[id] ? (ytList(id).length ? ytList(id).length+' songs' : 'Full OST') : 'No music'; }
let fxCur = null;
function renderFixtures(){
  const list = GAMES.filter(g => FILTER==='all' || ERA_OF(g.id)===FILTER);
  $('fxl').innerHTML = list.map(g=>{
    const art = ART.get(g.id), on = g.id===cur;
    const right = on ? '<span class="live'+(playing?'':' paused')+'"><i></i>'+(playing?'LIVE':'PAUSED')+'</span>' : '<span class="rt">'+srcLabel(g.id)+'</span>';
    return '<li><button class="fxr'+(has(g.id)?'':' empty')+(on?' on':'')+'" data-g="'+g.id+'" style="--c:'+g.col+'"><span class="yr">'+(FIFA?(g.id.endsWith('v')?'V'+g.id.slice(1,3):g.id.startsWith('wc')?'WC'+g.id.slice(2):g.id.replace(/\D/g,'')):g.short)+'</span><span class="bd">'+(art?'<span class="ph" style="background-image:url(&quot;'+art.url+'&quot;)"></span>':badge(g,'x'+g.id+'-'))+'</span><span class="tx"><span class="nm">'+g.name+'</span><span class="sl">'+(SLOGANS[g.id]||ERAS[g.era])+'</span></span>'+right+'</button></li>';
  }).join('');
  if(cur !== fxCur){ fxCur = cur; requestAnimationFrame(scrollFx) }
}
$('fxl').addEventListener('click', e => { const b = e.target.closest('.fxr'); if(b) tune(b.dataset.g) });
$('chips').addEventListener('click', e => { const c = e.target.closest('.chip'); if(!c) return; FILTER = c.dataset.f; $('chips').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on', x===c)); renderFixtures(); });
function scrollFx(){ const el = $('fxl').querySelector('.fxr.on'); if(!el) return; const L = $('fxl'), t = el.offsetTop - L.offsetTop; if(t < L.scrollTop || t > L.scrollTop + L.clientHeight - el.offsetHeight) L.scrollTop = t - L.clientHeight/2 + el.offsetHeight/2; }
$('sbPlay').addEventListener('click', ()=>togglePlay());
$('sbNext').addEventListener('click', ()=>step(1));
function render(){
  drawWheel($('wheel'), false);
  renderDock();
  renderFixtures();
  renderTimeline();
  $('tiles').innerHTML = GAMES.map(g=>{
    const n = tracksOf(g.id).length;
    const art = ART.get(g.id);
    return '<button class="tile'+(has(g.id)?'':' empty')+(g.id===cur?' on':'')+(art?' pic':'')+'" data-g="'+g.id+'" style="--c:'+g.col+(art?';--pic:url(&quot;'+art.url+'&quot;)':'')+'">'+(art?'':'<span class="wm">'+g.short+'</span>'+badge(g,'t'+g.id+'-'))+'<span class="tx"><span class="nm">'+g.name+'</span><span class="ct" style="display:block">'+(SLOGANS[g.id]||(n?n+' songs':'No music yet'))+'</span></span></button>';
  }).join('');
  const total = [...LIB.values()].filter(t=>t.game!=='uns').length;
  const st = GAMES.filter(g=>has(g.id)).length;
  const yn = GAMES.filter(g=>YTL[g.id]).length;
  $('ytCount').textContent = yn ? yn+' of '+N+' stations have a YouTube link.' : 'No YouTube links yet. Pick a station and paste a link under its lineup.';
  $('stSongs').innerHTML = total+'<small>songs loaded</small>';
  $('stSt').innerHTML = st+'<small>of '+N+' stations ready</small>';
  const uns = tracksOf('uns').length;
  $('unsorted').hidden = !uns; $('unsN').textContent = uns+' songs';
  if(!$('unsSel').options.length) $('unsSel').innerHTML = GAMES.map(g=>'<option value="'+g.id+'">'+g.name+'</option>').join('');
  renderList();
}
function renderList(){
  renderAbout();
  $('artRow').hidden = !cur;
  $('artDel').hidden = !(cur && ART.has(cur));
  $('ytRow').hidden = !cur;
  if(!cur){ $('listH').textContent = 'The lineup'; $('listC').textContent = ''; $('tracks').innerHTML = ''; $('listEmpty').hidden = false; return }
  $('ytFor').textContent = byId[cur].name;
  if(document.activeElement !== $('ytIn')) $('ytIn').value = YTL[cur] ? 'https://youtu.be/'+YTL[cur] : '';
  $('ytClear').hidden = !YTL[cur];
  if(document.activeElement !== $('ytTimes')) $('ytTimes').value = YTT[cur] || '';
  $('ytSwap').checked = !!YTS[cur];
  const nl = ytList(cur).length;
  $('ytTNote').textContent = nl ? nl+' songs saved for '+byId[cur].name : '';
  if(!tracksOf(cur).length && (YTL[cur] || YTV[cur])){
    $('listH').textContent = byId[cur].name + ' lineup';
    $('listEmpty').hidden = true;
    const vl = multi(cur);
    if(vl){
      const live = mode==='yt';
      $('listC').textContent = vl.length+' songs · YouTube';
      $('tracks').innerHTML = vl.map((s,i)=>{
        const on = live && i===ytIdx;
        return '<li class="'+(on?'cur':'')+'"><span class="i">'+(on?'▶':(i+1))+'</span><span class="s">'+(s.artist?esc(s.artist)+' - ':'')+'<span>'+esc(s.title)+'</span></span>'+svc(s.title,s.artist)+'<span class="d">'+fmt(s.dur)+'</span></li>';
      }).join('');
      return;
    }
    const l = ytList(cur);
    if(l.length){
      const live = mode==='yt';
      $('listC').textContent = l.length+' songs · YouTube';
      $('tracks').innerHTML = l.map((s,i)=>{
        const on = live && i===ytIdx, len = l[i+1] ? l[i+1].t - s.t : (ytDur ? ytDur - s.t : 0);
        return '<li class="'+(on?'cur':'')+'"><span class="i">'+(on?'▶':(i+1))+'</span><span class="s">'+(s.artist?esc(s.artist)+' - ':'')+'<span>'+esc(s.title)+'</span></span>'+svc(s.title,s.artist)+'<span class="d">'+(len>0?fmt(len):'')+'</span></li>';
      }).join('');
      return;
    }
    $('listC').textContent = 'YouTube';
    const t = ytTitle || 'Full soundtrack video';
    $('tracks').innerHTML = '<li class="'+(mode==='yt'&&playing?'cur':'')+'"><span class="i">'+(mode==='yt'&&playing?'▶':'1')+'</span><span class="s">'+esc(t)+' <span>· YouTube</span></span><span class="d">'+(ytDur?fmt(ytDur):'')+'</span></li>';
    return;
  }
  const list = order.length ? order : tracksOf(cur);
  $('listH').textContent = byId[cur].name + ' lineup';
  const secs = list.reduce((s,t)=>s+(t.dur||0),0);
  $('listC').textContent = list.length ? list.length+' songs'+(secs?' · '+Math.round(secs/60)+' min loop':'') : '';
  $('listEmpty').hidden = !!list.length;
  $('listEmpty').textContent = 'No songs loaded for '+byId[cur].name+' yet.';
  $('tracks').innerHTML = list.map((t,i)=>'<li class="'+(order.length && i===idx?'cur':'')+'"><span class="i">'+(order.length && i===idx?'▶':(i+1))+'</span><span class="s">'+(artistOf(t)?esc(artistOf(t))+' - ':'')+'<span>'+esc(label(t))+'</span></span>'+svc(label(t),artistOf(t))+'<span class="d">'+(t.dur?fmt(t.dur):'')+'</span></li>').join('');
}
$('tiles').addEventListener('click', e => { const t = e.target.closest('.tile'); if(t) tune(t.dataset.g) });

/* ---------- YouTube stations ---------- */
let player = null, spare = null, swapSeq = 0, ytp = null, ytTitle = '', ytAuthor = '', ytDur = 0, ytSeek = false, ytIdx = -1;
function meta(title, artist){
  if(!('mediaSession' in navigator)) return;
  const art = ART.get(cur);
  try{ navigator.mediaSession.metadata = new MediaMetadata({title, artist, album:byId[cur].name+' · PressX FM', artwork: art ? [{src:art.url}] : []}) }catch(x){}
}
function ytAt(){
  const l = ytList(cur); let c = 0;
  try{ c = player.getCurrentTime() || 0 }catch(e){}
  let i = 0;
  for(let k=0;k<l.length;k++){ if(l[k].t <= c + 0.5) i = k; else break }
  return i;
}
function ytTick(force){
  if(mode!=='yt' || !cur || !player || multi(cur)) return;
  const l = ytList(cur); if(!l.length) return;
  const i = ytAt(); if(i===ytIdx && !force) return;
  if(/\(removed from this video\)/i.test(l[i].title)){   // the uploader cut this song: jump past the gap
    if(l[i+1]) player.seekTo(l[i+1].t, true); else player.seekTo(0, true);
    return;
  }
  ytIdx = i; const s = l[i];
  show(s.title, s.artist || ytAuthor); renderList(); meta(s.title, s.artist || ytAuthor);
}
function ytReady(){
  if(ytp) return ytp;
  ytp = new Promise((res, rej) => {
    if(window.YT && YT.Player) return mk();
    window.onYouTubeIframeAPIReady = mk;
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { ytp = null; rej(new Error('blocked')) };
    document.head.appendChild(s);
    setTimeout(()=>{ if(!player || !spare){ ytp = null; rej(new Error('timeout')) } }, 15000);
    function mk(){
      // Two players: the live one, and a standby that loads the next station silently, so switching has no gap
      let n = 0; const done = () => { if(++n === 2){ player = a; spare = b; vis(); res(player) } };
      const opts = id => ({width:'100%', height:'100%',
        playerVars:{playsinline:1, controls:0, disablekb:1, rel:0, iv_load_policy:3, fs:0},
        events:{onReady:done, onStateChange:ytState, onError:ytErr}});
      const a = new YT.Player('yt', opts()), b = new YT.Player('yt2', opts());
    }
  });
  return ytp;
}
function vis(){ try{ player.getIframe().classList.remove('yt-off'); spare.getIframe().classList.add('yt-off'); player.setVolume(Math.round(+$('vol').value*100)); spare.setVolume(0) }catch(e){} }
function ytLoad(id, at, seq){   // start a video; if a station is already playing, load it on the standby and swap when it starts
  if(mode==='yt' && playing && spare){ swapSeq = seq; spare.setVolume(0); spare.loadVideoById({videoId:id, startSeconds:at||0});
    setTimeout(()=>{ if(swapSeq === seq && seq === tuneSeq){ try{ player.stopVideo() }catch(e){} [player, spare] = [spare, player]; swapSeq = 0; vis(); try{ player.playVideo() }catch(e){} } }, 8000); return }
  swapSeq = 0; player.loadVideoById({videoId:id, startSeconds:at||0});
}
// warm YouTube up as soon as the page opens, so the first station starts fast too
setTimeout(()=>{ ytReady().catch(()=>{}) }, 300);
const livePos = (gid, d) => (Date.now()/1000 + hash(gid) % 100000) % d;
async function ytTune(gid, seq){
  if(mode !== 'yt') stop();
  mode = 'yt';
  show('Tuning in…', 'YouTube');
  try{ await ytReady() }catch(e){
    if(seq === tuneSeq){ $('vidBox').hidden = true; show('YouTube can\'t play here', 'It plays once the site is on your own web address'); say('Claude\'s preview blocks YouTube. Put the site on Vercel and this station will play.') }
    return;
  }
  if(seq !== tuneSeq) return;
  if(multi(gid)){
    const [vl, i, t] = stationNow(gid);   // pick up wherever the station is now
    ytTitle = ''; ytDur = 0; ytSeek = false; ytIdx = i;
    $('vidBox').hidden = false;
    ytLoad(vl[i].id, t, seq);
    renderList();
    return;
  }
  const id = YTL[gid], d = +ls('fifa-radio-dur-'+id) || 0;
  ytTitle = ''; ytDur = d; ytSeek = !d; ytIdx = -1;
  $('vidBox').hidden = false;
  ytLoad(id, d ? livePos(gid, d) : 0, seq);
  renderList();
}
function ytState(e){
  if(mode === 'custom'){ cuState(e); return }
  if(mode !== 'yt') return;
  if(e.target === spare){
    if(e.data === YT.PlayerState.PLAYING && swapSeq && swapSeq === tuneSeq){
      try{ player.stopVideo() }catch(err){}
      [player, spare] = [spare, player]; swapSeq = 0; vis();
    } else return;
  } else if(e.target !== player || swapSeq) return;   // ignore the old station while the new one loads
  if(e.data === YT.PlayerState.PLAYING){
    playing = true; setPlay(true); say('');
    const vl = multi(cur);
    if(vl){ const s = vl[ytIdx] || vl[0]; show(s.title, s.artist); renderList(); meta(s.title, s.artist); return }
    const d = player.getDuration();
    if(d > 0){ ytDur = d; if(ytSeek){ ytSeek = false; ls('fifa-radio-dur-'+YTL[cur], String(Math.floor(d))); player.seekTo(livePos(cur, d), true) } }
    const vd = player.getVideoData ? player.getVideoData() : {};
    ytTitle = vd.title || 'Full soundtrack video'; ytAuthor = vd.author || 'YouTube';
    if(ytList(cur).length){ ytIdx = -1; ytTick(true) }
    else { show(ytTitle, ytAuthor); renderList(); meta(ytTitle, ytAuthor) }
  } else if(e.data === YT.PlayerState.PAUSED){ playing = false; setPlay(false); renderList() }
  else if(e.data === YT.PlayerState.ENDED){
    const vl = multi(cur);
    if(vl){ ytNext() }
    else { player.seekTo(0, true); player.playVideo() }
  }
  else if(e.data === YT.PlayerState.CUED || e.data === -1){ setTimeout(()=>{ if(mode==='yt' && !playing) say('Press play to start the station') }, 2500) }
}
function ytErr(e){
  if(mode === 'custom'){ if(e && e.target === player) cuNext(1, true); return }
  if(mode !== 'yt') return;
  const vl = multi(cur);
  if(e && e.target === spare && swapSeq){ if(vl) ytNext(spare); return }
  if(e && (e.target !== player || swapSeq)) return;
  if(vl && player){ ytNext(); return }   // skip a song video that won't play
  playing = false; setPlay(false);
  show('That video won\'t play here', 'Its owner may have turned off embedding. Try another link.');
}
function ytStop(){ swapSeq = 0; for(const p of [player, spare]) if(p && p.stopVideo){ try{ p.stopVideo() }catch(e){} } if(mode==='yt'){ playing = false; setPlay(false) } mode = 'file'; $('vidBox').hidden = true }

$('ytSave').addEventListener('click', () => {
  if(!cur) return;
  const id = ytId($('ytIn').value);
  if(!id){ say('That doesn\'t look like a YouTube video link'); return }
  YTL[cur] = id; saveYT(); render(); say('YouTube link saved for '+byId[cur].name);
  if(!tracksOf(cur).length) tune(cur);
});
$('ytIn').addEventListener('keydown', e => { if(e.key==='Enter'){ e.preventDefault(); $('ytSave').click() } });
$('ytClear').addEventListener('click', () => {
  if(!cur) return; const gid = cur; delete YTL[gid]; saveYT();
  if(mode==='yt') ytStop();
  render(); tune(gid, true); say('Link removed from '+byId[gid].name);
});
$('ytTSave').addEventListener('click', () => {
  if(!cur) return;
  const txt = $('ytTimes').value.trim(), gid = cur;
  if(!txt){ delete YTT[gid]; saveYTT(); renderList(); say('Song list removed from '+byId[gid].name); return }
  const sw = $('ytSwap').checked;
  const l = parseTimes(txt, sw);
  if(!l.length){ say('I couldn\'t find any start times. Each line needs one, like 3:47 Artist - Song'); return }
  YTT[gid] = txt; saveYTT();
  if(sw) YTS[gid] = 1; else delete YTS[gid]; saveYTS(); ytIdx = -1;
  renderList(); ytTick(true);
  say('Saved '+l.length+' songs for '+byId[gid].name);
});
$('ytSwap').addEventListener('change', e => {
  if(!cur || !YTT[cur]) return;
  if(e.target.checked) YTS[cur] = 1; else delete YTS[cur]; saveYTS();
  ytIdx = -1; renderList(); ytTick(true);
});
$('ytCopy').addEventListener('click', async () => {
  const ids = GAMES.filter(g=>YTL[g.id]).map(g=>g.id);
  if(!ids.length){ say('Add a YouTube link to a station first'); return }
  const txt = JSON.stringify({links:Object.fromEntries(ids.map(id=>[id,YTL[id]])), songs:Object.fromEntries(ids.filter(id=>YTT[id]).map(id=>[id,YTT[id]])), songFirst:Object.keys(YTS).filter(id=>YTS[id])});
  try{ await navigator.clipboard.writeText(txt); say('Copied. Paste it to Claude to build your links and song lists into the site.') }
  catch(e){ $('ytOut').hidden = false; $('ytOut').value = txt; $('ytOut').select(); say('Copy the links from the box') }
});

/* ---------- station pictures ---------- */
function setArt(gid, blob){
  const old = ART.get(gid); if(old && !old.remote) URL.revokeObjectURL(old.url);
  if(blob) ART.set(gid, {blob, url:URL.createObjectURL(blob)});
  else if(REMOTE[gid]) ART.set(gid, {url:REMOTE[gid], remote:true});
  else ART.delete(gid);
  render();
  if(gid===cur){ $('npArt').innerHTML = badge(byId[cur], 'n'); $('cArt').innerHTML = badge(byId[cur], 'c') }
}
$('artBtn').addEventListener('click', ()=>$('artIn').click());
$('artIn').addEventListener('change', e => {
  const f = e.target.files[0]; e.target.value = '';
  if(!f || !cur) return;
  if(!(f.type||'').startsWith('image/')){ say('That file isn\'t a picture'); return }
  const gid = cur; setArt(gid, f);
  dbDo('readwrite', st => st.put({id:gid, blob:f}), 'art');
  say('Picture added to '+byId[gid].name);
});
$('artDel').addEventListener('click', () => {
  if(!cur) return; const gid = cur; setArt(gid, null);
  dbDo('readwrite', st => st.delete(gid), 'art');
  say(byId[gid].name+' is back to its badge');
});

/* ---------- start ---------- */
if(ls('fifa-radio-remember')==='0') $('remember').checked = false;
render(); show('Nothing playing', 'Pick a station to tune in'); ownSync();
dbDo('readonly', st => st.getAll(), 'art').then(list => {
  if(list && list.length){ list.forEach(a=>{ if(a.blob && byId[a.id]) ART.set(a.id, {blob:a.blob, url:URL.createObjectURL(a.blob)}) }); render() }
});
/* hand-picked covers: these always win over the automatic ones */
const COVER_URL = {mp01:'https://images.igdb.com/igdb/image/upload/t_720p/co22qr.webp', mp02:'https://images.igdb.com/igdb/image/upload/t_720p/co21yt.webp', mp03:'https://images.igdb.com/igdb/image/upload/t_720p/co21yu.webp', sb01:'https://images.igdb.com/igdb/image/upload/t_720p/cocz1i.webp', mt01:'https://images.igdb.com/igdb/image/upload/t_720p/co6djx.webp', hx01:'https://images.igdb.com/igdb/image/upload/t_720p/co2r2r.webp', hx02:'https://images.igdb.com/igdb/image/upload/t_720p/co1x77.webp', hx03:'https://images.igdb.com/igdb/image/upload/t_720p/co1xhc.webp', pd01:'https://images.igdb.com/igdb/image/upload/t_720p/co77xv.webp', dk01:'https://images.igdb.com/igdb/image/upload/t_720p/co1wgj.webp', d601:'https://images.igdb.com/igdb/image/upload/t_720p/co289i.webp', ge01:'https://images.igdb.com/igdb/image/upload/t_720p/cocckw.webp', sm01:'https://images.igdb.com/igdb/image/upload/t_cover_big/co721v.webp', mk01:'https://images.igdb.com/igdb/image/upload/t_720p/co67hm.webp', zo01:'https://images.igdb.com/igdb/image/upload/t_cover_big/co3nnx.webp', wr01:'https://images.igdb.com/igdb/image/upload/t_720p/coa9f0.webp', cr02:'https://images.igdb.com/igdb/image/upload/t_720p/co86a1.webp', cr01:'https://images.igdb.com/igdb/image/upload/t_720p/co87bs.webp', cr03:'https://images.igdb.com/igdb/image/upload/t_720p/co86a6.webp'};
for(const [id, url] of Object.entries(COVER_URL)){ if(byId[id] && !ART.has(id)){ REMOTE[id] = url; ART.set(id, {url, remote:true, fixed:true}) } }
/* cover art from IGDB (only works on the live site, where /api/covers exists) */
fetch('/api/covers?ids='+encodeURIComponent(GAMES.map(g => g.id).join(','))).then(r => r.ok ? r.json() : null).then(j => {
  if(!j || !j.covers) return;
  let n = 0;
  for(const [id, url] of Object.entries(j.covers)){ if(!byId[id] || !url || COVER_URL[id]) continue; REMOTE[id] = url; if(!ART.has(id) || ART.get(id).remote){ ART.set(id, {url, remote:true}); n++ } }
  if(n){ render(); ownSync(); for(const k of Object.keys(BG)) delete BG[k]; if(cur) setBg(cur) }
}).catch(()=>{}).then(wikiCovers);

/* backup covers: any game IGDB didn't cover gets its box art from Wikipedia */
const WIKI_ALIAS = {sx12:'SSX (2012 video game)', rl01:'Rocket League', tw01:'Tiger Woods PGA Tour 2004',
  nf04:'Need for Speed: Most Wanted (2005 video game)', nf13:'Need for Speed: Most Wanted (2012 video game)',
  nf10:'Need for Speed: Hot Pursuit (2010 video game)', nf15:'Need for Speed (2015 video game)', dt02:'Colin McRae: Dirt 2', dt05:'Dirt 5'};
async function wikiCovers(){
  const todo = GAMES.filter(g => !ART.has(g.id));
  if(!todo.length) return;
  const ask = async list => {
    const out = {};
    for(let i=0; i<list.length; i+=40){
      const part = list.slice(i, i+40);
      try{
        const j = await (await fetch('https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&pilicense=any&piprop=thumbnail&pithumbsize=600&redirects=1&format=json&origin=*&titles='+encodeURIComponent(part.map(x=>x[1]).join('|')))).json();
        const q = j.query || {}, map = {};
        (q.normalized||[]).concat(q.redirects||[]).forEach(r => map[r.from] = r.to);
        const img = {}; Object.values(q.pages||{}).forEach(p => { if(p.thumbnail) img[p.title] = p.thumbnail.source });
        part.forEach(([id, t]) => { let k = t; for(let n=0; n<3 && map[k]; n++) k = map[k]; if(img[k]) out[id] = img[k] });
      }catch(e){}
    }
    return out;
  };
  let found = await ask(todo.map(g => [g.id, WIKI_ALIAS[g.id] || g.name]));
  const miss = todo.filter(g => !found[g.id]);
  if(miss.length) Object.assign(found, await ask(miss.map(g => [g.id, g.name+' (video game)'])));
  let n = 0;
  for(const [id, url] of Object.entries(found)){ if(ART.has(id)) continue; REMOTE[id] = url; ART.set(id, {url, remote:true}); n++ }
  if(n){ render(); ownSync(); for(const k of Object.keys(BG)) delete BG[k]; if(cur) setBg(cur) }
}
dbDo('readonly', st => st.getAll()).then(recs => {
  if(recs && recs.length){ recs.forEach(r=>{ if(r.file) LIB.set(r.id, r) }); render(); }
});

/* ---------- song list popup (tap "17 songs" in the bottom bar) ---------- */
function openSongs(){
  if(!cur) return;
  $('modT').textContent = byId[cur].name;
  $('modN').textContent = srcLabel(cur);
  $('modL').innerHTML = $('tracks').innerHTML;
  $('songsMod').hidden = false;
  const on = $('modL').querySelector('li.cur'); if(on) on.scrollIntoView({block:'center'});
  $('modX').focus();
}
function closeSongs(){ $('songsMod').hidden = true }
document.addEventListener('click', e=>{
  if(e.target.closest('#dkSongs')){ openSongs(); return }
  if(e.target.id === 'songsMod' || e.target.closest('#modX')) closeSongs();
});
document.addEventListener('keydown', e=>{ if(e.key === 'Escape' && !$('songsMod').hidden){ closeSongs(); e.stopPropagation() } }, true);

/* ---------- Custom mode: pick any song, skip, seek, and save favorites to My Mixtape ---------- */
const CU = {open:false, tab:'station', gid:null, list:[], i:-1, shuffle:ls('pressx-shuffle')==='1', repeat:ls('pressx-repeat')==='1', src:'', drag:false};
let LIKES = []; try{ LIKES = JSON.parse(ls('pressx-likes') || '[]').filter(l => l && l.id) }catch(e){ LIKES = [] }
{ const now = Date.now(); LIKES.forEach((l, i) => { if(!l.added) l.added = now - i * 1000 }) }  // older saves: keep their order as "recently added"
/* My Mixtape sorting: custom (drag to reorder), recently added, game, year, title, time */
CU.ms = ls('pressx-mixsort') || 'custom'; CU.md = +(ls('pressx-mixdir') || 1);
const MIXSORTS = [['custom','My order'],['recent','Recently added'],['game','Game'],['year','Year'],['title','Title'],['time','Time']];
const gIdx = id => GAMES.findIndex(g => g.id === id);
function mixList(){
  const base = myLikes(), pos = new Map(base.map((s, i) => [s, i])), d = CU.md;
  const tie = (a, b) => pos.get(a) - pos.get(b);
  const cmp = {
    custom: null,
    recent: (a, b) => d * ((b.added||0) - (a.added||0)) || tie(a, b),
    game:   (a, b) => d * byId[a.g].name.localeCompare(byId[b.g].name, undefined, {numeric:true}) || tie(a, b),
    year:   (a, b) => d * (((byId[a.g].year||0) - (byId[b.g].year||0)) || (gIdx(a.g) - gIdx(b.g))) || tie(a, b),
    title:  (a, b) => d * String(a.title).localeCompare(String(b.title), undefined, {sensitivity:'base'}) || tie(a, b),
    time:   (a, b) => d * ((a.dur||0) - (b.dur||0)) || tie(a, b),
  }[CU.ms];
  return cmp ? base.slice().sort(cmp) : base;
}
function mixSort(k){
  if(CU.ms === k && k !== 'custom') CU.md = -CU.md; else { CU.ms = k; CU.md = 1 }
  ls('pressx-mixsort', CU.ms); ls('pressx-mixdir', String(CU.md)); cuRender();
}
function mixMove(from, to){   // drag result: the order on screen becomes "My order"
  const view = mixList(); const [m] = view.splice(from, 1); view.splice(to, 0, m);
  const shown = new Set(view); LIKES = view.concat(LIKES.filter(l => !shown.has(l)));
  CU.ms = 'custom'; CU.md = 1; ls('pressx-mixsort', 'custom'); ls('pressx-mixdir', '1'); saveLikes(); cuRender();
}
const cuOk = gid => !!(byId[gid] && YTV[gid] && YTV[gid].length);
const songsOf = gid => (YTV[gid] || []).map(s => ({id:s.id, dur:s.dur, title:s.title, artist:s.artist, g:gid}));
const myLikes = () => LIKES.filter(l => byId[l.g]);
const liked = s => LIKES.some(l => l.id === s.id && l.g === s.g);
const mins = list => { const m = Math.round(list.reduce((t,s)=>t+(s.dur||0),0)/60); return m >= 60 ? Math.floor(m/60)+' hr '+(m%60)+' min' : m+' min' };
function cuShuffle(list, first){
  const b = list.slice(); for(let i=b.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [b[i],b[j]] = [b[j],b[i]] }
  if(first){ const k = b.findIndex(s => s.id===first.id && s.g===first.g); if(k > 0) [b[0], b[k]] = [b[k], b[0]] }
  return b;
}
function saveLikes(){ ls('pressx-likes', JSON.stringify(LIKES)); const n = myLikes().length; $('cuMixN').textContent = n || '' }
function toggleLike(s){
  const k = LIKES.findIndex(l => l.id === s.id && l.g === s.g);
  if(k >= 0) LIKES.splice(k, 1); else LIKES.unshift({id:s.id, g:s.g, title:s.title, artist:s.artist, dur:s.dur, added:Date.now()});
  saveLikes(); cuRender();
}
const HEART = on => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-8.6C1.2 8.3 3 5 6.4 5c2 0 3.3 1.1 4 2.3.3.5.9.5 1.2 0C12.3 6.1 13.6 5 15.6 5 19 5 20.8 8.3 19.2 11.4 17 15.6 12 20 12 20z" '+(on?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="1.8"')+'/></svg>';
const playingNow = () => mode==='custom' && CU.list[CU.i];
const isNow = s => { const p = playingNow(); return p && p.id === s.id && p.g === s.g };

function cuOpen(){
  CU.open = true; $('cu').hidden = false; document.body.classList.add('in-custom');
  $('swLive').classList.remove('on'); $('swCustom').classList.add('on');
  if(!CU.gid) CU.gid = cuOk(cur) ? cur : (GAMES.find(g=>cuOk(g.id)) || {}).id;
  saveLikes(); cuRender(); cuBar();
}
function cuClose(){
  CU.open = false; $('cu').hidden = true; document.body.classList.remove('in-custom');
  $('swCustom').classList.remove('on'); $('swLive').classList.add('on');
  if(mode === 'custom'){ mode = 'yt'; CU.list = []; CU.i = -1; const gid = cur || CU.gid; if(gid) tune(gid, true); else ytStop() }
}
async function cuPlay(list, i, src){
  if(!list.length) return;
  CU.list = list; CU.i = Math.max(0, Math.min(i, list.length-1)); CU.src = src;
  try{ await ytReady() }catch(e){ say('YouTube can\'t play here. It plays once the site is on your own web address.'); return }
  tuneSeq++; swapSeq = 0;
  if(mode !== 'custom'){ stop(); try{ spare.stopVideo() }catch(e){} }
  mode = 'custom'; $('vidBox').hidden = false;
  cuLoad();
}
function cuLoad(){
  const s = CU.list[CU.i]; if(!s) return;
  try{ player.loadVideoById({videoId:s.id}); player.setVolume(Math.round(+$('vol').value*100)) }catch(e){}
  show(s.title, s.artist); meta(s.title, s.artist);
  cuRender(); cuBar();
}
function cuNext(d, auto){
  if(mode !== 'custom' || !CU.list.length) return;
  let n = CU.i + (d || 1);
  if(n >= CU.list.length){
    if(auto && !CU.repeat){ try{ player.stopVideo() }catch(e){} playing = false; setPlay(false); cuBar(); return }
    n = 0; if(CU.shuffle) CU.list = cuShuffle(CU.list);
  }
  if(n < 0) n = CU.list.length - 1;
  CU.i = n; cuLoad();
}
function cuPrev(){
  if(mode !== 'custom') return;
  let t = 0; try{ t = player.getCurrentTime() || 0 }catch(e){}
  if(t > 3){ try{ player.seekTo(0, true) }catch(e){} return }
  cuNext(-1);
}
function cuToggle(){
  if(mode !== 'custom'){ const l = CU.tab==='mix' ? mixList() : songsOf(CU.gid); if(l.length) cuPlay(CU.shuffle ? cuShuffle(l) : l, 0, CU.tab); return }
  try{ if(playing) player.pauseVideo(); else player.playVideo() }catch(e){}
}
function cuState(e){
  if(e.target !== player) return;
  if(e.data === YT.PlayerState.PLAYING){ playing = true; setPlay(true); say('') }
  else if(e.data === YT.PlayerState.PAUSED){ playing = false; setPlay(false) }
  else if(e.data === YT.PlayerState.ENDED){ cuNext(1, true); return }
  cuBar(); cuRender();
}

function cuRow(s, i, showGame){
  const now = isNow(s);
  return '<li class="cu-r'+(now?' now':'')+'" data-i="'+i+'">'
    + '<span class="cu-n">'+(showGame ? '<i class="cu-grip" title="Drag to reorder" aria-hidden="true"></i>' : '')+'<span class="cu-ni">'+(now ? '<i class="cu-eq'+(playing?' on':'')+'"><b></b><b></b><b></b></i>' : (i+1))+'</span></span>'
    + '<span class="cu-tt"><b>'+esc(s.title)+'</b><small>'+esc(s.artist || '')+(showGame ? ' · '+esc(byId[s.g].name) : '')+'</small></span>'
    + '<span class="cu-d">'+fmt(s.dur)+'</span>'
    + '<button class="cu-like'+(liked(s)?' on':'')+'" data-like="'+i+'" aria-label="'+(liked(s)?'Remove from My Mixtape':'Add to My Mixtape')+'" aria-pressed="'+liked(s)+'">'+HEART(liked(s))+'</button>'
    + '</li>';
}
function cuRender(){
  if(!CU.open) return;
  const mix = CU.tab === 'mix';
  $('cuTabSt').classList.toggle('on', !mix); $('cuTabMix').classList.toggle('on', mix);
  $('cuTabSt').setAttribute('aria-selected', !mix); $('cuTabMix').setAttribute('aria-selected', mix);
  $('cuPick').hidden = mix;
  const sel = $('cuPick');
  if(!sel.options.length) sel.innerHTML = GAMES.filter(g=>cuOk(g.id)).map(g=>'<option value="'+g.id+'">'+esc(g.name)+'</option>').join('');
  if(CU.gid) sel.value = CU.gid;
  const list = mix ? mixList() : songsOf(CU.gid);
  $('cuSort').hidden = !mix || !list.length; $('cu').classList.toggle('cu-mixing', mix);
  const arrow = k => CU.ms === k && k !== 'custom' ? (CU.md > 0 ? ' ↑' : ' ↓') : '';
  if(mix) $('cuSort').innerHTML = '<span>Sort</span>' + MIXSORTS.map(([k, t]) => '<button type="button" data-sort="'+k+'" class="'+(CU.ms===k?'on':'')+'" aria-pressed="'+(CU.ms===k)+'">'+t+arrow(k)+'</button>').join('') + (CU.ms==='custom' ? '<em>Drag ⠿ to reorder</em>' : '');
  $('cuColT').textContent = 'Title' + (mix ? arrow('title') : ''); $('cuColD').textContent = 'Time' + (mix ? arrow('time') : '');
  if(mix){
    $('cuArt').innerHTML = '<span class="cu-mixart">'+HEART(true)+'</span>';
    $('cuKick').textContent = 'Your playlist';
    $('cuName').textContent = 'My Mixtape';
    $('cuSub').textContent = list.length ? list.length+' songs · '+mins(list)+' · saved in this browser' : 'Empty for now';
  } else {
    const g = byId[CU.gid];
    $('cuArt').innerHTML = g ? badge(g, 'c') : '';
    $('cuKick').textContent = g ? (SLOGANS[g.id] || ERAS[g.era] || '') : '';
    $('cuName').textContent = g ? g.name : '';
    $('cuSub').textContent = list.length+' songs · '+mins(list);
  }
  $('cuPlayAll').disabled = $('cuShufAll').disabled = !list.length;
  $('cuEmpty').hidden = !(mix && !list.length);
  $('cuList').innerHTML = list.map((s,i)=>cuRow(s, i, mix)).join('');
  // up next
  const nxt = mode==='custom' ? CU.list.slice(CU.i+1, CU.i+11) : [];
  const p = playingNow();
  $('cuNowRow').innerHTML = p ? '<b>'+esc(p.title)+'</b><small>'+esc(p.artist||'')+' · '+esc(byId[p.g].name)+'</small>' : '<small>Nothing yet. Pick a song.</small>';
  $('cuNext').innerHTML = nxt.length ? nxt.map(s=>'<li><b>'+esc(s.title)+'</b><small>'+esc(s.artist||'')+'</small><span>'+fmt(s.dur)+'</span></li>').join('') : '<li class="cu-none"><small>'+(p ? (CU.repeat ? 'Back to the top next' : 'That\'s the last song') : 'Songs you play show up here')+'</small></li>';
}
function cuBar(){
  if(!CU.open) return;
  const p = playingNow();
  $('cuBT').textContent = p ? p.title : 'Pick a song';
  $('cuBA').textContent = p ? (p.artist||'')+' · '+byId[p.g].name : '';
  $('cuBArt').innerHTML = p ? badge(byId[p.g], 'n') : '';
  $('cuBIco').innerHTML = (mode==='custom' && playing) ? '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>' : '<path d="M7 4v16l13-8z"/>';
  $('cuBPlay').setAttribute('aria-label', mode==='custom' && playing ? 'Pause' : 'Play');
  $('cuShuf').classList.toggle('on', CU.shuffle); $('cuShuf').setAttribute('aria-pressed', CU.shuffle);
  $('cuRep').classList.toggle('on', CU.repeat); $('cuRep').setAttribute('aria-pressed', CU.repeat);
  const lk = $('cuBLike'); lk.hidden = !p; if(p){ lk.classList.toggle('on', liked(p)); lk.innerHTML = HEART(liked(p)); lk.setAttribute('aria-pressed', liked(p)) }
  $('cuVol').value = $('vol').value;
}
setInterval(() => {
  if(!CU.open || mode !== 'custom' || CU.drag || !player || !player.getCurrentTime) return;
  let t = 0, d = 0; try{ t = player.getCurrentTime() || 0; d = player.getDuration() || (CU.list[CU.i]||{}).dur || 0 }catch(e){}
  $('cuSeek').max = Math.max(1, Math.floor(d)); $('cuSeek').value = Math.floor(t);
  $('cuT0').textContent = fmt(t); $('cuT1').textContent = fmt(d);
  $('cuSeek').style.setProperty('--p', (d ? t/d*100 : 0)+'%');
}, 500);

$('swCustom').addEventListener('click', () => { if(!CU.open) cuOpen() });
$('swLive').addEventListener('click', () => { if(CU.open) cuClose() });
$('cuTabSt').addEventListener('click', () => { CU.tab = 'station'; cuRender() });
$('cuTabMix').addEventListener('click', () => { CU.tab = 'mix'; cuRender() });
$('cuSort').addEventListener('click', e => { const b = e.target.closest('[data-sort]'); if(b) mixSort(b.dataset.sort) });
$('cuColT').addEventListener('click', () => { if(CU.tab === 'mix') mixSort('title') });
$('cuColD').addEventListener('click', () => { if(CU.tab === 'mix') mixSort('time') });
/* drag a song by its grip to reorder My Mixtape (mouse and touch) */
(() => {
  let dr = null;
  const L = $('cuList');
  const clear = () => L.querySelectorAll('.drop-a,.drop-b').forEach(x => x.classList.remove('drop-a','drop-b'));
  L.addEventListener('pointerdown', e => {
    const g = e.target.closest('.cu-grip'); if(!g || CU.tab !== 'mix') return;
    const li = g.closest('.cu-r'); e.preventDefault();
    dr = {from: +li.dataset.i, li, to: +li.dataset.i, id: e.pointerId};
    li.classList.add('dragging'); L.classList.add('is-dragging'); g.setPointerCapture(e.pointerId);
  });
  L.addEventListener('pointermove', e => {
    if(!dr || e.pointerId !== dr.id) return;
    const r = L.getBoundingClientRect();
    if(e.clientY < r.top + 40) L.scrollTop -= 12; else if(e.clientY > r.bottom - 40) L.scrollTop += 12;
    const el = document.elementFromPoint(r.left + 40, Math.max(r.top + 1, Math.min(r.bottom - 1, e.clientY)));
    const row = el && el.closest('.cu-r'); if(!row || row.parentNode !== L) return;
    clear(); const b = row.getBoundingClientRect(), after = e.clientY > b.top + b.height / 2, i = +row.dataset.i;
    row.classList.add(after ? 'drop-a' : 'drop-b');
    let to = after ? i + 1 : i; if(to > dr.from) to--; dr.to = to;
  });
  const end = e => {
    if(!dr || e.pointerId !== dr.id) return;
    const d = dr; dr = null; clear(); d.li.classList.remove('dragging'); L.classList.remove('is-dragging');
    CU.justDragged = true; setTimeout(() => CU.justDragged = false, 0);
    if(d.to !== d.from) mixMove(d.from, d.to);
  };
  L.addEventListener('pointerup', end); L.addEventListener('pointercancel', end);
})();
$('cuPick').addEventListener('change', e => { CU.gid = e.target.value; cuRender(); $('cuList').scrollTop = 0 });
$('cuPlayAll').addEventListener('click', () => { const l = CU.tab==='mix' ? mixList() : songsOf(CU.gid); cuPlay(CU.shuffle ? cuShuffle(l) : l, 0, CU.tab) });
$('cuShufAll').addEventListener('click', () => { CU.shuffle = true; ls('pressx-shuffle','1'); const l = CU.tab==='mix' ? mixList() : songsOf(CU.gid); cuPlay(cuShuffle(l), 0, CU.tab) });
$('cuList').addEventListener('click', e => {
  if(CU.justDragged){ CU.justDragged = false; return }
  const l = CU.tab==='mix' ? mixList() : songsOf(CU.gid);
  const lb = e.target.closest('[data-like]'); if(lb){ toggleLike(l[+lb.dataset.like]); cuBar(); return }
  const r = e.target.closest('.cu-r'); if(!r) return;
  const i = +r.dataset.i, s = l[i];
  if(isNow(s)){ cuToggle(); return }
  if(CU.shuffle) cuPlay(cuShuffle(l, s), 0, CU.tab); else cuPlay(l, i, CU.tab);
});
$('cuBPlay').addEventListener('click', cuToggle);
$('cuBNext').addEventListener('click', () => cuNext(1));
$('cuBPrev').addEventListener('click', cuPrev);
$('cuShuf').addEventListener('click', () => {
  CU.shuffle = !CU.shuffle; ls('pressx-shuffle', CU.shuffle?'1':'0');
  if(mode==='custom' && CU.list.length){ const p = CU.list[CU.i]; const base = CU.src==='mix' ? myLikes() : songsOf(p.g); CU.list = CU.shuffle ? cuShuffle(base, p) : base; CU.i = Math.max(0, CU.list.findIndex(s=>s.id===p.id && s.g===p.g)) }
  cuBar(); cuRender();
});
$('cuRep').addEventListener('click', () => { CU.repeat = !CU.repeat; ls('pressx-repeat', CU.repeat?'1':'0'); cuBar(); cuRender() });
$('cuBLike').addEventListener('click', () => { const p = playingNow(); if(p){ toggleLike(p); cuBar() } });
$('cuSeek').addEventListener('input', e => { CU.drag = true; $('cuT0').textContent = fmt(+e.target.value); e.target.style.setProperty('--p', (+e.target.value / (+e.target.max||1) * 100)+'%') });
$('cuSeek').addEventListener('change', e => { CU.drag = false; try{ player.seekTo(+e.target.value, true) }catch(err){} });
$('cuVol').addEventListener('input', e => { $('vol').value = e.target.value; $('vol').dispatchEvent(new Event('input')) });
saveLikes();
if(/[?&#]custom\b/.test(location.search + location.hash)) cuOpen();

/* ---------- game picker: press or hold X ---------- */
const GP = {open:false, hl:null, downAt:0, wasOpen:false, moved:false, holding:false};
function gpBuild(){
  if($('gpGrid').dataset.built) return;
  $('gpGrid').dataset.built = '1';
  const S = SL[SKEY] || {};
  $('gpIcon').innerHTML = S.icon || '';
  $('gpName').textContent = (S.name || window.SERIES_NAME || '') + ' Radio';
  $('gpSub').textContent = GAMES.length+' stations · '+(S.range || window.SERIES_RANGE || '');
  $('gpGrid').innerHTML = GAMES.map(g=>'<button class="gp-i" data-g="'+g.id+'" role="option" aria-label="'+esc(g.name)+'"><span class="gp-b">'+badge(g,'gp'+g.id+'-')+'</span><span class="gp-n">'+esc(g.name)+'</span></button>').join('');
  GAMES.forEach(g => gpCov(g.id, u => { const b = $('gpGrid').querySelector('.gp-i[data-g="'+g.id+'"]'); if(!b || !u) return; b.classList.add('has-cov'); b.querySelector('.gp-b').style.backgroundImage = 'url("'+u+'")' }));
}
/* the same cover pictures as the game tiles (img/covers/<code>.jpg/.png/.webp) replace the badges in the picker */
const GPCOV = {};
function gpCov(id, done){
  if(!(id in GPCOV)) GPCOV[id] = coverFind(id).then(u => { if(u) return u; const a = ART.get(id); return a && a.url || null });
  GPCOV[id].then(done);
}
function gpPaint(){
  $('gpGrid').querySelectorAll('.gp-i').forEach(b=>{ const id = b.dataset.g; b.classList.toggle('hl', id===GP.hl); b.classList.toggle('on', id===cur || (CU.open && id===CU.gid)); b.setAttribute('aria-selected', id===GP.hl) });
  const g = GP.hl && byId[GP.hl];
  $('gpNow').textContent = g ? g.name : '';
  const el = GP.hl && $('gpGrid').querySelector('.gp-i[data-g="'+GP.hl+'"]'); if(el) el.scrollIntoView({block:'nearest'});
}
function gpOpen(){
  if(!$('gp')) return;
  gpBuild(); GP.open = true; GP.hl = (CU.open ? CU.gid : cur) || (GAMES[0]||{}).id;
  $('gp').hidden = false; document.body.classList.add('in-picker'); gpPaint();
}
function gpClose(){ GP.open = false; GP.holding = false; if($('gp')) $('gp').hidden = true; document.body.classList.remove('in-picker') }
function gpPick(id){
  gpClose(); if(!id || !byId[id]) return;
  if(CU.open){ CU.gid = id; CU.tab = 'station'; cuRender(); $('cuList').scrollTop = 0; return }
  tlGo(id); if(id !== cur || !playing) tune(id);
}
function gpXDown(){ GP.wasOpen = GP.open; GP.downAt = Date.now(); GP.moved = false; GP.holding = true; if(!GP.open) gpOpen() }
function gpXUp(){
  if(!GP.holding) return; GP.holding = false;
  const held = Date.now() - GP.downAt;
  if(held > 350 && GP.moved){ gpPick(GP.hl); return }   // hold X, move to a game, let go
  if(GP.wasOpen && held <= 350) gpClose();                // tap X again to close
}
function gpCols(){ const it = $('gpGrid').querySelectorAll('.gp-i'); if(it.length < 2) return 1; const t = it[0].offsetTop; let n = 0; for(const b of it){ if(b.offsetTop !== t) break; n++ } return Math.max(1, n) }
function gpKey(e){
  const k = e.key, ids = GAMES.map(g=>g.id), i = Math.max(0, ids.indexOf(GP.hl)), c = gpCols();
  let n = null;
  if(k==='ArrowRight') n = i+1; else if(k==='ArrowLeft') n = i-1; else if(k==='ArrowDown') n = i+c; else if(k==='ArrowUp') n = i-c;
  else if(k==='Home') n = 0; else if(k==='End') n = ids.length-1;
  else if(k==='Enter' || k===' '){ gpPick(GP.hl); e.preventDefault(); return true }
  else if(k==='Escape'){ gpClose(); e.preventDefault(); return true }
  else return false;
  GP.hl = ids[Math.max(0, Math.min(ids.length-1, n))]; GP.moved = true; gpPaint(); e.preventDefault(); return true;
}
if($('gp')){
  $('gpGrid').addEventListener('pointerover', e=>{ const b = e.target.closest('.gp-i'); if(b && e.pointerType === 'mouse' && b.dataset.g !== GP.hl){ GP.hl = b.dataset.g; GP.moved = true; gpPaint() } });
  $('gpGrid').addEventListener('click', e=>{ const b = e.target.closest('.gp-i'); if(b) gpPick(b.dataset.g) });
  $('gpX').addEventListener('click', gpClose);
  $('gp').addEventListener('click', e=>{ if(e.target === $('gp')) gpClose() });
}

/* ---------- Memory Card home screen: now playing on the left, this series' games as save slots on the right ---------- */
if($('mcm')){
  const EQN = 22;
  $('mcmEq').innerHTML = Array.from({length:EQN}, () => '<span></span>').join('');
  /* Beat beams: YouTube won't let the page hear its audio, so the beams play a drum groove
     (kick, snare on 2 and 4, hi-hats) at a tempo picked per song and locked to the song's clock,
     so they freeze on pause and stay in step after a seek. */
  const EQB = [...$('mcmEq').children], EQV = new Float32Array(EQN).fill(.15);
  const EQCALM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let eqSong = '', eqBpm = 120, eqOff = 0, eqT = 0, eqAt = 0;
  function eqHash(str){ let h = 2166136261; for(let i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }
  function eqFrame(now){
    requestAnimationFrame(eqFrame);
    const on = $('mcmEq').classList.contains('on');
    const song = $('npTitle').textContent + '|' + $('npArtist').textContent;
    if(song !== eqSong){ eqSong = song; const h = eqHash(song); eqBpm = 92 + (h % 37); eqOff = ((h >>> 8) % 1000) / 1000 }
    if(now - eqAt > 250){ eqAt = now; let c = null; try{ c = player && player.getCurrentTime ? player.getCurrentTime() : null }catch(e){} if(c != null) eqT = c; eqT0 = now }
    const t = eqT + (on ? (now - eqT0) / 1000 : 0);
    const beats = t * eqBpm / 60 + eqOff, b = beats % 1, bar = Math.floor(beats) % 4, e8 = (beats * 2) % 1;
    const kick = Math.exp(-b * 6), snare = (bar === 1 || bar === 3) ? Math.exp(-b * 7) : 0, hat = Math.exp(-e8 * 10);
    for(let i = 0; i < EQN; i++){
      const f = i / (EQN - 1), lo = Math.max(0, 1 - f * 2.4), mid = Math.max(0, 1 - Math.abs(f - .45) * 3.2), hi = Math.max(0, (f - .55) * 2.2);
      const wob = .5 + .5 * Math.sin(t * (2.1 + (i * 7 % 5) * .9) + i * 1.7);
      let target = on && !EQCALM ? .1 + 1.05 * kick * lo + .85 * snare * mid + .65 * hat * hi + .2 * wob * (.4 + mid) : (EQCALM && on ? .55 : .15);
      target = Math.min(1, target);
      EQV[i] += (target - EQV[i]) * (target > EQV[i] ? .55 : .14);
      EQB[i].style.transform = 'scaleY(' + EQV[i].toFixed(3) + ')';
    }
  }
  let eqT0 = 0; requestAnimationFrame(eqFrame);
  const S = (window.SERIES_LIST||{})[window.SERIES_KEY] || {};
  $('mcmSer').textContent = '· '+(S.name || window.SERIES_NAME || '');
  $('mcmSlots').textContent = GAMES.length+(GAMES.length===1?' SLOT':' SLOTS');
  $('mcmAll').textContent = 'Shuffle a game';
  $('mcmAll').addEventListener('click', () => { const opts = GAMES.filter(g => g.id !== cur && (YTV[g.id]||[]).length); if(!opts.length) return; if(!started){ started = true; $('start').hidden = true; ctx() } tune(opts[Math.floor(Math.random()*opts.length)].id) });
  const SLK = Object.keys(window.SERIES_LIST||{}).filter(k => k !== window.SERIES_KEY && window.SERIES_LIVE && SERIES_LIVE(k));
  $('mcmChips').innerHTML = SLK.slice(0, 6).map(k => '<a class="mcm-chip" href="/'+k+'/"><i>'+(SERIES_LIST[k].icon||'')+'</i>'+esc(SERIES_LIST[k].name)+'</a>').join('') + (SLK.length > 6 ? '<a class="mcm-chip more" href="/">+ '+(SLK.length-6)+' more</a>' : '');
  let mcmGid = undefined;
  function mcmGrid(){
    if(mcmGid === cur) return; mcmGid = cur;
    const list = GAMES;
    $('mcmGrid').innerHTML = list.map(g => '<button type="button" class="mcm-slot'+(g.id===cur?' on':'')+'" data-g="'+g.id+'" style="--c:'+g.col+'" aria-label="'+esc(g.name)+(g.id===cur?', playing':'')+'"><b>'+esc(yLabel(g))+'</b><span>'+esc(g.name)+(g.id===cur?' · on':'')+'</span></button>').join('');
    mcmCovers();
    const on = $('mcmGrid').querySelector('.mcm-slot.on');
    if(on){ const gr = $('mcmGrid'); gr.scrollTop = Math.max(0, on.offsetTop - gr.offsetTop - (gr.clientHeight - on.offsetHeight) / 2) }
    const g = byId[cur];
    $('mcmInfo').textContent = g ? ((YTV[g.id]||[]).length ? (YTV[g.id]||[]).length+' songs · live, mid-song' : 'Live, mid-song') : 'Pick a game to tune in';
  }
  /* Station photos: put a picture at img/covers/<game code>.jpg (or .png / .webp) and it fills that game's tile.
     Without one, the tile falls back to a cover found online (if any), then to the year. */
  const COV = {}, COVX = ['jpg','png','webp','jpeg'];
  function covTry(id, i, done){ coverFind(id).then(u => { if(u) return done(u); const a = ART.get(id); done(a && a.url || null) }) }
  function covPaint(id){
    const b = $('mcmGrid').querySelector('.mcm-slot[data-g="'+id+'"]'); if(!b) return;
    const u = COV[id] || (ART.get(id) && ART.get(id).url);
    b.classList.toggle('has-cov', !!u);
    b.style.setProperty('--cov', u ? 'url("'+u+'")' : 'none');
    $('mcmGrid').classList.toggle('covs', !!$('mcmGrid').querySelector('.has-cov'));
  }
  function mcmCovers(){
    GAMES.forEach(g => {
      if(g.id in COV){ covPaint(g.id); return }
      COV[g.id] = null; covTry(g.id, 0, u => { COV[g.id] = u; covPaint(g.id) });
    });
  }
  setInterval(() => GAMES.forEach(g => { if(!COV[g.id] && ART.get(g.id)) covPaint(g.id) }), 3000);
  $('mcmGrid').addEventListener('click', e => { const b = e.target.closest('.mcm-slot'); if(b){ if(!started){ started = true; $('start').hidden = true; ctx() } tune(b.dataset.g) } });
  function mcmPaint(){
    const g = cur && byId[cur];
    const t = $('npTitle').textContent, a = $('npArtist').textContent;
    const on = !!g && t && t !== 'Nothing playing';
    $('mcmEye').textContent = g ? (playing ? 'Live now · ' : 'Paused · ')+g.name : (started ? 'Press X to pick a game' : 'Press X to start');
    $('mcmDot').className = g && playing ? 'live' : '';
    if($('mcmTitle').textContent !== (on ? t : 'PressX FM')) $('mcmTitle').textContent = on ? t : 'PressX FM';
    $('mcmArtist').textContent = on ? a : (S.name || 'Sports game')+' soundtracks. Always on air.';
    $('mcmCur').textContent = $('npCur').textContent; $('mcmDur').textContent = $('npDur').textContent;
    $('mcmBar').style.width = $('npBar').style.width || '0';
    $('mcmEq').classList.toggle('on', !!g && playing);
    let nx = null; try{ const vl = cur && multi(cur); if(vl && mode==='yt') nx = vl[(ytIdx+1) % vl.length] }catch(e){}
    $('mcmNextBox').hidden = !nx;
    if(nx){ $('mcmNextA').textContent = nx.artist || nx.title; $('mcmNextT').textContent = nx.artist ? nx.title : '' }
    mcmGrid();
  }
  setInterval(mcmPaint, 500); mcmPaint();
}

}
