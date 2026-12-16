// Vercel serverless function: looks up each station's cover art on IGDB
// (Twitch's games database) and returns { stationId: imageUrl }.
// Needs two environment variables set in Vercel:
//   TWITCH_CLIENT_ID      and      TWITCH_CLIENT_SECRET
// Images stay on IGDB's own servers (images.igdb.com); nothing is copied here.

const TITLES = {
  f96: ['FIFA Soccer 96'],
  f97: ['FIFA 97', 'FIFA Soccer 97'],
  f98: ['FIFA: Road to World Cup 98', 'FIFA Road to World Cup 98'],
  f99: ['FIFA 99'],
  f00: ['FIFA 2000', 'FIFA 2000: Major League Soccer'],
  f01: ['FIFA 2001', 'FIFA 2001: Major League Soccer'],
  f02: ['FIFA Football 2002', 'FIFA 2002', 'FIFA Soccer 2002'],
  f03: ['FIFA Football 2003', 'FIFA Soccer 2003'],
  f04: ['FIFA Football 2004', 'FIFA Soccer 2004'],
  f05: ['FIFA Football 2005', 'FIFA Soccer 2005'],
  f06: ['FIFA 06', 'FIFA Soccer 06'],
  f07: ['FIFA 07', 'FIFA Soccer 07'],
  f08: ['FIFA 08', 'FIFA Soccer 08'],
  f09: ['FIFA 09', 'FIFA Soccer 09'],
  f10: ['FIFA 10', 'FIFA Soccer 10'],
  f11: ['FIFA 11', 'FIFA Soccer 11'],
  f12: ['FIFA 12', 'FIFA Soccer 12'],
  f13: ['FIFA 13', 'FIFA Soccer 13'],
  f14: ['FIFA 14'],
  f15: ['FIFA 15'],
  f16: ['FIFA 16'],
  f17: ['FIFA 17'],
  f18: ['FIFA 18'],
  f19: ['FIFA 19'],
  f20: ['FIFA 20'],
  f21: ['FIFA 21'],
  f22: ['FIFA 22'],
  f23: ['FIFA 23'],
  fc24: ['EA Sports FC 24', 'EA SPORTS FC 24'],
  fc25: ['EA Sports FC 25', 'EA SPORTS FC 25'],
  fc26: ['EA Sports FC 26', 'EA SPORTS FC 26'],
  fc27: ['EA Sports FC 27', 'EA SPORTS FC 27'],
  wc98: ['World Cup 98', 'FIFA World Cup 98', 'World Cup 98: France'],
  wc02: ['2002 FIFA World Cup', 'FIFA World Cup 2002'],
  wc06: ['2006 FIFA World Cup', 'FIFA World Cup: Germany 2006', '2006 FIFA World Cup Germany'],
  wc10: ['2010 FIFA World Cup South Africa', '2010 FIFA World Cup'],
  wc14: ['2014 FIFA World Cup Brazil', '2014 FIFA World Cup'],
};
// VOLTA isn't a separate game, so those stations use their game's cover
const SAME_AS = { f20v: 'f20', f21v: 'f21', f22v: 'f22', f23v: 'f23', f24v: 'fc24' };

const IMG = id => `https://images.igdb.com/igdb/image/upload/t_cover_big_2x/${id}.jpg`;
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const sleep = ms => new Promise(r => setTimeout(r, ms));

let token = null, tokenExp = 0, cache = null, cacheAt = 0;

async function getToken() {
  if (token && Date.now() < tokenExp) return token;
  const id = process.env.TWITCH_CLIENT_ID, secret = process.env.TWITCH_CLIENT_SECRET;
  const r = await fetch(`https://id.twitch.tv/oauth2/token?client_id=${encodeURIComponent(id)}&client_secret=${encodeURIComponent(secret)}&grant_type=client_credentials`, { method: 'POST' });
  if (!r.ok) throw new Error('Twitch token request failed: ' + r.status);
  const j = await r.json();
  token = j.access_token; tokenExp = Date.now() + (j.expires_in - 300) * 1000;
  return token;
}

async function igdb(body) {
  const r = await fetch('https://api.igdb.com/v4/games', {
    method: 'POST',
    headers: { 'Client-ID': process.env.TWITCH_CLIENT_ID, Authorization: 'Bearer ' + await getToken(), Accept: 'application/json' },
    body,
  });
  if (r.status === 429) { await sleep(600); return igdb(body); }
  if (!r.ok) throw new Error('IGDB request failed: ' + r.status + ' ' + await r.text());
  return r.json();
}

async function lookup() {
  const out = {};
  // 1) one query for every exact title
  const all = [...new Set(Object.values(TITLES).flat())];
  const list = all.map(n => JSON.stringify(n)).join(',');
  const rows = await igdb(`fields name,cover.image_id,version_parent,parent_game; where name = (${list}) & cover != null; limit 200;`);
  const byName = {};
  for (const g of rows) {
    if (!g.cover || !g.cover.image_id) continue;
    const k = norm(g.name);
    // prefer the main game over special editions
    if (!byName[k] || (byName[k].version_parent && !g.version_parent)) byName[k] = g;
  }
  for (const [sid, names] of Object.entries(TITLES)) {
    for (const n of names) { const g = byName[norm(n)]; if (g) { out[sid] = IMG(g.cover.image_id); break } }
  }
  // 2) search for anything the exact match missed (IGDB allows 4 requests a second)
  for (const [sid, names] of Object.entries(TITLES)) {
    if (out[sid]) continue;
    await sleep(300);
    const hits = await igdb(`search ${JSON.stringify(names[0])}; fields name,cover.image_id,version_parent; where cover != null; limit 10;`);
    const want = names.map(norm);
    const pick = hits.find(g => !g.version_parent && want.includes(norm(g.name)))
      || hits.find(g => !g.version_parent && want.some(w => norm(g.name).startsWith(w)))
      || hits.find(g => !g.version_parent);
    if (pick && pick.cover) out[sid] = IMG(pick.cover.image_id);
  }
  for (const [a, b] of Object.entries(SAME_AS)) if (out[b]) out[a] = out[b];
  return out;
}

module.exports = async function handler(req, res) {
  try {
    if (!process.env.TWITCH_CLIENT_ID || !process.env.TWITCH_CLIENT_SECRET) {
      res.status(200).json({ covers: {}, note: 'Add TWITCH_CLIENT_ID and TWITCH_CLIENT_SECRET in Vercel to load covers.' });
      return;
    }
    if (!cache || Date.now() - cacheAt > 6 * 3600 * 1000) { cache = await lookup(); cacheAt = Date.now(); }
    // let Vercel's edge cache the answer for a day, so IGDB is asked rarely
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=604800');
    res.status(200).json({ covers: cache, source: 'IGDB.com' });
  } catch (e) {
    res.status(200).json({ covers: {}, error: String(e.message || e) });
  }
}
