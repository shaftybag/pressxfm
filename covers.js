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
  wc02: ["2002 FIFA World Cup"],
  wc06: ["2006 FIFA World Cup","FIFA World Cup: Germany 2006"],
  wc10: ["2010 FIFA World Cup South Africa"],
  wc14: ["2014 FIFA World Cup Brazil"],
  // other series (names as IGDB lists them)
  a01: ["ATV Offroad Fury"],
  a02: ["ATV Offroad Fury 2"],
  a03: ["ATV Offroad Fury 3"],
  a04: ["ATV Offroad Fury: Blazin' Trails"],
  a05: ["ATV Offroad Fury Pro"],
  a06: ["ATV Offroad Fury 4"],
  fs01: ["FIFA Street"],
  fs02: ["FIFA Street 2"],
  fs03: ["FIFA Street 3"],
  fs04: ["FIFA Street"],
  fn01: ["Fight Night 2004"],
  fn02: ["Fight Night Round 2"],
  fn03: ["Fight Night Round 3"],
  fn04: ["Fight Night Round 4"],
  fn05: ["Fight Night Champion"],
  m02: ["Madden NFL 2002"],
  m03: ["Madden NFL 2003"],
  m04: ["Madden NFL 2004"],
  m05: ["Madden NFL 2005"],
  m06: ["Madden NFL 06"],
  m07: ["Madden NFL 07"],
  m08: ["Madden NFL 08"],
  m09: ["Madden NFL 09"],
  m10: ["Madden NFL 10"],
  m11: ["Madden NFL 11"],
  m12: ["Madden NFL 12"],
  m13: ["Madden NFL 13"],
  m25a: ["Madden NFL 25"],
  m15: ["Madden NFL 15"],
  m16: ["Madden NFL 16"],
  m17: ["Madden NFL 17"],
  m18: ["Madden NFL 18"],
  m19: ["Madden NFL 19"],
  m20: ["Madden NFL 20"],
  m21: ["Madden NFL 21"],
  m22: ["Madden NFL 22"],
  m23: ["Madden NFL 23"],
  m24: ["Madden NFL 24"],
  m25b: ["Madden NFL 25"],
  m26: ["Madden NFL 26"],
  m27: ["Madden NFL 27"],
  s01: ["MLB 06: The Show"],
  s02: ["MLB 07: The Show"],
  s03: ["MLB 08: The Show"],
  s04: ["MLB 09: The Show"],
  s05: ["MLB 10: The Show"],
  s06: ["MLB 11: The Show"],
  s07: ["MLB 12: The Show"],
  s08: ["MLB 13: The Show"],
  s09: ["MLB 14: The Show"],
  s10: ["MLB 15: The Show"],
  s11: ["MLB The Show 16"],
  s12: ["MLB The Show 17"],
  s13: ["MLB The Show 18"],
  s14: ["MLB The Show 19"],
  s15: ["MLB The Show 20"],
  s16: ["MLB The Show 21"],
  s17: ["MLB The Show 22"],
  s18: ["MLB The Show 23"],
  s19: ["MLB The Show 24"],
  s20: ["MLB The Show 25"],
  s21: ["MLB The Show 26"],
  v01: ["MVP Baseball 2003"],
  v02: ["MVP Baseball 2004"],
  v03: ["MVP Baseball 2005"],
  l01: ["NBA Live 2000"],
  l02: ["NBA Live 2001"],
  l03: ["NBA Live 2002"],
  l04: ["NBA Live 2003"],
  l05: ["NBA Live 2004"],
  l06: ["NBA Live 2005"],
  l07: ["NBA Live 06"],
  l08: ["NBA Live 07"],
  l09: ["NBA Live 08"],
  l10: ["NBA Live 09"],
  l11: ["NBA Live 10"],
  l12: ["NBA Live 14"],
  l13: ["NBA Live 15"],
  l14: ["NBA Live 16"],
  l15: ["NBA Live 18"],
  l16: ["NBA Live 19"],
  k01: ["NBA 2K1"],
  k04: ["ESPN NBA 2K5"],
  k05: ["NBA 2K6"],
  k06: ["NBA 2K7"],
  k07: ["NBA 2K8"],
  k08: ["NBA 2K9"],
  k09: ["NBA 2K10"],
  k10: ["NBA 2K11"],
  k11: ["NBA 2K12"],
  k12: ["NBA 2K13"],
  k13: ["NBA 2K14"],
  k14: ["NBA 2K15"],
  k15: ["NBA 2K16"],
  k16: ["NBA 2K17"],
  k17: ["NBA 2K18"],
  k18: ["NBA 2K19"],
  k19: ["NBA 2K20"],
  k20: ["NBA 2K21"],
  k21: ["NBA 2K22"],
  k22: ["NBA 2K23"],
  k23: ["NBA 2K24"],
  k24: ["NBA 2K25"],
  k25: ["NBA 2K26"],
  k26: ["NBA 2K27"],
  cb01: ["MVP 06: NCAA Baseball","MVP 06 NCAA Baseball"],
  cb02: ["MVP 07: NCAA Baseball","MVP 07 NCAA Baseball"],
  h01: ["NHL 99"],
  h02: ["NHL 2000"],
  h03: ["NHL 2001"],
  h04: ["NHL 2002"],
  h05: ["NHL 2003"],
  h06: ["NHL 2004"],
  h07: ["NHL 2005"],
  h08: ["NHL 06"],
  h09: ["NHL 07"],
  h10: ["NHL 08"],
  h11: ["NHL 09"],
  h12: ["NHL 10"],
  h13: ["NHL 11"],
  h14: ["NHL 12"],
  h15: ["NHL 13"],
  h16: ["NHL 14"],
  h17: ["NHL 15"],
  h18: ["NHL 16"],
  h19: ["NHL 17"],
  h20: ["NHL 18"],
  h21: ["NHL 19"],
  h22: ["NHL 20"],
  h23: ["NHL 21"],
  h24: ["NHL 22"],
  h25: ["NHL 23"],
  h26: ["NHL 24"],
  h27: ["NHL 25"],
  h28: ["NHL 26"],
  h29: ["NHL 27"],
  p01: ["Pro Evolution Soccer 2"],
  p02: ["Pro Evolution Soccer 5"],
  p03: ["Pro Evolution Soccer 2008"],
  p04: ["Pro Evolution Soccer 2010"],
  p05: ["Pro Evolution Soccer 2011"],
  p06: ["Pro Evolution Soccer 2012"],
  p07: ["Pro Evolution Soccer 2013"],
  p08: ["Pro Evolution Soccer 2014"],
  p09: ["Pro Evolution Soccer 2015"],
  p10: ["Pro Evolution Soccer 2016"],
  p11: ["Pro Evolution Soccer 2017"],
  p12: ["Pro Evolution Soccer 2018"],
  p13: ["Pro Evolution Soccer 2019"],
  p14: ["eFootball PES 2020"],
  p15: ["eFootball PES 2021 Season Update","eFootball PES 2021"],
  p16: ["eFootball 2022","eFootball"],
  p17: ["eFootball 2023"],
  p18: ["eFootball 2024"],
  p19: ["eFootball 2025"],
  p20: ["eFootball 2026"],
  p21: ["eFootball 2027"],
  t01: ["Tony Hawk's Pro Skater"],
  t02: ["Tony Hawk's Pro Skater 2"],
  t03: ["Tony Hawk's Pro Skater 3"],
  t04: ["Tony Hawk's Pro Skater 4"],
  t05: ["Tony Hawk's Underground"],
  t06: ["Tony Hawk's Underground 2"],
  t07: ["Tony Hawk's American Wasteland"],
  t08: ["Tony Hawk's Project 8"],
  t09: ["Tony Hawk's Proving Ground"],
  t10: ["Tony Hawk's Pro Skater HD"],
  t11: ["Tony Hawk's Pro Skater 5"],
  nf01: ["Need for Speed: Hot Pursuit 2"],
  nf02: ["Need for Speed: Underground"],
  nf03: ["Need for Speed: Underground 2"],
  nf04: ["Need for Speed: Most Wanted"],
  nf05: ["Need for Speed: Carbon"],
  nf06: ["Need for Speed: ProStreet"],
  nf07: ["Need for Speed: Undercover"],
  nf08: ["Need for Speed: Shift"],
  nf09: ["Need for Speed: Nitro"],
  nf10: ["Need for Speed: Hot Pursuit"],
  nf11: ["Shift 2: Unleashed"],
  nf12: ["Need for Speed: The Run"],
  nf13: ["Need for Speed: Most Wanted"],
  nf14: ["Need for Speed: Rivals"],
  nf15: ["Need for Speed"],
  nf16: ["Need for Speed: Payback"],
  nf17: ["Need for Speed: Heat"],
  nf18: ["Need for Speed: Unbound"],
  bo01: ["Burnout 3: Takedown"],
  bo02: ["Burnout Revenge"],
  bo03: ["Burnout Legends"],
  bo04: ["Burnout Dominator"],
  bo05: ["Burnout Paradise"],
  ns02: ["NBA Street Vol. 2"],
  ns03: ["NBA Street V3"],
  st01: ["NFL Street"],
  st02: ["NFL Street 2"],
  cf06: ["NCAA Football 06"],
  ww08: ["WWE SmackDown vs. Raw 2008"],
  ww09: ["WWE SmackDown vs. Raw 2009"],
  ww10: ["WWE SmackDown vs. Raw 2010"],
  ww15: ["WWE 2K15"],
  ww19: ["WWE 2K19"],
  ww20: ["WWE 2K20"],
  ww22: ["WWE 2K22"],
  ww23: ["WWE 2K23"],
  ww26: ["WWE 2K26"],
  uf01: ["EA Sports UFC"],
  uf02: ["EA Sports UFC 2"],
  uf04: ["EA Sports UFC 4"],
  uf05: ["EA Sports UFC 5"],
  uf06: ["EA Sports UFC 6"],
  hk07: ["NHL 2K7"],
  hk08: ["NHL 2K8"],
  nc05: ["NASCAR 2005: Chase for the Cup"],
  nc07: ["NASCAR 07"],
  nc08: ["NASCAR 08"],
  nc09: ["NASCAR 09"],
  nc25: ["NASCAR 25"],
  nc26: ["NASCAR 26"],
  sx03: ["SSX 3"],
  sx05: ["SSX On Tour"],
  sx12: ["SSX"],
  mk08: ["Major League Baseball 2K8"],
  mk09: ["Major League Baseball 2K9"],
  mk12: ["Major League Baseball 2K12"],
  rl01: ["Rocket League"],
  dt05: ["DIRT 5"],
  fo23: ["F1 23"],
  fo25: ["F1 25"],
  tw01: ["Tiger Woods PGA Tour 2004"],
  ww24: ["WWE 2K24"],
  hk09: ["NHL 2K9"],
  sx01: ["SSX Tricky"],
  dt02: ["Colin McRae: Dirt 2"],
  dt03: ["Dirt 3"],
  fo24: ["F1 24"],
  cr01: ["Cruis'n USA"],
  cr02: ["Cruis'n World"],
  wr01: ["Wave Race 64"],
  cr03: ["Cruis'n Exotica"],
  sm01: ["Super Mario 64"],
  mk01: ["Mario Kart 64"],
  ge01: ["GoldenEye 007"],
  zo01: ["The Legend of Zelda: Ocarina of Time"],
  dk01: ["Diddy Kong Racing"],
  d601: ["Donkey Kong 64"],
  hx02: ["Halo 2"],
  hx03: ["Halo 3"],
  hx01: ["Halo: Combat Evolved"],
  pd01: ["Perfect Dark"],
  mt01: ["Mario Tennis (Nintendo 64)"],
  sb01: ["1080° Snowboarding"],
  mp01: ["Mario Party (video game)"],
  mp02: ["Mario Party 2"],
  mp03: ["Mario Party 3"],
};
// first-release year, used to tell apart games that share a name (Madden NFL 25, FIFA Street)
const YEARS = {"a01": 2001, "a02": 2002, "a03": 2004, "a04": 2005, "a05": 2006, "a06": 2006, "fs01": 2005, "fs02": 2006, "fs03": 2008, "fs04": 2012, "fn01": 2004, "fn02": 2005, "fn03": 2006, "fn04": 2009, "fn05": 2011, "m03": 2003, "m04": 2004, "m05": 2005, "m06": 2006, "m07": 2007, "m08": 2008, "m09": 2009, "m10": 2010, "m11": 2011, "m12": 2012, "m13": 2013, "m25a": 2013, "m15": 2015, "m16": 2016, "m17": 2017, "m18": 2018, "m19": 2019, "m20": 2020, "m21": 2021, "m22": 2022, "m23": 2023, "m24": 2024, "m25b": 2024, "m26": 2026, "m27": 2027, "s01": 2006, "s02": 2007, "s03": 2008, "s04": 2009, "s05": 2010, "s06": 2011, "s07": 2012, "s08": 2013, "s09": 2014, "s10": 2015, "s11": 2016, "s12": 2017, "s13": 2018, "s14": 2019, "s15": 2020, "s16": 2021, "s17": 2022, "s18": 2023, "s19": 2024, "s20": 2025, "s21": 2026, "v01": 2003, "v02": 2004, "v03": 2005, "l01": 1999, "l02": 2001, "l03": 2002, "l04": 2003, "l05": 2004, "l06": 2005, "l07": 2006, "l08": 2007, "l09": 2008, "l10": 2009, "l11": 2010, "l12": 2014, "l13": 2015, "l14": 2016, "l15": 2018, "l16": 2019, "k01": 2000, "k04": 2004, "k05": 2005, "k06": 2006, "k07": 2007, "k08": 2008, "k09": 2009, "k10": 2010, "k11": 2011, "k12": 2012, "k13": 2013, "k14": 2014, "k15": 2015, "k16": 2016, "k17": 2017, "k18": 2018, "k19": 2019, "k20": 2020, "k21": 2021, "k22": 2022, "k23": 2023, "k24": 2024, "k25": 2025, "k26": 2026, "cb01": 2006, "cb02": 2007, "h01": 1999, "h02": 2000, "h03": 2001, "h04": 2002, "h05": 2003, "h06": 2004, "h07": 2005, "h08": 2006, "h09": 2007, "h10": 2008, "h11": 2009, "h12": 2010, "h13": 2011, "h14": 2012, "h15": 2013, "h16": 2014, "h17": 2015, "h18": 2016, "h19": 2017, "h20": 2018, "h21": 2019, "h22": 2020, "h23": 2021, "h24": 2022, "h25": 2023, "h26": 2024, "h27": 2025, "h28": 2026, "h29": 2027, "p01": 2002, "p02": 2005, "p03": 2008, "p04": 2010, "p05": 2011, "p06": 2012, "p07": 2013, "p08": 2014, "p09": 2015, "p10": 2016, "p11": 2017, "p12": 2018, "p13": 2019, "p14": 2020, "p15": 2021, "p16": 2022, "p17": 2023, "p18": 2024, "p19": 2025, "p20": 2026, "p21": 2027, "t01": 1999, "t02": 2000, "t03": 2001, "t04": 2002, "t05": 2003, "t06": 2004, "t07": 2005, "t08": 2006, "t09": 2007, "t10": 2012, "t11": 2015, "nf01": 2002, "nf02": 2003, "nf03": 2004, "nf04": 2005, "nf05": 2006, "nf06": 2007, "nf07": 2008, "nf08": 2009, "nf09": 2009, "nf10": 2010, "nf11": 2011, "nf12": 2011, "nf13": 2012, "nf14": 2013, "nf15": 2015, "nf16": 2017, "nf17": 2019, "nf18": 2022, "bo01": 2004, "bo02": 2005, "bo03": 2005, "bo04": 2007, "bo05": 2008, "ns02": 2003, "ns03": 2005, "st01": 2004, "st02": 2004, "cf06": 2005, "ww08": 2007, "ww09": 2008, "ww10": 2009, "ww15": 2014, "ww19": 2018, "ww20": 2019, "ww22": 2022, "ww23": 2023, "ww26": 2026, "uf01": 2014, "uf02": 2016, "uf04": 2020, "uf05": 2023, "uf06": 2026, "hk07": 2006, "hk08": 2007, "nc05": 2004, "nc07": 2006, "nc08": 2007, "nc09": 2008, "nc25": 2025, "nc26": 2026, "sx03": 2003, "sx05": 2005, "sx12": 2012, "mk08": 2008, "mk09": 2009, "mk12": 2012, "rl01": 2015, "dt05": 2020, "fo23": 2023, "fo25": 2025, "tw01": 2001, "ww24": 2024, "hk09": 2008, "sx01": 2001, "dt02": 2009, "dt03": 2011, "fo24": 2024, "cr01": 1994, "cr02": 1996, "wr01": 1996, "cr03": 1999, "sm01": 1996, "mk01": 1996, "ge01": 1997, "zo01": 1998, "dk01": 1997, "d601": 1999, "hx02": 2004, "hx03": 2007, "hx01": 2001, "pd01": 2000, "mt01": 2000, "sb01": 1998, "mp01": 1998, "mp02": 1999, "mp03": 2000};
// VOLTA isn't a separate game, so those stations use their game's cover
const SAME_AS = { f20v: 'f20', f21v: 'f21', f22v: 'f22', f23v: 'f23', f24v: 'fc24' };

