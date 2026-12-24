/* DHAFRA 365: a light home page with headline cards; every card opens its own page.
 * Pages are groups of the existing sections, addressed by hash (#festivals, #planner ...), so
 * older links, the browser's Back button and scripts that scroll to a section keep working. */
(() => {
  const isAr = () => document.documentElement.lang === 'ar';
  const t = (en, ar) => (isAr() ? ar : en), L = a => a[+isAr()], $ = id => document.getElementById(id);
  // Welcome scenes, about three seconds each. at: the point kept in view when cropped (phones crop the sides);
  // from/to: camera move (x%, y%, zoom); near: optional foreground cut-out that moves more, for depth.
  const I = 'img/home/hero-';
  const SLIDES = [
    { src: I + 'dunes.jpg', near: I + 'dunes-near.webp', at: '46% 50%', from: [0, 1.2, 1.05], to: [0, -.6, 1.13], c: ['Where the silence speaks.', 'حيث يتحدث الصمت.'] },
    { src: I + 'coast.jpg', at: '38% 50%', from: [1.6, 0, 1.13], to: [-1.6, 0, 1.06], c: ['Where gold meets blue.', 'حيث يعانق الذهب الأزرق.'] },
    { src: I + 'train.jpg', at: '84% 50%', from: [-1.4, 0, 1.05], to: [1.4, 1, 1.13], c: ['Where horizons come closer.', 'حيث تقترب الآفاق.'],
      note: ['Illustration inspired by Etihad Rail’s Dune sandworm train, Liwa, December 2026', 'صورة مستوحاة من قطار «ديون» لقطارات الاتحاد، ليوا، ديسمبر 2026'] },
    { src: I + 'dates.jpg', at: '36% 50%', from: [0, 0, 1.05], to: [1, 1, 1.15], c: ['Where roots tell stories.', 'حيث تروي الجذور حكاياتها.'] },
    { src: I + 'festival.jpg', at: '24% 50%', from: [1.2, 0, 1.12], to: [-1, 0, 1.06], c: ['Where traditions come alive.', 'حيث تنبض التقاليد بالحياة.'] },
    { src: I + 'palm.jpg', at: '54% 50%', from: [0, -.6, 1.13], to: [0, .6, 1.04], c: ['Where your story takes root.', 'حيث تتجذر حكايتك.'] }
  ];
  const HOLD = 3200, FADE = 1100;
  const PAGES = [
    { id: 'festivals', s: ['festivals'], img: 'img/buggy.jpg', n: ['Festivals', 'المهرجانات'], d: ['What is on now, and what comes next', 'ما يجري الآن وما يأتي بعده'] },
    { id: 'planner', s: ['planner', 'rail', 'agent'], img: 'img/quad.jpg', n: ['Plan your trip', 'خطط رحلتك'], d: ['Your day hour by hour, and how to get here', 'يومك ساعة بساعة، وكيف تصل إلينا'],
      sub: { planner: ['Plan my day', 'خطط يومي'], rail: ['By train', 'بالقطار'], agent: ['Suggestions for you', 'اقتراحات لك'] } },
    { id: 'map', s: ['map'], img: 'img/home/map.jpg', n: ['Map', 'الخارطة'], d: ['Al Dhafra in 3D, place by place', 'الظفرة ثلاثية الأبعاد، مكاناً مكاناً'] },
    { id: 'partners', s: ['partners', 'discover'], img: 'img/dates.jpg', n: ['Local partners', 'الشركاء المحليون'], d: ['Buy and book from the people who live here', 'اشترِ واحجز من أهل المنطقة'],
      sub: { partners: ['Partners', 'الشركاء'], discover: ['Market and what’s next', 'السوق والقادم'] } },
    { id: 'mark', s: ['mark', 'stories', 'ambassador', 'passport'], img: 'img/ambassador.jpg', n: ['Leave your mark', 'اترك أثرك'], d: ['A few words on the sand, and an act that keeps them', 'كلمات على الرمل، وفعل يبقيها'],
      sub: { mark: ['Leave your mark', 'اترك أثرك'], stories: ['365 Stories', 'قصص 365'], ambassador: ['Become an ambassador', 'كن سفيراً'], passport: ['Impact passport', 'جواز الأثر'] } },
    { id: 'landscape', s: ['notice', 'landscape', 'testing', 'sources'], img: 'img/camp.jpg', n: ['About the project', 'عن المشروع'], d: ['What is real, what is a trial, and our sources', 'ما هو حقيقي وما هو تجريبي، ومصادرنا'],
      sub: { landscape: ['Why we are different', 'ما يميزنا'], testing: ['Rate the platform', 'قيّم المنصة'], sources: ['Sources', 'المصادر'] } }
  ];
  const pageOf = id => PAGES.find(p => p.s.includes(id) || p.id === id);
  const main = $('top'), hero = document.querySelector('.hero');
  let cur;

  // shell
  const pn = document.createElement('div'); pn.className = 'pn'; pn.setAttribute('role', 'navigation');
  const menu = document.createElement('button'); menu.id = 'menu'; menu.type = 'button';
  menu.innerHTML = '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
  $('nav').after(pn); $('lang').after(menu);
  const ptop = document.createElement('div'); ptop.id = 'ptop';
  const home = document.createElement('div'); home.id = 'home';
  main.prepend(ptop); hero.after(home);
  const mapEl = $('map'), mapIntro = document.createElement('div'); mapIntro.id = 'mapIntro'; mapEl.prepend(mapIntro);
  const trace = window.DHAFRA_TRACE && window.DHAFRA_TRACE.el;
  // DHAFRAN speaks from the welcome itself.
  const guide = document.createElement('div'); guide.className = 'guide'; hero.querySelector('.in').after(guide);
  const WAVE = '<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
  const MIC = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  guide.addEventListener('submit', e => { e.preventDefault(); const i = guide.querySelector('input'); ask(i.value.trim(), true); i.value = ''; });
  guide.addEventListener('click', e => { const b = e.target.closest('[data-send],[data-mic]'); if (!b) return; if (b.dataset.send) ask(b.dataset.send, true); else { ask(''); const m = $('df-mic'); if (m) m.click(); } });
  // On phones the 3D map takes every touch, so it wakes only when tapped and lets go once scrolled past.
  const veil = document.createElement('button'); veil.type = 'button'; veil.id = 'veil'; veil.innerHTML = '<span></span>';
  veil.onclick = () => { veil.hidden = true; drift = false; };
  let drift = !matchMedia('(prefers-reduced-motion:reduce)').matches, mapSeen = false;
  mapEl.addEventListener('pointerdown', () => { drift = false; });
  new IntersectionObserver(e => { mapSeen = e[0].isIntersecting; if (!mapSeen) veil.hidden = false; }).observe(mapEl);
  // The model turns slowly on the home page until somebody touches it.
  (function turn() { const d = window.DHAFRA_MAP && window.DHAFRA_MAP.dio; if (d && drift && mapSeen && !cur && !document.hidden) d.orbit(.0011); requestAnimationFrame(turn); })();
  const setMenu = o => { document.body.classList.toggle('menu', o); menu.setAttribute('aria-expanded', o); };
  menu.onclick = () => setMenu(!document.body.classList.contains('menu'));

  let recaption = () => {};
  function heroMedia() {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const stage = document.createElement('div'); stage.className = 'stage'; stage.setAttribute('aria-hidden', 'true');
    hero.querySelector('.bg').replaceWith(stage);
    const pose = ([x, y, z], k) => `translate3d(${x * k}%,${y * k}%,0) scale(${1 + (z - 1) * k})`;
    const make = s => {
      const el = document.createElement('div'); el.className = 'slide';
      el.innerHTML = `<div class="far"><img src="${s.src}" alt="" style="object-position:${s.at}"></div>` + (s.near ? `<div class="near"><img src="${s.near}" alt="" style="object-position:${s.at}"></div>` : '');
      return el;
    };
    let i = 0, timer, paused = calm, live = [];
    const cap = document.createElement('p'); cap.className = 'cap'; hero.querySelector('.txt').prepend(cap);
    const note = document.createElement('small'); note.className = 'note'; hero.append(note);
    const bars = document.createElement('div'); bars.className = 'bars'; bars.setAttribute('aria-hidden', 'true'); bars.innerHTML = '<i></i>'.repeat(SLIDES.length); hero.querySelector('.txt').append(bars);
    const say = quiet => {
      cap.textContent = L(SLIDES[i].c); note.textContent = SLIDES[i].note ? L(SLIDES[i].note) : ''; [...bars.children].forEach((b, k) => b.classList.toggle('on', k === i));
      if (!calm && !quiet) cap.animate([{ opacity: 0, transform: 'translateY(22px)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 650, delay: 120, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' });
    };
    recaption = () => say(true);
    function put(first) {
      const s = SLIDES[i], el = make(s); stage.append(el); say();
      const time = { duration: HOLD + FADE * 2, easing: 'linear', fill: 'both' };
      const an = calm ? [] : [el.querySelector('.far').animate([{ transform: pose(s.from, 1) }, { transform: pose(s.to, 1) }], time)];
      if (s.near && !calm) an.push(el.querySelector('.near').animate([{ transform: pose(s.from, 1.5) }, { transform: pose(s.to, 1.5) }], time));
      if (!first) an.push(el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'both' }));
      live = [...live.slice(-1), { el, an }];
      while (stage.children.length > 2) stage.firstChild.remove();
    }
    function next() {
      const n = (i + 1) % SLIDES.length, im = new Image();
      im.src = SLIDES[n].src; if (SLIDES[n].near) new Image().src = SLIDES[n].near;
      const go = () => { if (paused) return; i = n; put(); plan(); };
      (im.decode ? im.decode() : Promise.resolve()).then(go, () => { i = n; plan(); });
    }
    const plan = () => { clearTimeout(timer); if (!paused && SLIDES.length > 1) timer = setTimeout(next, HOLD); };
    const run = on => { live.forEach(l => l.an.forEach(a => (on ? a.play() : a.pause()))); on ? plan() : clearTimeout(timer); };
    put(true); plan();
    if (calm) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pause';
    const paint = () => { b.innerHTML = paused ? '<svg width="16" height="16" fill="currentColor"><path d="M3 1l12 7-12 7z"/></svg>' : '<svg width="16" height="16" fill="currentColor"><path d="M2 1h4v14H2zM10 1h4v14h-4z"/></svg>'; b.setAttribute('aria-label', paused ? t('Play background', 'تشغيل الخلفية') : t('Pause background', 'إيقاف الخلفية')); };
    b.onclick = () => { paused = !paused; paint(); run(!paused); };
    paint(); hero.append(b);
    // Parallax: the picture trails the page while scrolling and leans gently towards the pointer.
    const inn = hero.querySelector('.in'); let mx = 0, my = 0, cx = 0, cy = 0, raf = 0;
    const step = () => {
      raf = 0; if (hero.hasAttribute('data-off')) return;
      cx += (mx - cx) * .07; cy += (my - cy) * .07;
      const y = Math.min(scrollY, innerHeight);
      stage.style.transform = `translate3d(${(-cx * 14).toFixed(2)}px,${(y * .28 - cy * 9).toFixed(2)}px,0)`;
      inn.style.transform = `translate3d(${(cx * 5).toFixed(2)}px,${(-y * .06).toFixed(2)}px,0)`; inn.style.opacity = Math.max(0, 1 - y / (innerHeight * .75));
      if (Math.abs(mx - cx) + Math.abs(my - cy) > .003) raf = requestAnimationFrame(step);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
    if (matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; kick(); });
    addEventListener('scroll', kick, { passive: true });
    new IntersectionObserver(e => { if (!paused) run(e[0].isIntersecting); }).observe(hero);
    document.addEventListener('visibilitychange', () => { if (!paused) run(!document.hidden && !hero.hasAttribute('data-off')); });
  }

  function ask(q, send) {
    const o = $('df-open'), panel = $('df-panel');
    if (o && !(panel && !panel.hidden && panel.offsetParent)) o.click();
    const i = $('df-input') || document.querySelector('#df-panel input,#df-panel textarea');
    if (q && i) { i.value = q; if (send && i.form) i.form.requestSubmit(); else i.focus(); }
  }

  function render() {
    const demo = document.body.classList.contains('demo'), list = PAGES.filter(p => !(demo && p.id === 'landscape'));
    menu.setAttribute('aria-label', t('Menu', 'القائمة')); pn.setAttribute('aria-label', t('Main', 'الرئيسية'));
    pn.innerHTML = list.map(p => `<a href="#${p.id}" ${cur === p ? 'aria-current="page"' : ''}>${L(p.n)}</a>`).join('');
    hero.querySelector('.word').textContent = t('Al Dhafra 365', 'الظفرة 365');
    guide.innerHTML = `<div class="who">${WAVE}<p><b>${t('I’m DHAFRAN', 'أنا ظفران')}</b><span>${t('Ask me anything about Al Dhafra', 'اسألني عن أي شي في الظفرة')}</span></p></div>
      <form><input maxlength="300" required autocomplete="off" aria-label="${t('Ask DHAFRAN', 'اسأل ظفران')}" placeholder="${t('What would you like to do today?', 'شو ودّك تسوي اليوم؟')}"><button type="button" data-mic="1" aria-label="${t('Talk to DHAFRAN', 'تكلم مع ظفران')}">${MIC}</button><button>${t('Ask', 'اسأل')}</button></form>
      <div class="chips">${[['Plan me a day in Liwa', 'رتّب لي يوم في ليوا'], ['Where is the best sunset?', 'وين أحلى غروب؟'], ['Buy dates from a farm', 'أبا أشتري تمر من مزرعة']].map(q => `<button type="button" data-send="${L(q)}">${L(q)}</button>`).join('')}</div>`;
    mapIntro.innerHTML = `<h2>${t('Al Dhafra in your hands', 'الظفرة بين يديك')}</h2><p>${t('Choose a place and step inside. Look around, change the light, and hear its story.', 'اختر مكاناً وادخل إليه. تجوّل فيه، وغيّر الإضاءة، واسمع حكايته.')}</p>
      <div class="doors">${(window.DHAFRA_WORLDS ? window.DHAFRA_WORLDS.list : []).map(w => `<button type="button" data-world="${w.id}"><img src="img/worlds/${w.id}.jpg" alt="" loading="lazy"><span><b>${L(w.n)}</b><i>${L(w.s)}</i></span></button>`).join('')}</div>
      <p class="more">${t('Or fly over the map to', 'أو حلّق فوق الخارطة إلى')}</p>
      <div class="flys">${[['dalma', 'Dalma Island', 'جزيرة دلما'], ['sby', 'Sir Bani Yas', 'صير بني ياس'], ['crystal', 'Al Kristala Farm', 'مزرعة الكريستالة']].map(([i, e, a]) => `<button type="button" data-fly="${i}">${t(e, a)}</button>`).join('')}</div>`;
    veil.querySelector('span').textContent = t('Tap to explore the map', 'المس لاستكشاف الخارطة');
    const P = window.DHAFRA_PARTNERS || [], farm = P.find(p => p.real), price = x => `<bdi>${x.toLocaleString('en-US')} ${t('AED', 'درهم')}</bdi>`;
    const goods = farm ? [['k1', 0], ['k3', 1], ['k4', 2]].map(([id, k]) => ({ it: farm.items.find(x => x.id === id), img: farm.imgs[k] })) : [];
    home.innerHTML = `
      ${farm ? `<div class="w" id="market"><div class="row"><div><h2>${t('Buy it from the people who grow it, or harvest it yourself and meet the locals', 'اشترِ ممن يزرعه، أو احصد بنفسك والتقِ المحليين')}</h2><p class="lead">${t('Al Kristala Farm in Al Dhafra is our first local partner. These are its real products and prices.', 'مزرعة الكريستالة في الظفرة أول شريك محلي معنا. هذه منتجاتها وأسعارها الحقيقية.')}</p></div><a href="#partners">${t('All products', 'كل المنتجات')}</a></div>
        <div class="goods">${goods.map(({ it, img }) => `<article><img src="${img}" alt="" loading="lazy"><div><h3>${L(it.n)}</h3><b>${price(it.p)}</b>${it.x ? `<small>${t('Excluding VAT and delivery', 'غير شامل الضريبة والتوصيل')}</small>` : ''}<button type="button" data-buy="${it.id}">${t('Add to my order', 'أضف إلى طلبي')}</button></div></article>`).join('')}</div>
        <div class="order" hidden><span></span><a href="#partners" data-order="1">${t('Review my order', 'راجع طلبي')}</a></div>
        <div class="harvest"><img src="img/home/hero-dates.jpg" alt="" loading="lazy"><div><h3>${t('Harvest it yourself', 'احصد بنفسك')}</h3>
          <p>${t('Pick the dates in their summer season and sit with the people who grew them.', 'اقطف التمر في موسمه الصيفي، واجلس مع من زرعه.')}</p><small>${t('A proposed experience. Dates and visits are confirmed by the farm.', 'تجربة مقترحة، والمزرعة هي من يؤكد الموعد والزيارة.')}</small>
          <a href="${farm.wa}?text=${encodeURIComponent(t('Hello, I found you on Al Dhafra 365. Can I visit the farm and join the date harvest?', 'السلام عليكم، وصلت لكم عن طريق الظفرة 365. هل أقدر أزور المزرعة وأشارك في حصاد التمر؟'))}" target="_blank" rel="noopener">${t('Ask the farm about a visit', 'اسأل المزرعة عن زيارة')}</a></div></div>
        <div class="row small"><h3>${t('Who else could join', 'من يمكن أن ينضم')}</h3><p>${t('Example businesses, not partners yet', 'أمثلة لمشاريع، وليست شركاء بعد')}</p></div>
        <div class="others">${P.filter(p => !p.real).map(p => `<a href="#partners"><img src="${p.img}" alt="" loading="lazy"><b>${L(p.type)}</b><i>${t('From', 'من')} ${price(Math.min(...p.items.map(i => i.p)))}</i></a>`).join('')}</div></div>` : ''}
      <div class="wide" id="traceSlot"></div>
      <div class="w"><div class="row"><h2>${t('Al Dhafra, told by its visitors', 'الظفرة كما يرويها زوارها')}</h2><a href="#stories">${t('All stories', 'كل القصص')}</a></div>
        <div class="tease">${[['british', 1, 'I Arrived a Stranger'], ['iraqi', 1, 'The Thing I Forgot'], ['egyptian', 0, 'The Footprint of a Stranger']].map(([i, ok, n]) => `<button type="button" ${ok ? `data-story="${i}"` : 'disabled'} aria-label="${n}"><img src="img/stories/${i}.jpg" alt="" loading="lazy">${ok ? '' : `<em>${t('Coming soon', 'قريباً')}</em>`}</button>`).join('')}</div>
        <p class="fine">${t('Dramatised scenes, made with AI.', 'مشاهد تمثيلية بالذكاء الاصطناعي.')}</p></div>
      <div class="w"><h2>${t('Before you come', 'قبل أن تأتي')}</h2>
        <div class="go">${list.filter(p => ['festivals', 'planner', 'landscape'].includes(p.id)).map(p => `<a href="#${p.id}"><img src="${p.img}" alt="" loading="lazy"><span><b>${L(p.n)}</b><i>${L(p.d)}</i></span></a>`).join('')}</div></div>`;
    let f = document.querySelector('footer nav');
    if (!f) { f = document.createElement('nav'); document.querySelector('footer').append(f); }
    f.innerHTML = list.map(p => `<a href="#${p.id}">${L(p.n)}</a>`).join('');
    top();
  }
  function top(active) {
    if (!cur) { ptop.innerHTML = ''; return; }
    const sub = cur.sub ? Object.entries(cur.sub).filter(([id]) => $(id) && getComputedStyle($(id)).display !== 'none' || !document.body.classList.contains('demo')) : [];
    const on = active || cur.id;
    ptop.innerHTML = `<div><h1>${L(cur.n)}</h1><p>${L(cur.d)}</p><div class="sub">${sub.map(([id, n]) => `<a href="#${id}" ${id === on ? 'aria-current="true"' : ''}>${L(n)}</a>`).join('')}</div></div>`;
  }

  function show(id, instant) {
    const next = pageOf(id), changed = next !== cur;
    cur = next;
    document.body.classList.toggle('home', !cur);
    hero.toggleAttribute('data-off', !!cur); home.toggleAttribute('data-off', !!cur); ptop.toggleAttribute('data-off', !cur);
    // A page shows one section at a time, so nothing is a long scroll. Home opens on the 3D map.
    const open = !cur ? ['map'] : cur ? (cur.sub && cur.sub[id] ? [id] : [cur.s.find(x => cur.sub ? cur.sub[x] : true)]) : [];
    if (cur && cur.id === 'landscape') open.push('notice');
    [...main.children].forEach(e => { if (e !== hero && e !== home && e !== ptop && e.tagName !== 'STYLE' && e.tagName !== 'SCRIPT') e.toggleAttribute('data-off', !open.includes(e.id)); });
    [...pn.children].forEach(a => a.getAttribute('href') === '#' + (cur && cur.id) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const after = cur ? ptop : hero; if (after.nextElementSibling !== mapEl) after.after(mapEl);
    const stage3d = $('lvStage'); if (stage3d && veil.parentNode !== stage3d) stage3d.append(veil);
    if (trace) { const slot = cur ? $('mark') : $('traceSlot'); if (slot && trace.parentNode !== slot) slot.prepend(trace); setTimeout(window.DHAFRA_TRACE.draw, 30); }
    top(open[0]); setMenu(false);
    document.title = (cur ? L(cur.n) + ' · ' : '') + 'DHAFRA 365';
    if (changed || instant) window.scrollTo({ top: 0, behavior: 'instant' });
    setTimeout(() => dispatchEvent(new Event('resize')), 60);
  }
  const route = () => { const h = location.hash.slice(1); if (h === 'explore') { show(''); mapEl.scrollIntoView({ behavior: 'smooth' }); return; } show(h, true); };

  // Other scripts scroll to sections; open the section's page first if it is closed.
  const native = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (o) {
    const s = this.closest && this.closest('main>[data-off]');
    if (s && pageOf(s.id)) { history.pushState(null, '', '#' + s.id); show(s.id, true); }
    return native.call(this, o);
  };

  document.addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (b) ask(b.dataset.ask);
    const f = e.target.closest('[data-fly]'); if (f) { drift = false; veil.hidden = true; if (window.DHAFRA_MAP) window.DHAFRA_MAP.focus(f.dataset.fly); }
    const y = e.target.closest('[data-buy]'); if (y) {
      const real = document.querySelector(`#partners [data-add="${y.dataset.buy}"]`); if (!real) return; real.click(); y.textContent = t('Added', 'أُضيف'); setTimeout(() => { y.textContent = t('Add to my order', 'أضف إلى طلبي'); }, 1500);
      const o = home.querySelector('.order'); o.dataset.n = +(o.dataset.n || 0) + 1; o.hidden = false; o.querySelector('span').textContent = t('In your order: ', 'في طلبك: ') + o.dataset.n; }
    if (e.target.closest('[data-order]')) setTimeout(() => $('ptBasket') && $('ptBasket').scrollIntoView({ behavior: 'smooth' }), 150); });
  addEventListener('hashchange', route); addEventListener('popstate', route);
  addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 60), { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  mapEl.querySelector('#mapIntro').insertAdjacentHTML('beforebegin', '<span id="explore"></span>'); $('start').href = '#explore';
  $('start').addEventListener('click', e => { if (!document.body.classList.contains('demo')) { e.preventDefault(); mapEl.scrollIntoView({ behavior: 'smooth' }); } });
  heroMedia(); render(); route();
  $('lang').addEventListener('click', () => setTimeout(() => { render(); route(); recaption(); }, 80));
  // Some sections are added after load.
  addEventListener('load', () => setTimeout(route, 120));
})();
