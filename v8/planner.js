/* DHAFRA 365 — Time-aware day planner.
 * Orders stops by time of day: daylight stops first (nearest-next from the start point),
 * the sunset spot timed for sunset, and night stops after dark.
 * Drive times are estimates from straight-line distance x road factor.
 * Sunset is calculated for the chosen date at Liwa (NOAA solar formula, UAE time).
 */
(() => {
  const isAr = () => document.documentElement.lang === 'ar';
  const t = (en, ar) => (isAr() ? ar : en);
  const $ = id => document.getElementById(id);

  const STARTS = [
    { id: 'auh', n: ['Abu Dhabi city', 'مدينة أبوظبي'], ll: [24.4539, 54.3773] },
    { id: 'mz', n: ['Madinat Zayed', 'مدينة زايد'], ll: [23.652, 53.7047] },
    { id: 'liwa', n: ['Liwa (Mezaira\'a)', 'ليوا (مزيرعة)'], ll: [23.1389, 53.7805] }
  ];
  // kind: day = needs daylight, sunset = best at sunset, night = after dark
  const STOPS = [
    { id: 'fortm', icon: '🏰', n: ['Mezaira\'a Fort', 'حصن مزيرعة'], ll: [23.1389, 53.7805], mins: 45, kind: 'day', cost: 0, per: 'group', note: ['Confirm opening hours.', 'تأكد من أوقات الزيارة.'] },
    { id: 'fortd', icon: '🏯', n: ['Dhafeer Fort', 'حصن ظفير'], ll: [23.1268, 53.7544], mins: 40, kind: 'day', cost: 0, per: 'group', note: ['Confirm opening hours.', 'تأكد من أوقات الزيارة.'] },
    { id: 'dates', icon: '🌴', n: ['Liwa Palm Dates (potential partner)', 'تمور نخيل ليوا (شريك محتمل)'], ll: [23.118, 53.83], mins: 30, kind: 'day', cost: 60, per: 'group', note: ['Khalas dates box · 1 kg', 'صندوق تمر خلاص · 1 كغ'] },
    { id: 'quad', icon: '🏍️', n: ['Quad ride · Dune Riders Liwa (potential partner)', 'جولة رباعية · دون رايدرز ليوا (شريك محتمل)'], ll: [22.995, 53.805], mins: 60, kind: 'day', cost: 250, per: 'person', note: ['Daylight only, helmets included.', 'في النهار فقط، مع الخوذ.'] },
    { id: 'weave', icon: '🧺', n: ['Palm weaving workshop (potential partner)', 'ورشة الخوص (شريك محتمل)'], ll: [23.652, 53.7047], mins: 45, kind: 'day', cost: 95, per: 'person', note: ['Madinat Zayed', 'مدينة زايد'] },
    { id: 'moreeb', icon: '🌅', n: ['Moreeb Dune at sunset', 'تل مرعب وقت الغروب'], ll: [22.9805, 53.7866], mins: 40, kind: 'sunset', cost: 0, per: 'group', note: ['Arrive ~30 min before sunset.', 'الوصول قبل الغروب بنصف ساعة تقريباً.'] },
    { id: 'camp', icon: '⛺', n: ['Desert camp night · Najmat Al Dhafra (potential partner)', 'ليلة في المخيم · نجمة الظفرة (شريك محتمل)'], ll: [22.95, 54.05], mins: 180, kind: 'night', cost: 350, per: 'person', note: ['Dinner, campfire, stargazing.', 'عشاء وشبّة نار ومراقبة النجوم.'] }
  ];
  const DEFAULT = ['fortm', 'dates', 'quad', 'moreeb', 'camp'];

  const rad = d => d * Math.PI / 180;
  function km(a, b) {
    const R = 6371, dLat = rad(b[0] - a[0]), dLng = rad(b[1] - a[1]);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function drive(a, b) {
    const d = km(a, b) * 1.25;
    if (d < 0.5) return { km: 0, min: 0 };
    const speed = d > 40 ? 100 : d > 10 ? 70 : 40;
    return { km: Math.round(d), min: Math.max(5, Math.round(d / speed * 60 / 5) * 5) };
  }

  // NOAA sunset, minutes after local midnight in UAE time (UTC+4)
  function sunsetMin(dateStr, lat = 23.13, lng = 53.78) {
    const d = new Date(dateStr + 'T12:00:00Z');
    const start = Date.UTC(d.getUTCFullYear(), 0, 1);
    const n = Math.floor((d - start) / 864e5) + 1;
    const g = 2 * Math.PI / 365 * (n - 1);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    const ha = Math.acos(Math.cos(rad(90.833)) / (Math.cos(rad(lat)) * Math.cos(decl)) - Math.tan(rad(lat)) * Math.tan(decl)) * 180 / Math.PI;
    return Math.round(720 - 4 * (lng - ha) - eq + 240);
  }
  const fmt = m => {
    m = ((Math.round(m) % 1440) + 1440) % 1440;
    let h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0');
    const pm = h >= 12; h = h % 12 || 12;
    return `${h}:${mm} ${isAr() ? (pm ? 'م' : 'ص') : (pm ? 'PM' : 'AM')}`;
  };
  const dur = m => m >= 60 ? `${Math.floor(m / 60)}${t('h', 'س')} ${m % 60}${t('m', 'د')}` : `${m} ${t('min', 'د')}`;
  const today = () => new Date(Date.now() + 4 * 3600e3).toISOString().slice(0, 10);

  function build(opts) {
    const R = window.DHAFRA_RAIL;
    let start = STARTS.find(s => s.id === opts.start) || STARTS[0];
    let rail = null;
    if (opts.mode === 'rail' && R) {
      const sc = R.schedule(opts.date);
      const out = sc.out[Math.min(opts.train || 0, sc.out.length - 1)];
      const st = R.RAIL.stations.liwa;
      start = { id: 'rail', n: st.n, ll: st.ll };
      opts = Object.assign({}, opts, { time: out.liwa + 15 });
      rail = { sc, out, cls: opts.cls === 'premium' ? 1 : 0 };
    }
    const chosen = STOPS.filter(s => opts.stops.includes(s.id));
    const sunset = sunsetMin(opts.date);
    const day = chosen.filter(s => s.kind === 'day');
    const sun = chosen.find(s => s.kind === 'sunset');
    const night = chosen.filter(s => s.kind === 'night');
    // nearest-next ordering of daylight stops
    const ordered = [], pool = [...day];
    let pos = start.ll;
    while (pool.length) {
      pool.sort((a, b) => km(pos, a.ll) - km(pos, b.ll));
      const nx = pool.shift(); ordered.push(nx); pos = nx.ll;
    }
    const sunArrive = sunset - 30;
    const plan = [], moved = [];
    let now = opts.time, at = start.ll;
    for (const s of ordered) {
      const dr = drive(at, s.ll);
      const begin = now + dr.min, end = begin + s.mins;
      const limit = sun ? sunArrive - drive(s.ll, sun.ll).min : sunset - 15;
      if (end > limit) { moved.push(s); continue; }
      plan.push({ s, dr, begin, end }); now = end; at = s.ll;
    }
    if (sun) {
      const dr = drive(at, sun.ll);
      const begin = Math.max(now + dr.min, sunArrive);
      const wait = begin - (now + dr.min);
      plan.push({ s: sun, dr, begin, end: begin + Math.max(sun.mins, sunset + 10 - begin), wait });
      now = plan[plan.length - 1].end; at = sun.ll;
    }
    for (const s of night) {
      const dr = drive(at, s.ll);
      const begin = Math.max(now + dr.min, sunset + 15);
      plan.push({ s, dr, begin, end: begin + s.mins }); now = begin + s.mins; at = s.ll;
    }
    const people = Math.max(1, opts.people);
    const cost = plan.reduce((a, p) => a + (p.s.per === 'person' ? p.s.cost * people : p.s.cost), 0);
    const kmTotal = plan.reduce((a, p) => a + p.dr.km, 0);
    const driveTotal = plan.reduce((a, p) => a + p.dr.min, 0);
    let total = cost;
    if (rail) {
      const st = window.DHAFRA_RAIL.RAIL.stations.liwa;
      const back = drive(at, st.ll);
      const ready = now + back.min + 10;
      const overnight = plan.some(p => p.s.kind === 'night');
      let ret = null, nextDay = false;
      if (overnight) { ret = rail.sc.back[0]; nextDay = true; }
      else { ret = rail.sc.back.find(x => x.dep >= ready) || null; }
      rail.back = ret; rail.nextDay = nextDay; rail.toStation = back; rail.ready = ready;
      rail.fare = window.DHAFRA_RAIL.RAIL.fares.auh_liwa[rail.cls];
      total += rail.fare * people * 2;
    }
    return { start, plan, moved, sunset, cost: total, kmTotal, driveTotal, people, budget: opts.budget, rail, time: opts.time };
  }

  let last = null;

  function section() {
    let s = $('planner');
    if (!s) {
      s = document.createElement('section');
      s.id = 'planner';
      const map = $('map');
      map.parentNode.insertBefore(s, map);
    }
    return s;
  }

  function navLink() {
    const nav = $('nav');
    if (!nav) return;
    let a = $('navPlan');
    if (!a) {
      a = document.createElement('a'); a.id = 'navPlan'; a.href = '#planner';
      const m = [...nav.querySelectorAll('a')].find(l => l.getAttribute('href') === '#map');
      m ? nav.insertBefore(a, m) : nav.append(a);
    }
    a.textContent = t('Plan my day', 'خطط يومي');
  }

  function render() {
    const s = section();
    const keep = last ? last.opts : { date: today(), time: 600, start: 'liwa', people: 2, budget: 1500, stops: DEFAULT, mode: 'car', train: 0, cls: 'comfort' };
    s.innerHTML = `
      <h2>${t('Plan my day · ordered by time, sunset last', 'خطط يومي · مرتّب حسب الوقت والغروب في النهاية')}</h2>
      <p class="muted">${t('Pick what you want to do. The planner puts daylight stops first in the shortest order, times Moreeb Dune for sunset, and keeps the camp for after dark. Sunset is calculated for your date in Liwa.',
        'اختر ما تريد. يرتّب المخطط الأماكن النهارية أولاً بأقصر طريق، ويضبط تل مرعب على وقت الغروب، ويترك المخيم لما بعد المغرب. وقت الغروب محسوب لتاريخ رحلتك في ليوا.')}</p>
      <div class="card pl-form">
        <div class="fields">
          <label>${t('Date', 'التاريخ')}<input type="date" id="plDate" value="${keep.date}"></label>
          <label class="pl-car">${t('Start time', 'وقت الانطلاق')}<input type="time" id="plTime" value="${String(Math.floor(keep.time / 60)).padStart(2, '0')}:${String(keep.time % 60).padStart(2, '0')}"></label>
          <label>${t('How you travel', 'طريقة الوصول')}<select id="plMode"><option value="car"${keep.mode !== 'rail' ? ' selected' : ''}>🚗 ${t('By car', 'بالسيارة')}</option><option value="rail"${keep.mode === 'rail' ? ' selected' : ''}>🚆 ${t('Etihad Rail from Abu Dhabi', 'قطار الاتحاد من أبوظبي')}</option></select></label>
          <label class="pl-rail">${t('Train from Abu Dhabi', 'القطار من أبوظبي')}<select id="plTrain"></select></label>
          <label class="pl-rail">${t('Class', 'الدرجة')}<select id="plCls"><option value="comfort"${keep.cls !== 'premium' ? ' selected' : ''}>${t('Comfort', 'المريحة')}</option><option value="premium"${keep.cls === 'premium' ? ' selected' : ''}>${t('Premium', 'المميزة')}</option></select></label>
          <label class="pl-car">${t('Starting from', 'الانطلاق من')}<select id="plStart">${STARTS.map(x => `<option value="${x.id}"${x.id === keep.start ? ' selected' : ''}>${x.n[+isAr()]}</option>`).join('')}</select></label>
          <label>${t('People', 'عدد الأشخاص')}<input type="number" id="plPeople" min="1" max="20" value="${keep.people}"></label>
          <label>${t('Budget (AED)', 'الميزانية (درهم)')}<input type="number" id="plBudget" min="0" value="${keep.budget}"></label>
        </div>
        <div class="pl-stops">${STOPS.map(x => `<label class="pl-stop"><input type="checkbox" value="${x.id}"${keep.stops.includes(x.id) ? ' checked' : ''}> <span>${x.icon} ${x.n[+isAr()]}</span><small>${x.kind === 'day' ? t('daylight', 'نهاري') : x.kind === 'sunset' ? t('sunset', 'غروب') : t('after dark', 'بعد المغرب')} · ${x.mins} ${t('min', 'د')}</small></label>`).join('')}</div>
        <button id="plGo">${t('Build my day', 'رتّب يومي')}</button>
      </div>
      <div id="plOut" aria-live="polite"></div>`;
    $('plGo').onclick = go;
    const syncMode = () => {
      const rail = $('plMode').value === 'rail';
      document.querySelectorAll('#planner .pl-rail').forEach(e => e.style.display = rail ? '' : 'none');
      document.querySelectorAll('#planner .pl-car').forEach(e => e.style.display = rail ? 'none' : '');
      const R = window.DHAFRA_RAIL;
      if (R) {
        const sc = R.schedule($('plDate').value || today());
        const cur = Number($('plTrain').value || keep.train || 0);
        $('plTrain').innerHTML = sc.out.map((x, i) => `<option value="${i}"${i === cur ? ' selected' : ''}>${R.fmt(x.dep)} → ${t('Liwa', 'ليوا')} ≈ ${R.fmt(x.liwa)}</option>`).join('');
      }
    };
    $('plMode').onchange = syncMode; $('plDate').onchange = syncMode;
    syncMode();
    if (last) show(build(last.opts), last.opts);
    navLink();
  }

  function readOpts() {
    const [hh, mm] = ($('plTime').value || '10:00').split(':').map(Number);
    return {
      date: $('plDate').value || today(),
      time: hh * 60 + mm,
      start: $('plStart').value,
      mode: $('plMode').value,
      train: Number($('plTrain').value || 0),
      cls: $('plCls').value,
      people: Number($('plPeople').value) || 1,
      budget: Number($('plBudget').value) || 0,
      stops: [...document.querySelectorAll('.pl-stop input:checked')].map(i => i.value)
    };
  }

  function go() {
    const opts = readOpts();
    if (!opts.stops.length) { $('plOut').innerHTML = `<p class="amb-err">${t('Choose at least one stop.', 'اختر مكاناً واحداً على الأقل.')}</p>`; return; }
    const r = build(opts);
    last = { opts, r };
    show(r, opts);
    window.DHAFRA_PLAN = r;
    const S = (window.DHAFRA_STATS = window.DHAFRA_STATS || {}); S.plans = (S.plans || 0) + 1;
  }

  function show(r) {
    const out = $('plOut');
    const warn = [];
    if (r.moved.length) warn.push(t(`Not enough daylight for: ${r.moved.map(m => m.n[0]).join(', ')}. Start earlier or keep it for tomorrow morning.`,
      `لا يكفي ضوء النهار لـ: ${r.moved.map(m => m.n[1]).join('، ')}. انطلق أبكر أو اتركه لصباح الغد.`));
    if (r.budget && r.cost > r.budget) warn.push(t(`Estimated cost ${r.cost} AED is above your budget of ${r.budget} AED.`, `التكلفة التقديرية ${r.cost} درهم أعلى من ميزانيتك ${r.budget} درهم.`));
    const sunStop = r.plan.find(x => x.s.kind === 'sunset');
    if (sunStop && sunStop.begin > r.sunset) warn.push(t(`You reach Moreeb Dune after sunset (${fmt(r.sunset)}). Take an earlier train or start earlier.`, `ستصل إلى تل مرعب بعد الغروب (${fmt(r.sunset)}). خذ قطاراً أبكر أو انطلق أبكر.`));
    if (r.rail && !r.rail.back) warn.push(t('Your day ends after the last train back to Abu Dhabi. Remove a stop, take an earlier train, or stay overnight at the camp.', 'يومك ينتهي بعد آخر قطار إلى أبوظبي. احذف مكاناً، أو خذ قطاراً أبكر، أو بِت في المخيم.'));
    const pts = [r.start.ll, ...r.plan.map(p => p.s.ll)];
    const g = `https://www.google.com/maps/dir/?api=1&origin=${pts[0].join(',')}&destination=${pts[pts.length - 1].join(',')}${pts.length > 2 ? '&waypoints=' + pts.slice(1, -1).map(p => p.join(',')).join('|') : ''}&travelmode=driving`;
    out.innerHTML = `
      <div class="pl-summary">
        <div><small>${t('Sunset in Liwa', 'الغروب في ليوا')}</small><div class="stat">🌅 ${fmt(r.sunset)}</div></div>
        <div><small>${t('Driving (estimate)', 'القيادة (تقديرية)')}</small><div class="stat">${Math.floor(r.driveTotal / 60)}${t('h', 'س')} ${r.driveTotal % 60}${t('m', 'د')}</div><small>${r.kmTotal} km</small></div>
        <div><small>${t('Estimated cost', 'التكلفة التقديرية')}</small><div class="stat">${r.cost.toLocaleString('en-US')} AED</div><small>${r.people} ${t('people', 'أشخاص')}${r.rail ? t(' · incl. return train tickets', ' · شامل تذاكر القطار ذهاباً وإياباً') : ''}</small></div>
      </div>
      ${warn.map(w => `<p class="pl-warn">⚠️ ${w}</p>`).join('')}
      <ol class="pl-line">
        ${r.rail ? `<li class="pl-train">🚆 <b>${fmt(r.rail.out.dep)}</b> ${t('Abu Dhabi (MBZ City) → Liwa', 'أبوظبي (مدينة محمد بن زايد) ← ليوا')} ≈ <b>${fmt(r.rail.out.liwa)}</b> · ${r.rail.fare} AED${t(' / person', ' للشخص')}</li>
        <li class="pl-drive">🚕 ${t('Taxi or rental car from Liwa Station (book ahead)', 'تاكسي أو سيارة مستأجرة من محطة ليوا (احجز مسبقاً)')}</li>` : ''}
        <li class="pl-start"><b>${fmt(r.time)}</b> · ${t('Leave', 'الانطلاق من')} ${r.start.n[+isAr()]}</li>
        ${r.plan.map((p, i) => `
          ${p.dr.min ? `<li class="pl-drive">🚗 ${p.dr.min} ${t('min', 'د')} · ${p.dr.km} km</li>` : ''}
          ${p.wait > 4 ? `<li class="pl-drive">☕ ${t(`Free time before sunset: ${dur(p.wait)} (rest, lunch, or add a stop)`, `وقت حر قبل الغروب: ${dur(p.wait)} (استراحة أو غداء أو أضف مكاناً)`)}</li>` : ''}
          <li class="pl-stopline${p.s.kind === 'sunset' ? ' pl-sun' : p.s.kind === 'night' ? ' pl-night' : ''}">
            <span class="pl-num">${i + 1}</span>
            <div><b>${fmt(p.begin)} – ${fmt(p.end)}</b> · ${p.s.icon} ${p.s.n[+isAr()]}<br><small>${p.s.note[+isAr()]}${p.s.cost ? ` · ${p.s.cost} AED${p.s.per === 'person' ? t(' / person', ' للشخص') : ''}` : ''}</small></div>
          </li>`).join('')}
        ${r.rail && r.rail.back ? `<li class="pl-drive">🚕 ${r.rail.toStation.min} ${t('min to Liwa Station', 'د إلى محطة ليوا')}</li>
        <li class="pl-train">🚆 <b>${fmt(r.rail.back.dep)}</b>${r.rail.nextDay ? ` <small>(${t('next morning', 'صباح اليوم التالي')})</small>` : r.rail.back.late ? ` <small>(${t('after midnight', 'بعد منتصف الليل')})</small>` : ''} ${t('Liwa → Abu Dhabi', 'ليوا ← أبوظبي')} ≈ <b>${fmt(r.rail.back.auh)}</b></li>` : ''}
      </ol>
      <div class="actions">
        <button id="plMap">🗺️ ${t('Show route on the map', 'اعرض المسار على الخارطة')}</button>
        <a class="pl-g" href="${g}" target="_blank" rel="noopener">${t('Open in Google Maps ↗', 'افتح في خرائط Google ↗')}</a>
      </div>
      <small class="muted">${t('Drive times are estimates (straight-line distance × 1.25 at typical speeds). Partner stops are potential partners and their prices are illustrative. Check opening hours before you go.',
        'أوقات القيادة تقديرية (المسافة المباشرة × 1.25 بسرعات معتادة). أماكن الشركاء لشركاء محتملين وأسعارهم توضيحية. تحقق من أوقات الزيارة قبل الذهاب.')}</small>`;
    $('plMap').onclick = () => drawRoute(r);
  }

  let routeLayer = null;
  function drawRoute(r) {
    const D = window.DHAFRA_MAP;
    if (D && D.drawRoute) {   // 3D map (map3d.js)
      const pts3 = [r.start.ll, ...r.plan.map(p => p.s.ll)];
      const labels = pts3.map((p, i) => i === 0 ? r.start.n[+isAr()] : `${i}. ${r.plan[i - 1].s.n[+isAr()]} · ${fmt(r.plan[i - 1].begin)}`);
      if (D.drawRoute(pts3, labels)) return;
    }
    const M = D && D.map;
    if (!M || !window.L) return;
    if (routeLayer) M.removeLayer(routeLayer);
    const pts = [r.start.ll, ...r.plan.map(p => p.s.ll)];
    routeLayer = L.layerGroup().addTo(M);
    L.polyline(pts, { color: '#d0662f', weight: 4, dashArray: '8 6', opacity: .95 }).addTo(routeLayer);
    pts.forEach((p, i) => L.marker(p, { zIndexOffset: 2000, icon: L.divIcon({ className: 'pl-pin', html: `<span>${i === 0 ? '▶' : i}</span>`, iconSize: [26, 26], iconAnchor: [13, 13] }) })
      .bindTooltip(i === 0 ? r.start.n[+isAr()] : `${i}. ${r.plan[i - 1].s.n[+isAr()]} · ${fmt(r.plan[i - 1].begin)}`).addTo(routeLayer));
    $('map').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => M.fitBounds(L.latLngBounds(pts).pad(0.25)), 450);
  }

  window.DHAFRA_PLANNER = { build, sunsetMin, drawRoute };

  const css = document.createElement('style');
  css.textContent = `
    .pl-form{display:grid;gap:14px}
    .pl-stops{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px}
    .pl-stop{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;align-items:center;background:#f5f1e7;border-radius:10px;padding:8px 10px;cursor:pointer}
    .pl-stop input{width:auto;grid-row:span 2}
    .pl-stop small{color:#6b6b5d}
    .pl-summary{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:16px 0 8px}
    .pl-summary>div{background:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 1px 0 #eadfc8}
    .pl-summary .stat{font-size:24px}
    .pl-warn{background:#fdf0e3;border-radius:10px;padding:8px 12px;color:#7a4a12}
    .pl-line{list-style:none;padding:0;margin:12px 0;display:grid;gap:6px}
    .pl-line li{padding:6px 10px}
    .pl-start{font-weight:600;color:#245c48}
    .pl-train{background:#142d27;color:#f4e6c5;border-radius:12px}.pl-train b{color:#fff}
    .pl-drive{color:#6b6b5d;font-size:14px;border-inline-start:3px dashed #d0662f;margin-inline-start:16px}
    .pl-stopline{display:flex;gap:12px;align-items:flex-start;background:#fff;border-radius:12px;box-shadow:0 1px 0 #eadfc8}
    .pl-num{background:#245c48;color:#fff;border-radius:50%;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;font-weight:700;flex:none}
    .pl-sun{background:linear-gradient(90deg,#fff3e2,#fff)}.pl-sun .pl-num{background:#d0662f}
    .pl-night{background:linear-gradient(90deg,#e7ebf6,#fff)}.pl-night .pl-num{background:#2b3a67}
    .pl-g{align-self:center;color:#245c48;font-weight:600}
    .pl-pin span{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#d0662f;color:#fff;font-weight:700;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.4);font-size:13px}`;
  document.head.append(css);

  render();
  $('lang').addEventListener('click', () => setTimeout(render, 0));
})();