const IMG = id => `https://images.igdb.com/igdb/image/upload/t_cover_big_2x/${id}.jpg`;
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const sleep = ms => new Promise(r => setTimeout(r, ms));

let token = null, tokenExp = 0;
const CACHE = {};  // one cached answer per station page

async function getToken() {
  if (token && Date.now() < tokenExp) return token;
  const id = String(process.env.TWITCH_CLIENT_ID).trim(), secret = String(process.env.TWITCH_CLIENT_SECRET).trim();
  const r = await fetch(`https://id.twitch.tv/oauth2/token?client_id=${encodeURIComponent(id)}&client_secret=${encodeURIComponent(secret)}&grant_type=client_credentials`, { method: 'POST' });
  if (!r.ok) throw new Error('Twitch token request failed: ' + r.status + ' ' + (await r.text()).slice(0, 200));
  const j = await r.json();
  token = j.access_token; tokenExp = Date.now() + (j.expires_in - 300) * 1000;
  return token;
}

async function igdb(body) {
  const r = await fetch('https://api.igdb.com/v4/games', {
    method: 'POST',
    headers: { 'Client-ID': String(process.env.TWITCH_CLIENT_ID).trim(), Authorization: 'Bearer ' + await getToken(), Accept: 'application/json' },
    body,
  });
  if (r.status === 429) { await sleep(600); return igdb(body); }
  if (!r.ok) throw new Error('IGDB request failed: ' + r.status + ' ' + await r.text());
  return r.json();
}

