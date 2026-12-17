// PressX FM: every station page uses radio.html, style.css and app.js (the shared layout).
// This file only says which sport to load and how it should look. To add a station, add it here.
window.SERIES_LIST = {
  'fifa':          {name:'FIFA',          range:'FIFA 96 to FC 27', theme:'fifa',   files:['/data.js','/tracks.js','/series/fifa.js'], sub:'Every FIFA soundtrack, live, like real radio'},
  'madden':        {name:'Madden',        range:'Madden NFL',       theme:'madden', files:[], sub:'Every Madden soundtrack, live, like real radio'},
  'ncaa-football': {name:'NCAA Football', range:'NCAA Football',    theme:'ncaa',   files:[], sub:'Every NCAA Football soundtrack, live, like real radio'},
  'nba-2k':        {name:'NBA 2K',        range:'NBA 2K',           theme:'nba2k',  files:[], sub:'Every NBA 2K soundtrack, live, like real radio'}
};
(function(){
  const keys = Object.keys(SERIES_LIST);
  const fromPath = location.pathname.split('/').filter(Boolean)[0];
  const fromQuery = new URLSearchParams(location.search).get('s');
  const key = keys.includes(fromPath) ? fromPath : keys.includes(fromQuery) ? fromQuery : 'fifa';
  const S = SERIES_LIST[key];
  window.SERIES_KEY = key; window.SERIES_NAME = S.name; window.SERIES_RANGE = S.range;
  document.body.classList.add('series-'+S.theme);
  document.title = S.name+' Radio - PressX FM';
  const $ = id => document.getElementById(id);
  if($('nets')) $('nets').innerHTML = keys.map(k => '<a class="net'+(k===key?' on':'')+'" href="/'+k+'/">'+SERIES_LIST[k].name+(SERIES_LIST[k].files.length?'':'<i>Soon</i>')+'</a>').join('');
  if($('stSub')) $('stSub').textContent = S.sub;
  if(!S.files.length){   // no songs yet: show the coming-soon panel inside the same layout
    document.body.classList.add('is-soon');
    $('soonH').innerHTML = S.name+' <b>Radio</b>';
    if($('start')) $('start').remove();
    $('soonbox').hidden = false;
    if($('dkN')) $('dkN').textContent = S.name+' Radio';
    if($('dkM')) $('dkM').textContent = 'Coming soon';
    return;
  }
  [...S.files, '/app.js'].forEach(src => { const sc = document.createElement('script'); sc.src = src; sc.async = false; document.body.appendChild(sc) });
})();
