/* HAKKEYOI shared interactive search palette & deep-link opener */
(function(){
  var INDEX = [{"cat": "Page", "title": "Home — Today's Front Page", "sub": "Latest headlines, countdown to Hatsu 2027, top of the banzuke", "meta": "index", "url": "/"}, {"cat": "Page", "title": "Banzuke — Full Makuuchi Rankings", "sub": "All 42 top-division wrestlers East & West with Kyushu 2026 records", "meta": "42 ranks", "url": "/banzuke"}, {"cat": "Page", "title": "Wrestlers — All 43 Profiles", "sub": "Full biographies, stats, career records and CC photography", "meta": "43 profiles", "url": "/wrestlers"}, {"cat": "Page", "title": "Basics — Sumo Rules & Dohyo Anatomy", "sub": "Ring diagram, two ways to win, fouls, pyramid, kimarite & glossary", "meta": "Guide", "url": "/basics"}, {"cat": "Page", "title": "History — 1,500 Years of Sumo", "sub": "From Kojiki (712) and Edo ukiyo-e to Hakuho and Onosato", "meta": "712–Today", "url": "/history"}, {"cat": "Page", "title": "Watch — Tickets & Hatsu 2027 Guide", "sub": "General sale Dec 5 10:00 JST, seat map, 7-Eleven pickup, tours", "meta": "Dec 5 sale", "url": "/watch"}, {"cat": "Page", "title": "Shops & Map — 18 Verified Ryogoku Places", "sub": "Chanko restaurants, sumo goods, Sumo Museum & morning practice", "meta": "18 places", "url": "/shops"}, {"cat": "Page", "title": "News — Dispatches & Features", "sub": "Kyushu 2026 results, Hatsu 2027 previews & official ticket alerts", "meta": "Latest", "url": "/news"}, {"cat": "Article", "title": "Onosato Wins 7th Emperor's Cup in Kyushu Playoff", "sub": "Beat Wakamotoharu by watashikomi at 13–2 — eyes first three-peat in January", "meta": "Nov 29", "url": "/article-20261129-kyushu-final"}, {"cat": "Article", "title": "The Tour Begins: Winter Jungyo 2026", "sub": "18 towns in 19 days starting in Amakusa — December sumo schedule", "meta": "Nov 29", "url": "/article-20261129-winter-jungyo"}, {"cat": "Article", "title": "Oike, 19, Promoted to Juryo", "sub": "Takes his father's ring name alongside brother sekiwake Fujinokawa", "meta": "Nov 29", "url": "/article-20261129-oike-new-juryo"}, {"cat": "Article", "title": "Hoshoryu & the Yokozuna Deliberation Council", "sub": "Council praises Hoshoryu's grit after his 9–6 Kyushu comeback", "meta": "Nov 29", "url": "/article-20261129-hoshoryu-council"}, {"cat": "Article", "title": "Road to Hatsu 2027: Aonishiki Kadoban, Atamifuji & Waka Brothers", "sub": "Three storylines shaping the Dec 21 banzuke before Tokyo opens Jan 10", "meta": "Nov 28", "url": "/article-20261128-hatsu-storylines"}, {"cat": "Article", "title": "Hatsu 2027 Ticket Guide: General Sale Opens Dec 5 (10:00 JST)", "sub": "How to buy via Ticket Oosumo, seat tiers and avoiding resellers", "meta": "Nov 27", "url": "/article-20261127-hatsu-tickets"}, {"cat": "Topic", "title": "Kimarite — Winning Techniques (寄り切り・押し出し・上手投げ)", "sub": "Yorikiri, Oshidashi, Hatakikomi, Uwatenage, Shitatenage, Okuridashi", "meta": "Basics", "url": "/basics#kimarite"}, {"cat": "Topic", "title": "Anatomy of the Dohyo (土俵)", "sub": "4.55m tawara circle, toku-dawara, shikiri lines, janome sand", "meta": "Basics", "url": "/basics#dohyo"}, {"cat": "Topic", "title": "Kinjite — Forbidden Moves (禁じ手)", "sub": "Closed fists, hair-pulling, eye-gouging, throat grabs", "meta": "Basics", "url": "/basics#kinjite"}, {"cat": "Topic", "title": "Sumo Glossary (用語集)", "sub": "Banzuke, Basho, Gyoji, Heya, Kachi-koshi, Kesho-mawashi, Mono-ii, Sekitori", "meta": "Basics", "url": "/basics#glossary"}, {"cat": "Wrestler", "title": "Onosato (大の里)", "sub": "Yokozuna · East — Nishonoseki stable", "meta": "13–2 ★", "url": "/wrestlers#btn-onosato"}, {"cat": "Wrestler", "title": "Hoshoryu (豊昇龍)", "sub": "Yokozuna · West — Tatsunami stable", "meta": "9–6", "url": "/wrestlers#btn-hoshoryu"}, {"cat": "Wrestler", "title": "Aonishiki (安青錦)", "sub": "Ozeki · East — Ajigawa stable", "meta": "7–8 · Kadoban", "url": "/wrestlers#btn-aonishiki"}, {"cat": "Wrestler", "title": "Kirishima (霧島)", "sub": "Ozeki · East — Otowayama stable", "meta": "10–5", "url": "/wrestlers#btn-kirishima"}, {"cat": "Wrestler", "title": "Kotozakura (琴櫻)", "sub": "Ozeki · West — Sadogatake stable", "meta": "8–7", "url": "/wrestlers#btn-kotozakura"}, {"cat": "Wrestler", "title": "Fujinokawa (藤ノ川)", "sub": "Sekiwake · East — Isenoumi stable", "meta": "7–8", "url": "/wrestlers#btn-fujinokawa"}, {"cat": "Wrestler", "title": "Atamifuji (熱海富士)", "sub": "Sekiwake · West — Isegahama stable", "meta": "11–4", "url": "/wrestlers#btn-atamifuji"}, {"cat": "Wrestler", "title": "Churanoumi (美ノ海)", "sub": "Komusubi · East — Kise stable", "meta": "4–11", "url": "/wrestlers#btn-churanoumi"}, {"cat": "Wrestler", "title": "Yoshinofuji (義ノ富士)", "sub": "Komusubi · West — Isegahama stable", "meta": "7–8", "url": "/wrestlers#btn-yoshinofuji"}, {"cat": "Wrestler", "title": "Asanoyama (朝乃山)", "sub": "Maegashira 1 · East — Takasago stable", "meta": "10–5", "url": "/wrestlers#btn-asanoyama"}, {"cat": "Wrestler", "title": "Fujiryoga (藤凌駕)", "sub": "Maegashira 1 · West — Fujishima stable", "meta": "9–6", "url": "/wrestlers#btn-fujiryoga"}, {"cat": "Wrestler", "title": "Ura (宇良)", "sub": "Maegashira 2 · East — Kise stable", "meta": "6–9", "url": "/wrestlers#btn-ura"}, {"cat": "Wrestler", "title": "Fujiseiun (藤青雲)", "sub": "Maegashira 2 · West — Fujishima stable", "meta": "7–8", "url": "/wrestlers#btn-fujiseiun"}, {"cat": "Wrestler", "title": "Takayasu (高安)", "sub": "Maegashira 3 · East — Tagonoura stable", "meta": "3–12", "url": "/wrestlers#btn-takayasu"}, {"cat": "Wrestler", "title": "Hakunofuji (伯乃富士)", "sub": "Maegashira 3 · West — Isegahama stable", "meta": "5–10", "url": "/wrestlers#btn-hakunofuji"}, {"cat": "Wrestler", "title": "Takerufuji (尊富士)", "sub": "Maegashira 4 · East — Isegahama stable", "meta": "5–10", "url": "/wrestlers#btn-takerufuji"}, {"cat": "Wrestler", "title": "Daieisho (大栄翔)", "sub": "Maegashira 4 · West — Oitekaze stable", "meta": "5–10", "url": "/wrestlers#btn-daieisho"}, {"cat": "Wrestler", "title": "Hiradoumi (平戸海)", "sub": "Maegashira 5 · East — Sakaigawa stable", "meta": "4–11", "url": "/wrestlers#btn-hiradoumi"}, {"cat": "Wrestler", "title": "Gonoyama (豪ノ山)", "sub": "Maegashira 5 · West — Takekuma stable", "meta": "8–7", "url": "/wrestlers#btn-gonoyama"}, {"cat": "Wrestler", "title": "Kotoshoho (琴勝峰)", "sub": "Maegashira 6 · East — Sadogatake stable", "meta": "8–7", "url": "/wrestlers#btn-kotoshoho"}, {"cat": "Wrestler", "title": "Kotoeiho (琴栄峰)", "sub": "Maegashira 6 · West — Sadogatake stable", "meta": "7–2–6", "url": "/wrestlers#btn-kotoeiho"}, {"cat": "Wrestler", "title": "Wakamotoharu (若元春)", "sub": "Maegashira 7 · East — Arashio stable", "meta": "13–2 · Playoff", "url": "/wrestlers#btn-wakamotoharu"}, {"cat": "Wrestler", "title": "Kinbozan (金峰山)", "sub": "Maegashira 7 · West — Kise stable", "meta": "11–4", "url": "/wrestlers#btn-kinbozan"}, {"cat": "Wrestler", "title": "Roga (狼雅)", "sub": "Maegashira 8 · East — Futagoyama stable", "meta": "10–5", "url": "/wrestlers#btn-roga"}, {"cat": "Wrestler", "title": "Nishikifuji (錦富士)", "sub": "Maegashira 8 · West — Isegahama stable", "meta": "8–7", "url": "/wrestlers#btn-nishikifuji"}, {"cat": "Wrestler", "title": "Oshoma (欧勝馬)", "sub": "Maegashira 9 · East — Naruto stable", "meta": "7–8", "url": "/wrestlers#btn-oshoma"}, {"cat": "Wrestler", "title": "Asakoryu (朝紅龍)", "sub": "Maegashira 9 · West — Takasago stable", "meta": "1–10–4", "url": "/wrestlers#btn-asakoryu"}, {"cat": "Wrestler", "title": "Shishi (獅司)", "sub": "Maegashira 10 · East — Ikazuchi stable", "meta": "0–11–4", "url": "/wrestlers#btn-shishi"}, {"cat": "Wrestler", "title": "Oho (王鵬)", "sub": "Maegashira 10 · West — Otake stable", "meta": "9–6", "url": "/wrestlers#btn-oho"}, {"cat": "Wrestler", "title": "Takanosho (隆の勝)", "sub": "Maegashira 11 · East — Minatogawa stable", "meta": "10–5", "url": "/wrestlers#btn-takanosho"}, {"cat": "Wrestler", "title": "Asahakuryu (朝白龍)", "sub": "Maegashira 11 · West — Takasago stable", "meta": "11–4", "url": "/wrestlers#btn-asahakuryu"}, {"cat": "Wrestler", "title": "Ichiyamamoto (一山本)", "sub": "Maegashira 12 · East — Hanaregoma stable", "meta": "9–6", "url": "/wrestlers#btn-ichiyamamoto"}, {"cat": "Wrestler", "title": "Abi (阿炎)", "sub": "Maegashira 12 · West — Shikoroyama stable", "meta": "6–9", "url": "/wrestlers#btn-abi"}, {"cat": "Wrestler", "title": "Toshinofuji (寿之富士)", "sub": "Maegashira 13 · East — Isegahama stable", "meta": "8–7", "url": "/wrestlers#btn-toshinofuji"}, {"cat": "Wrestler", "title": "Asasuiryu (朝翠龍)", "sub": "Maegashira 13 · West — Takasago stable", "meta": "4–11", "url": "/wrestlers#btn-asasuiryu"}, {"cat": "Wrestler", "title": "Tokihayate (時疾風)", "sub": "Maegashira 14 · East — Tokitsukaze stable", "meta": "5–10", "url": "/wrestlers#btn-tokihayate"}, {"cat": "Wrestler", "title": "Dewanoryu (出羽ノ龍)", "sub": "Maegashira 14 · West — Dewanoumi stable", "meta": "8–7", "url": "/wrestlers#btn-dewanoryu"}, {"cat": "Wrestler", "title": "Tamawashi (玉鷲)", "sub": "Maegashira 15 · East — Kataonami stable", "meta": "10–5", "url": "/wrestlers#btn-tamawashi"}, {"cat": "Wrestler", "title": "Kitanowaka (北の若)", "sub": "Maegashira 15 · West — Hakkaku stable", "meta": "9–6", "url": "/wrestlers#btn-kitanowaka"}, {"cat": "Wrestler", "title": "Arashifuji (嵐富士)", "sub": "Maegashira 16 · East — Isegahama stable", "meta": "7–8", "url": "/wrestlers#btn-arashifuji"}, {"cat": "Wrestler", "title": "Kyokukaiyu (旭海雄)", "sub": "Maegashira 16 · West — Oshima stable", "meta": "8–7", "url": "/wrestlers#btn-kyokukaiyu"}, {"cat": "Wrestler", "title": "Daiseizan (大青山)", "sub": "Maegashira 17 · East — Arashio stable", "meta": "3–12", "url": "/wrestlers#btn-daiseizan"}, {"cat": "Wrestler", "title": "Wakatakakage (若隆景)", "sub": "Juryo Champion · Returns Jan 2027 — Arashio stable", "meta": "14–1 ★", "url": "/wrestlers#btn-wakatakakage"}, {"cat": "Shop / Spot", "title": "Chanko Kirishima — Ryogoku Main Branch", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Chanko Kawasaki", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Sumo Chaya Terao", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Chanko Ohuchi", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Kokugikan Official Shop (Sumo Meihinkan)", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Ryogoku Takahashi", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Lion-do (King-Size Clothing)", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Sumida Noren", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Sumida Hokusai Museum Shop", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Sumo Museum", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Edo-Tokyo Museum", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Ryogoku Edo Noren", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "JR Ryogoku Station — Yokozuna Portraits & Handprints", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Arashio-beya — Morning Practice Viewing", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Asakusa Sumo Club", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "Asakusa Sumo Club ANNEX", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "THE SUMO LIVE RESTAURANT Hirakuza — Ginza Tokyo", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}, {"cat": "Shop / Spot", "title": "THE SUMO HALL Hirakuza Osaka", "sub": "Verified sumo place in Ryogoku / Tokyo / Osaka", "meta": "Map", "url": "/shops"}];

  function openTargetWrestler(){
    var h = location.hash;
    if(!h || h.length < 2) return;
    var id = h.slice(1);
    var btn = document.getElementById(id) || document.getElementById('btn-' + id);
    if(btn && btn.classList && btn.classList.contains('rhead')){
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', 'true');
      if(panel) panel.hidden = false;
      setTimeout(function(){ btn.scrollIntoView({behavior:'smooth', block:'center'}); }, 60);
    }
  }
  openTargetWrestler();
  window.addEventListener('hashchange', openTargetWrestler);

  var header = document.querySelector('header');
  if(!header) return;
  var nav = header.querySelector('nav.main, nav.sections, nav.nav-links');
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'hk-search-btn';
  btn.setAttribute('aria-label', 'Search wrestlers, rules, news and shops');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg><span>Search</span><span class="hk-search-kbd">⌘K</span>';

  var navTopCta = header.querySelector('.nav-top .nav-cta');
  var ticketCta = header.querySelector('.nav-cta, .tickets, .tickets-pill, .btn-gold');
  if(navTopCta){
    navTopCta.classList.add('hk-top-actions');
    navTopCta.insertBefore(btn, navTopCta.firstChild);
  } else {
    var container = (nav && nav.parentElement) || header.querySelector('.hrow, .nav, .navwrap, .nav-inner, .masthead-in, .wrap') || header;
    var actions = document.createElement('div');
    actions.className = 'hk-top-actions';
    actions.appendChild(btn);
    if(ticketCta && ticketCta !== btn){
      actions.appendChild(ticketCta);
    }
    if(nav && nav.parentElement === container && nav.nextSibling){
      container.insertBefore(actions, nav.nextSibling);
    } else {
      container.appendChild(actions);
    }
  }

  if(nav){
    var activeLink = nav.querySelector('a[aria-current="page"], a.current');
    if(activeLink){
      setTimeout(function(){
        if(nav.scrollWidth > nav.clientWidth){
          nav.scrollLeft = Math.max(0, activeLink.offsetLeft - (nav.clientWidth - activeLink.offsetWidth) / 2);
        }
      }, 40);
    }
  }

  var dlg = document.createElement('dialog');
  dlg.id = 'hk-search-dialog';
  dlg.setAttribute('aria-label', 'Search HAKKEYOI');
  dlg.innerHTML = '' +
    '<div class="hk-dlg-head">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>' +
      '<input id="hk-search-input" type="search" placeholder="Search 43 wrestlers, rules, news, Ryogoku shops…" autocomplete="off" />' +
      '<button type="button" class="hk-dlg-close" id="hk-dlg-close">ESC</button>' +
    '</div>' +
    '<div class="hk-dlg-body">' +
      '<p class="hk-dlg-hint" id="hk-dlg-hint">Quick Jump — Popular</p>' +
      '<ul class="hk-res-list" id="hk-res-list"></ul>' +
    '</div>';
  document.body.appendChild(dlg);

  var input = document.getElementById('hk-search-input');
  var list = document.getElementById('hk-res-list');
  var hint = document.getElementById('hk-dlg-hint');
  var closeBtn = document.getElementById('hk-dlg-close');
  var activeIdx = 0;

  function render(q){
    var query = (q || '').trim().toLowerCase();
    var matches;
    if(!query){
      matches = INDEX.slice(0, 11);
      hint.textContent = 'Pages, Latest News & Guides';
    } else {
      matches = INDEX.filter(function(item){
        var hay = (item.cat + ' ' + item.title + ' ' + item.sub + ' ' + item.meta).toLowerCase();
        return hay.indexOf(query) !== -1;
      }).slice(0, 18);
      hint.textContent = matches.length ? (matches.length + ' match' + (matches.length === 1 ? '' : 'es')) : 'No matches — try a wrestler name, kimarite, or Ryogoku';
    }
    activeIdx = 0;
    list.innerHTML = matches.map(function(m, idx){
      return '<li class="hk-res-item"><a href="' + m.url + '"' + (idx === 0 ? ' aria-selected="true"' : '') + '>' +
        '<span class="hk-res-cat">' + m.cat + '</span>' +
        '<span><span class="hk-res-title">' + m.title + '</span><span class="hk-res-sub">' + m.sub + '</span></span>' +
        '<span class="hk-res-meta">' + m.meta + '</span>' +
      '</a></li>';
    }).join('');
  }

  function openDlg(){
    render('');
    if(typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    setTimeout(function(){ input.value = ''; input.focus(); }, 20);
  }

  function closeDlg(){
    if(typeof dlg.close === 'function' && dlg.open) dlg.close();
    else dlg.removeAttribute('open');
  }

  btn.addEventListener('click', openDlg);
  closeBtn.addEventListener('click', closeDlg);
  dlg.addEventListener('click', function(e){
    if(e.target === dlg) closeDlg();
    if(e.target.closest('a')) closeDlg();
  });
  input.addEventListener('input', function(){ render(input.value); });

  input.addEventListener('keydown', function(e){
    var links = list.querySelectorAll('a');
    if(!links.length) return;
    if(e.key === 'ArrowDown'){
      e.preventDefault();
      links[activeIdx].removeAttribute('aria-selected');
      activeIdx = (activeIdx + 1) % links.length;
      links[activeIdx].setAttribute('aria-selected', 'true');
      links[activeIdx].scrollIntoView({block:'nearest'});
    } else if(e.key === 'ArrowUp'){
      e.preventDefault();
      links[activeIdx].removeAttribute('aria-selected');
      activeIdx = (activeIdx - 1 + links.length) % links.length;
      links[activeIdx].setAttribute('aria-selected', 'true');
      links[activeIdx].scrollIntoView({block:'nearest'});
    } else if(e.key === 'Enter'){
      e.preventDefault();
      links[activeIdx].click();
    }
  });

  document.addEventListener('keydown', function(e){
    if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'){
      e.preventDefault();
      if(dlg.open) closeDlg(); else openDlg();
    } else if(e.key === '/' && !dlg.open && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName)){
      e.preventDefault();
      openDlg();
    }
  });

  /* Affiliate tag / partner link helper (set IDs locally or via window.HAKKEYOI_CONFIG without committing private IDs) */
  var HAKKEYOI_AFFILIATE = window.HAKKEYOI_CONFIG || { amazonTag: '', a8WrapPrefix: '' };
  if(HAKKEYOI_AFFILIATE.amazonTag){
    var amzLinks = document.querySelectorAll('a[data-amz]');
    for(var i = 0; i < amzLinks.length; i++){
      var a = amzLinks[i];
      var href = a.getAttribute('href') || '';
      if(href.indexOf('tag=') === -1){
        a.setAttribute('href', href + (href.indexOf('?') === -1 ? '?' : '&') + 'tag=' + encodeURIComponent(HAKKEYOI_AFFILIATE.amazonTag));
      }
    }
  }
  if(HAKKEYOI_AFFILIATE.a8WrapPrefix){
    var a8Links = document.querySelectorAll('a[data-a8]');
    for(var j = 0; j < a8Links.length; j++){
      var l = a8Links[j];
      var orig = l.getAttribute('href') || '';
      if(orig && orig.indexOf(HAKKEYOI_AFFILIATE.a8WrapPrefix) !== 0){
        l.setAttribute('href', HAKKEYOI_AFFILIATE.a8WrapPrefix + encodeURIComponent(orig));
      }
    }
  }
})();