const yearOf = g => g.first_release_date ? new Date(g.first_release_date * 1000).getUTCFullYear() : null;
// best match for one station: right name, closest release year, main game over special editions
function choose(games, sid) {
  const want = YEARS[sid];
  const score = g => (g.version_parent ? 100 : 0) + (want && yearOf(g) ? Math.abs(yearOf(g) - want) : 5);
  return games.slice().sort((a, b) => score(a) - score(b))[0];
}

async function lookup(ids) {
  const out = {};
  const titles = Object.fromEntries(Object.entries(TITLES).filter(([k]) => ids.includes(k)));
  const names = [...new Set(Object.values(titles).flat())];
  // 1) exact titles, a few dozen at a time
  const byName = {};
  for (let i = 0; i < names.length; i += 40) {
    const list = names.slice(i, i + 40).map(n => JSON.stringify(n)).join(',');
    const rows = await igdb(`fields name,cover.image_id,version_parent,first_release_date; where name = (${list}) & cover != null; limit 500;`);
    for (const g of rows) { if (g.cover && g.cover.image_id) (byName[norm(g.name)] = byName[norm(g.name)] || []).push(g) }
    if (i + 40 < names.length) await sleep(260);
  }
  for (const [sid, ns] of Object.entries(titles)) {
    const games = ns.flatMap(n => byName[norm(n)] || []);
    if (games.length) out[sid] = IMG(choose(games, sid).cover.image_id);
  }
  // 2) search for anything the exact match missed (IGDB allows 4 requests a second; keep under Vercel's time limit)
  let tries = 0;
  for (const [sid, ns] of Object.entries(titles)) {
    if (out[sid] || tries >= 20) continue;
    tries++; await sleep(260);
    const hits = await igdb(`search ${JSON.stringify(ns[0])}; fields name,cover.image_id,version_parent,first_release_date; where cover != null; limit 10;`);
    const want = ns.map(norm);
    const exact = hits.filter(g => want.includes(norm(g.name)));
    const close = hits.filter(g => want.some(w => norm(g.name).startsWith(w)));
    const pick = exact.length ? choose(exact, sid) : close.length ? choose(close, sid) : null;
    if (pick && pick.cover) out[sid] = IMG(pick.cover.image_id);
  }
  for (const [a, b] of Object.entries(SAME_AS)) if (out[b] && ids.includes(a)) out[a] = out[b];
  return out;
}

