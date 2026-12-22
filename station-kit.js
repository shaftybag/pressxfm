/* Shared YouTube helpers for non-FIFA stations. FIFA still loads data.js and tracks.js. */
const PRESET = {};
const YTL = Object.assign({}, PRESET);
try{ Object.assign(YTL, JSON.parse(localStorage.getItem('fifa-radio-yt') || '{}')) }catch(e){}
const saveYT = () => { try{ localStorage.setItem('fifa-radio-yt', JSON.stringify(YTL)) }catch(e){} };
function ytId(s){
  s = (s||'').trim();
  if(/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:v=|youtu\.be\/|\/embed\/|\/live\/|\/shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}
const PRESET_TIMES = {};
const PRESET_SONG_FIRST = [];
const YTT = Object.assign({}, PRESET_TIMES);
try{ Object.assign(YTT, JSON.parse(localStorage.getItem('fifa-radio-ytt') || '{}')) }catch(e){}
const saveYTT = () => { try{ localStorage.setItem('fifa-radio-ytt', JSON.stringify(YTT)) }catch(e){} };
const TIME = /(?:(\d{1,2}):)?(\d{1,2}):(\d{2})/;
const YTS = Object.fromEntries(PRESET_SONG_FIRST.map(id=>[id,1]));
try{ Object.assign(YTS, JSON.parse(localStorage.getItem('fifa-radio-yts') || '{}')) }catch(e){}
const saveYTS = () => { try{ localStorage.setItem('fifa-radio-yts', JSON.stringify(YTS)) }catch(e){} };
function parseTimes(txt, swap){
  const out = [];
  for(let line of (txt||'').split(/\r?\n/)){
    line = line.replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/https?:\/\/\S+/g,' ').replace(/^\s*\d{1,3}[.)]?\s+(?=[\[(]?\d{1,2}:\d{2})/,'');
    const m = line.match(TIME); if(!m) continue;
    const t = (+(m[1]||0))*3600 + (+m[2])*60 + (+m[3]);
    let rest = line.replace(m[0],'').replace(/\(\s*\)|\[\s*\]/g,' ').replace(/[\[\]]/g,' ').replace(/^\s*(?:\d{1,3}[.)]\s+)?/,'').replace(/^[\s\-–—|:.•·]+|[\s\-–—|:•·]+$/g,'').trim();
    rest = rest.replace(new RegExp('^' + TIME.source + '[\\s\\-–—|:]*'), '').trim();
    rest = rest.replace(/^\d{1,3}[.)]\s+/,'').trim();
    if(!rest) continue;
    const p = rest.split(/\s+[-–—|]\s+/);
    let s;
    if(p.length < 2) s = {t, artist:'', title:rest};
    else if(swap) s = {t, title:p[0].trim(), artist:p.slice(1).join(' - ').trim()};
    else s = {t, artist:p[0].trim(), title:p.slice(1).join(' - ').trim()};
    const mix = s.artist.match(/\s*(\([^()]*\))\s*$/);
    if(mix){ s.artist = s.artist.slice(0, mix.index).trim(); s.title += ' ' + mix[1] }
    out.push(s);
  }
  out.sort((a,b)=>a.t-b.t);
  return out.filter((s,i)=>i===0 || s.t!==out[i-1].t);
}
const tcache = {};
const ytList = gid => { const s = (YTS[gid]?'1':'0') + (YTT[gid] || ''); if(!tcache[gid] || tcache[gid].s!==s) tcache[gid] = {s, l:parseTimes(YTT[gid], !!YTS[gid])}; return tcache[gid].l };
