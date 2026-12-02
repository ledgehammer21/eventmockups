/* The Rounds: shared events widget for Rev, Otto and Honcho.
   Embed:  <div id="the-rounds" data-feed="FEED_URL"></div>
           <script src="rounds.js" defer></script>
   Optional attributes on the div:
     data-building="rev|otto|honcho"  open pre-filtered to one building
     data-rsvp="RSVP_ENDPOINT_URL"    where RSVPs are posted; without it the widget
                                      runs in demo mode and keeps RSVPs in this browser
     data-today="YYYY-MM-DD"          pin "today" (demo use only) */
(function () {
  var script = document.currentScript;
  var BASE = script.src.replace(/[^/]*$/, '');
  var B = {
    rev: { name: 'Rev', addr: '315 College Main St', bg: '#F3B244', fg: '#2E1110', logo: 'rev_maroon.png', w: 62 },
    otto: { name: 'Otto', addr: '401 First St', bg: '#E9E8DA', fg: '#000000', logo: 'ottobadge_dark.png', w: 72 },
    honcho: { name: 'Honcho', addr: '250 Church Ave', bg: '#889AAB', fg: '#2E1110', logo: 'honchoH_dark.png', w: 46 }
  };
  var IDS = ['rev', 'otto', 'honcho'];
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var CSS = "\
:host{all:initial;display:block}\
*{box-sizing:border-box}\
.r{--ground:#2E1110;--panel:#3D1B19;--ink:#FBF6EF;--mute:#D9D1C6;background:var(--ground);color:var(--ink);font:17px/1.45 'Libre Franklin',Arial,sans-serif;-webkit-font-smoothing:antialiased}\
.wrap{max-width:1240px;margin:0 auto;padding:8px clamp(20px,5vw,80px) 64px}\
h1,h2,h3,p,ul{margin:0;padding:0}ul{list-style:none}\
a{color:var(--ink)}button{font:inherit;color:inherit;cursor:pointer}\
a:focus-visible,button:focus-visible{outline:3px solid #F3B244;outline-offset:3px}\
.intro{display:flex;flex-wrap:wrap;gap:32px 64px;align-items:flex-end;justify-content:space-between;padding:40px 0}\
.intro>div:first-child{flex:1 1 360px}\
.kicker{font-weight:700;font-size:20px;margin-bottom:10px}\
.intro h1{font-weight:700;font-size:clamp(34px,4.4vw,58px);line-height:1.05;text-wrap:balance;margin-bottom:12px}\
.intro p{color:var(--mute);font-size:18px}\
.stories{display:flex;flex-wrap:wrap;gap:16px 24px}\
.stories button{display:flex;flex-direction:column;align-items:center;gap:10px;padding:6px;border:0;background:transparent;font-weight:500;font-size:16px;transition:opacity .15s}\
.stories button[aria-pressed=false]{opacity:.38}\
.stories button[aria-pressed=true]{font-weight:700}\
.disc{display:flex;align-items:center;justify-content:center;width:88px;height:88px;border-radius:50%;flex:0 0 auto}\
.feature{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(360px,100%),1fr));border-radius:14px;overflow:hidden;background:var(--panel)}\
.feature .copy{display:flex;flex-direction:column;gap:14px;align-items:flex-start;padding:clamp(26px,4vw,48px);background:#F3B244;color:var(--ground)}\
.feature .when{font-weight:600}\
.feature h2{font-weight:700;font-size:clamp(30px,3.8vw,50px);line-height:1.04}\
.feature .copy p:nth-of-type(2){max-width:28em;font-size:18px}\
.art{display:flex;align-items:center;justify-content:center;min-height:260px;background-size:cover;background-position:center}\
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 24px;border:0;border-radius:999px;background:var(--ground);color:var(--ink);text-decoration:none;font-weight:600;font-size:16px}\
.btn:hover{background:#5A000A}\
.main{display:flex;flex-wrap:wrap;gap:44px;align-items:flex-start;padding-top:52px}\
.list{flex:999 1 540px;min-width:0;display:flex;flex-direction:column;gap:22px}\
.head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 24px}\
.head h2{font-weight:700;font-size:34px;line-height:1.1}.head p{color:var(--mute)}\
.cats{display:flex;flex-wrap:wrap;gap:10px}\
.cats button{min-height:44px;padding:0 20px;border:0;border-radius:999px;background:var(--panel);font-weight:500;font-size:16px}\
.cats button:hover{background:#55302D}\
.cats button[aria-pressed=true]{background:var(--ink);color:var(--ground)}\
.tickets{display:flex;flex-direction:column;gap:14px}\
.ticket{position:relative;display:flex;min-height:118px;border-radius:14px;background:var(--ink);color:var(--ground);text-decoration:none}\
.ticket:hover{background:#fff}\
.ticket::before,.ticket::after{content:'';position:absolute;left:101px;width:22px;height:22px;border-radius:50%;background:var(--ground)}\
.ticket::before{top:-11px}.ticket::after{bottom:-11px}\
.stub{flex:0 0 112px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:14px 0 0 14px;font-weight:600}\
.stub small{font-size:14px;letter-spacing:.06em;text-transform:uppercase}.stub b{font-size:44px;line-height:1.05;font-weight:700}\
.body{flex:1 1 0;min-width:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 24px;padding:18px 24px}\
.body h3{font-weight:600;font-size:23px;line-height:1.15;margin-bottom:4px}\
.body p,.body .cat{font-size:16px;color:#4A2A27}.body .cat{font-size:15px;font-weight:500}\
.body .act{display:flex;align-items:center;gap:18px}\
.pill{display:inline-flex;align-items:center;min-height:40px;padding:0 20px;border-radius:999px;background:var(--ground);color:var(--ink);font-weight:600;font-size:15px}\
.empty{padding:28px;border-radius:14px;background:var(--panel);color:var(--mute)}\
aside{flex:1 1 340px;min-width:0;display:flex;flex-direction:column;gap:18px;padding:26px;border-radius:14px;background:var(--panel)}\
.cal-head{display:flex;align-items:center;justify-content:space-between;gap:16px}\
.cal-head h2{font-weight:700;font-size:22px}.cal-head div{display:flex;gap:8px}\
.cal-head button{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border:0;border-radius:50%;background:#55302D;font-size:20px;line-height:1}\
.cal-head button:disabled{opacity:.35;cursor:default}\
.g7{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center}\
.dow{font-size:14px;font-weight:500;color:var(--mute)}\
.cell{display:flex;flex-direction:column;align-items:center;gap:4px;height:54px}\
.cell .n{display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;font-weight:500;font-size:16px}\
.cell.today .n{background:var(--ink);color:var(--ground)}\
.dots{display:flex;gap:3px;height:7px}.dots i{width:7px;height:7px;border-radius:50%}\
.legend{display:flex;flex-wrap:wrap;gap:8px 20px;font-size:15px}.legend li{display:flex;align-items:center;gap:8px}.legend i{width:10px;height:10px;border-radius:50%}\
.back{display:inline-flex;align-items:center;min-height:44px;margin-top:28px;padding:0 20px;border-radius:999px;background:var(--panel);text-decoration:none;font-weight:500}\
.big{border-radius:14px;background:var(--ink);color:var(--ground);overflow:hidden}\
.big .art{min-height:300px}\
.big .lower{display:flex;flex-wrap:wrap}\
.big .stub{flex:0 0 160px;border-radius:0;padding:32px 0}.big .stub b{font-size:80px}.big .stub small{font-size:17px}\
.info{flex:1 1 300px;min-width:0;display:flex;flex-direction:column;gap:14px;align-items:flex-start;padding:clamp(24px,3.5vw,44px)}\
.info .cat{font-weight:600;font-size:15px;letter-spacing:.06em;text-transform:uppercase;color:#4A2A27}\
.info h1{font-weight:700;font-size:clamp(32px,4.2vw,54px);line-height:1.04;text-wrap:balance}\
.info .lede{font-size:19px;max-width:30em}\
.facts{display:flex;flex-wrap:wrap;gap:10px 36px;font-size:17px}\
.facts b{display:block;font-weight:600;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:#4A2A27}\
.info .btn{min-height:54px;margin-top:8px;padding:0 30px;font-size:18px}\
.info .note{font-size:15px;color:#4A2A27}\
.form{display:flex;flex-direction:column;gap:12px;width:100%;max-width:440px;margin-top:8px}\
.form label{display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:15px}\
.form input{min-height:50px;padding:0 16px;border:0;border-radius:10px;background:#EDE4D8;color:var(--ground);font:inherit}\
.form input:focus-visible{outline:3px solid var(--ground);outline-offset:2px}\
.form .btn{align-self:flex-start;cursor:pointer}\
.err{color:#8A1C1C;font-weight:600;font-size:15px}\
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}\
.done{display:flex;flex-direction:column;gap:12px;align-items:flex-start;width:100%;margin-top:8px;padding:22px;border-radius:12px;background:#EDE4D8}\
.done h2{font-weight:700;font-size:22px;line-height:1.2}\
.links{display:flex;flex-wrap:wrap;gap:10px}\
.info .btn.alt,.btn.alt{min-height:46px;margin-top:0;padding:0 20px;font-size:16px;background:#D9CDBC;color:var(--ground);cursor:pointer}\
.btn.alt:hover{background:#CDBFAB}\
.host{display:flex;align-items:center;gap:18px}.host h2{font-weight:700;font-size:22px}.host p{color:var(--mute)}\
.side h3{font-weight:600;font-size:17px;padding-top:4px}\
.side li a{display:flex;justify-content:space-between;gap:16px;align-items:center;min-height:52px;margin-top:6px;padding:0 16px;border-radius:8px;background:#4D2825;text-decoration:none}\
.side li a:hover{background:#5C3431}.side li a span:last-child{color:var(--mute);font-size:15px;white-space:nowrap}\
@media (max-width:520px){.feature .art{min-height:170px}.feature .art img{width:150px}.body .act{width:100%;justify-content:space-between}.disc{width:68px;height:68px}.disc img{transform:scale(.78)}}\
@media (prefers-reduced-motion:reduce){*{transition:none!important}}";

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function text(html) { var d = document.createElement('div'); d.innerHTML = html || ''; return d.textContent.trim(); }
  function fmtTime(t) { var p = String(t || '').split(':'); if (p.length < 2) return ''; var h = +p[0], m = p[1]; return ((h + 11) % 12 + 1) + ':' + m + (h < 12 ? ' AM' : ' PM'); }
  function normalize(p) {
    var a = p.acf || {}, d = String(a.event_date || '').split('-');
    var media = ((p._embedded || {})['wp:featuredmedia'] || [])[0];
    var dt = new Date(+d[0], +d[1] - 1, +d[2]);
    return { id: p.slug || String(p.id), title: text(p.title && p.title.rendered), desc: text(p.content && p.content.rendered),
      y: +d[0], m: +d[1] - 1, d: +d[2], key: a.event_date, wd: dt.getDay(), time: fmtTime(a.start_time), sort: a.event_date + 'T' + a.start_time,
      b: B[a.building] ? a.building : 'rev', space: a.space || '', cat: a.category || 'Social', featured: !!a.featured,
      start: a.start_time || '00:00', end: a.end_time || '', cap: +a.capacity || 0, base: +a.rsvp_count || 0,
      img: media && media.source_url ? media.source_url : '' };
  }

  function mount(host) {
    var root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + CSS + '</style><div class="r"><div class="wrap" id="app"><p style="padding:48px 0">Loading events…</p></div></div>';
    var app = root.getElementById('app');
    var now = host.dataset.today ? new Date(host.dataset.today + 'T00:00:00') : new Date();
    var todayKey = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
    var pre = B[host.dataset.building] ? host.dataset.building : null;
    var sel = { rev: !pre || pre === 'rev', otto: !pre || pre === 'otto', honcho: !pre || pre === 'honcho' };
    var cat = 'All', EVENTS = [], month = 0, months = [], current = null, err = '', draft = { n: '', e: '', p: '' };
    var KEY = 'rounds-demo-rsvps';
    function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (x) { return []; } }
    function store(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (x) {} }
    function mine(e) { return load().filter(function (r) { return r.event === e.id; })[0] || null; }
    function taken(e) { return e.base + load().filter(function (r) { return r.event === e.id && r.status === 'confirmed'; }).length; }
    function isFull(e) { return e.cap > 0 && taken(e) >= e.cap; }
    function stamp(d) { function p(n) { return ('0' + n).slice(-2); } return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + 'T' + p(d.getHours()) + p(d.getMinutes()) + '00'; }
    function span(e) {
      var s = e.start.split(':'), a = new Date(e.y, e.m, e.d, +s[0], +s[1]), b;
      if (e.end) { var t = e.end.split(':'); b = new Date(e.y, e.m, e.d, +t[0], +t[1]); } else b = new Date(a.getTime() + 2 * 3600000);
      return [stamp(a), stamp(b)];
    }
    function calLinks(e) {
      var sp = span(e), where = e.space + ', ' + B[e.b].name + ', ' + B[e.b].addr + ', College Station, TX';
      var g = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(e.title) + '&dates=' + sp[0] + '/' + sp[1] + '&ctz=America/Chicago&location=' + encodeURIComponent(where) + '&details=' + encodeURIComponent(e.desc);
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//The Rounds//EN', 'BEGIN:VEVENT', 'UID:' + e.id + '@the-rounds', 'DTSTAMP:' + stamp(new Date()), 'DTSTART;TZID=America/Chicago:' + sp[0], 'DTEND;TZID=America/Chicago:' + sp[1], 'SUMMARY:' + e.title.replace(/([,;])/g, '\\$1'), 'LOCATION:' + where.replace(/([,;])/g, '\\$1'), 'DESCRIPTION:' + e.desc.replace(/([,;])/g, '\\$1'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      return '<div class="links"><a class="btn alt" href="' + g + '" target="_blank" rel="noopener">Add to Google Calendar</a><a class="btn alt" href="' + href + '" download="' + esc(e.id) + '.ics">Apple or Outlook (.ics)</a></div>';
    }
    function rsvpBlock(e) {
      var r = mine(e);
      if (r) return '<div class="done" role="status"><h2>' + (r.status === 'waitlist' ? 'You\'re on the waitlist, ' : 'You\'re on the list, ') + esc(r.name.split(' ')[0]) + '.</h2><p>' +
        (r.status === 'waitlist' ? 'We will email and text you if a spot opens up.' : 'A confirmation is on its way by email and text.') + '</p>' + (host.dataset.rsvp ? '' : '<p class="note">Demo: nothing is emailed or texted and this RSVP is saved only in this browser.</p>') + calLinks(e) +
        '<button type="button" class="btn alt" data-cancel="1">Cancel my RSVP</button></div>';
      var full = isFull(e);
      return '<form class="form" novalidate>' + (full ? '<p><b>This event is full.</b> Join the waitlist and we will email you if a spot opens.</p>' : '') +
        '<label>Name<input name="fullname" autocomplete="name" required value="' + esc(draft.n) + '"></label>' +
        '<label>Email<input name="email" type="email" autocomplete="email" required value="' + esc(draft.e) + '"></label>' +
        '<label>Mobile number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required value="' + esc(draft.p) + '"></label>' +
        '<label class="hp" aria-hidden="true">Company<input name="company" tabindex="-1" autocomplete="off"></label>' +
        (err ? '<p class="err" role="alert">' + esc(err) + '</p>' : '') +
        '<button type="submit" class="btn">' + (full ? 'Join the waitlist' : 'RSVP') + '</button><p class="note">We will email and text you about this event only. Message and data rates may apply. Open to residents of Rev, Otto and Honcho.</p></form>';
    }
    function isAll() { return sel.rev && sel.otto && sel.honcho; }
    function mk(e) { return e.y * 12 + e.m; }
    function stub(e) { var k = B[e.b]; return '<div class="stub" style="background:' + k.bg + ';color:' + k.fg + '"><small>' + DAY[e.wd].slice(0, 3) + '</small><b>' + e.d + '</b><small>' + MON[e.m].slice(0, 3) + '</small></div>'; }
    function art(e) {
      var k = B[e.b];
      return e.img ? '<div class="art" role="img" aria-label="' + esc(e.title) + '" style="background-image:url(&quot;' + esc(e.img) + '&quot;)"></div>'
        : '<div class="art" style="background:' + k.bg + '"><img src="' + BASE + 'assets/' + k.logo + '" alt="" width="' + (k.w * 2.2) + '"></div>';
    }

    function renderList() {
      var all = isAll();
      var up = EVENTS.filter(function (e) { return e.key >= todayKey; });
      var feat = up.filter(function (e) { return e.featured; })[0] || up[0];
      var list = up.filter(function (e) { return mk(e) === month && sel[e.b] && (cat === 'All' || e.cat === cat); });
      var cats = ['All'].concat(up.map(function (e) { return e.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
      var y = Math.floor(month / 12), m = month % 12, first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
      var cells = '';
      for (var i = 0; i < first; i++) cells += '<div class="cell"></div>';
      for (var d = 1; d <= days; d++) {
        var seen = {}, dots = '';
        list.forEach(function (e) { if (e.d === d && !seen[e.b]) { seen[e.b] = 1; dots += '<i style="background:' + B[e.b].bg + '"></i>'; } });
        var isToday = now.getFullYear() === y && now.getMonth() === m && now.getDate() === d;
        cells += '<div class="cell' + (isToday ? ' today' : '') + '"><span class="n">' + d + '</span><span class="dots">' + dots + '</span></div>';
      }
      var mi = months.indexOf(month);
      app.innerHTML =
        '<section class="intro"><div><p class="kicker">The Rounds</p><h1>Where are you headed this week?</h1><p>' + DAY[now.getDay()] + ', ' + MON[now.getMonth()] + ' ' + now.getDate() + '. Pick one building, two, or all three.</p></div>' +
        '<div class="stories" role="group" aria-label="Filter by building">' +
        '<button type="button" data-f="all" aria-pressed="' + all + '"><span class="disc" style="background:#3D1B19"><svg aria-hidden="true" width="46" height="46" viewBox="0 0 48 48"><circle cx="24" cy="10" r="7" fill="#F3B244"/><circle cx="37" cy="33" r="7" fill="#E9E8DA"/><circle cx="11" cy="33" r="7" fill="#889AAB"/></svg></span>All three</button>' +
        IDS.map(function (id) { var k = B[id]; return '<button type="button" data-f="' + id + '" aria-pressed="' + sel[id] + '"><span class="disc" style="background:' + k.bg + '"><img src="' + BASE + 'assets/' + k.logo + '" alt="" width="' + k.w + '"></span>' + k.name + '</button>'; }).join('') +
        '</div></section>' +
        (feat ? '<section class="feature" aria-label="Featured event"><div class="copy"><p class="when">' + DAY[feat.wd] + ', ' + MON[feat.m] + ' ' + feat.d + ' · ' + feat.time + '</p><h2>' + esc(feat.title) + '</h2><p>' + esc(feat.desc) + '</p><a class="btn" href="#rounds-' + esc(feat.id) + '">' + (mine(feat) ? 'You\'re going' : 'RSVP') + '</a></div>' + art(feat) + '</section>' : '') +
        '<section class="main"><div class="list"><div class="head"><h2>' + MON[m] + '</h2><p aria-live="polite">' + list.length + (list.length === 1 ? ' event' : ' events') + '</p></div>' +
        '<div class="cats" role="group" aria-label="Filter by type">' + cats.map(function (c) { return '<button type="button" data-c="' + esc(c) + '" aria-pressed="' + (c === cat) + '">' + esc(c) + '</button>'; }).join('') + '</div>' +
        '<div class="tickets">' + (list.length ? list.map(function (e) {
          return '<a class="ticket" href="#rounds-' + esc(e.id) + '">' + stub(e) + '<div class="body"><div><h3>' + esc(e.title) + '</h3><p>' + e.time + ' · ' + esc(e.space) + ' at ' + B[e.b].name + '</p></div><div class="act"><span class="cat">' + (isFull(e) && !mine(e) ? 'Waitlist only' : esc(e.cat)) + '</span><span class="pill">' + (mine(e) ? (mine(e).status === 'waitlist' ? 'Waitlisted' : 'Going') : 'RSVP') + '</span></div></div></a>';
        }).join('') : '<p class="empty">Nothing matches that mix this month. Try another building or switch back to All.</p>') + '</div></div>' +
        '<aside aria-label="Month calendar"><div class="cal-head"><h2>' + MON[m] + ' ' + y + '</h2><div><button type="button" data-m="-1" aria-label="Previous month"' + (mi <= 0 ? ' disabled' : '') + '>‹</button><button type="button" data-m="1" aria-label="Next month"' + (mi >= months.length - 1 ? ' disabled' : '') + '>›</button></div></div>' +
        '<div class="g7 dow" aria-hidden="true"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div><div class="g7">' + cells + '</div>' +
        '<ul class="legend">' + IDS.map(function (id) { return '<li><i style="background:' + B[id].bg + '"></i>' + B[id].name + '</li>'; }).join('') + '</ul></aside></section>';
    }

    function renderEvent(e) {
      var k = B[e.b]; current = e;
      var more = EVENTS.filter(function (x) { return x.b === e.b && x.id !== e.id && x.key >= todayKey; }).slice(0, 4);
      app.innerHTML = '<a class="back" href="#rounds">Back to all events</a>' +
        '<section class="main" style="padding-top:20px"><div class="list"><article class="big">' + art(e) + '<div class="lower">' + stub(e) +
        '<div class="info"><p class="cat">' + esc(e.cat) + '</p><h1>' + esc(e.title) + '</h1><p class="lede">' + esc(e.desc) + '</p>' +
        '<ul class="facts"><li><b>When</b>' + DAY[e.wd] + ', ' + MON[e.m] + ' ' + e.d + ' at ' + e.time + '</li><li><b>Where</b>' + esc(e.space) + ' at ' + k.name + '</li></ul>' +
        rsvpBlock(e) + '</div></div></article></div>' +
        '<aside class="side" aria-label="Host building"><div class="host"><span class="disc" style="background:' + k.bg + '"><img src="' + BASE + 'assets/' + k.logo + '" alt="" width="' + k.w + '"></span><div><h2>Hosted at ' + k.name + '</h2><p>' + k.addr + '</p></div></div><p>Open to residents of Rev, Otto and Honcho.</p>' +
        (more.length ? '<h3>More at ' + k.name + '</h3><ul>' + more.map(function (x) { return '<li><a href="#rounds-' + esc(x.id) + '"><span>' + esc(x.title) + '</span><span>' + MON[x.m].slice(0, 3) + ' ' + x.d + '</span></a></li>'; }).join('') + '</ul>' : '') + '</aside></section>';
    }

    function route(scroll) {
      var h = location.hash, e = null;
      if (h.indexOf('#rounds-') === 0) { var id = h.slice(8); e = EVENTS.filter(function (x) { return x.id === id; })[0]; }
      if (e) renderEvent(e); else renderList();
      if (scroll && h.indexOf('#rounds') === 0) host.scrollIntoView({ block: 'start' });
    }
    root.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || b.type === 'submit') return;
      if (b.dataset.cancel && current) { store(load().filter(function (r) { return r.event !== current.id; })); renderEvent(current); return; }
      if (b.dataset.f) {
        var id = b.dataset.f;
        if (id === 'all') sel = { rev: true, otto: true, honcho: true };
        else if (isAll()) { sel = { rev: false, otto: false, honcho: false }; sel[id] = true; }
        else { sel[id] = !sel[id]; if (!sel.rev && !sel.otto && !sel.honcho) sel = { rev: true, otto: true, honcho: true }; }
      } else if (b.dataset.c) cat = b.dataset.c;
      else if (b.dataset.m) { var i = months.indexOf(month) + (+b.dataset.m); if (months[i] != null) month = months[i]; }
      renderList();
    });
    root.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var f = ev.target, e = current; if (!e || f.elements.company.value) return;
      draft = { n: f.elements.fullname.value.trim(), e: f.elements.email.value.trim(), p: f.elements.phone.value.trim() };
      var digits = draft.p.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
      if (!draft.n || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(draft.e) || digits.length !== 10) { err = 'Enter your name, a valid email address and a 10-digit mobile number.'; renderEvent(e); return; }
      function finish(status) { var l = load(); l.push({ event: e.id, title: e.title, name: draft.n, email: draft.e, phone: draft.p, status: status, at: Date.now() }); store(l); err = ''; renderEvent(e); }
      if (host.dataset.rsvp) {
        fetch(host.dataset.rsvp, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: e.id, name: draft.n, email: draft.e, phone: draft.p }) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
          .then(function (d) { finish(d.status === 'waitlist' ? 'waitlist' : 'confirmed'); })
          .catch(function () { err = 'That did not go through. Please try again.'; renderEvent(e); });
      } else finish(isFull(e) ? 'waitlist' : 'confirmed');
    });
    window.addEventListener('hashchange', function () { err = ''; route(true); });

    fetch(host.dataset.feed).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (posts) {
      EVENTS = posts.map(normalize).filter(function (e) { return e.key; }).sort(function (a, b) { return a.sort < b.sort ? -1 : 1; });
      var up = EVENTS.filter(function (e) { return e.key >= todayKey; });
      months = up.map(mk).filter(function (v, i, a) { return a.indexOf(v) === i; });
      var cur = now.getFullYear() * 12 + now.getMonth();
      if (!months.length) months = [cur];
      month = months.indexOf(cur) >= 0 ? cur : months[0];
      route(false);
    }).catch(function () { app.innerHTML = '<p style="padding:48px 0">Events could not be loaded right now. Please check back soon.</p>'; });
  }

  if (!document.querySelector('link[data-rounds-font]')) {
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.roundsFont = '1';
    l.href = 'https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;500;600;700&display=swap';
    document.head.appendChild(l);
  }
  function start() { var el = document.getElementById('the-rounds'); if (el && !el.shadowRoot) mount(el); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