module.exports = async function handler(req, res) {
  try {
    if (!process.env.TWITCH_CLIENT_ID || !process.env.TWITCH_CLIENT_SECRET) {
      res.status(200).json({ covers: {}, note: 'Add TWITCH_CLIENT_ID and TWITCH_CLIENT_SECRET in Vercel to load covers.' });
      return;
    }
    // ?ids=f96,f97,... (the station page sends its own games); no ids = FIFA, for older pages
    const q = (req.query && req.query.ids) || new URL(req.url, 'http://x').searchParams.get('ids') || '';
    let ids = String(q).split(',').map(s => s.trim()).filter(s => s && (TITLES[s] || SAME_AS[s])).slice(0, 60);
    if (!ids.length) ids = Object.keys(TITLES).filter(k => /^(f|fc|wc)\d/.test(k));
    const key = ids.slice().sort().join(',');
    const c = CACHE[key];
    if (!c || Date.now() - c.at > 6 * 3600 * 1000) CACHE[key] = { at: Date.now(), covers: await lookup(ids) };
    // let Vercel's edge cache the answer for a day, so IGDB is asked rarely
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=604800');
    res.status(200).json({ covers: CACHE[key].covers, source: 'IGDB.com' });
  } catch (e) {
    res.status(200).json({ covers: {}, error: String(e.message || e) });
  }
}
