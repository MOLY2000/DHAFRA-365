/* DHAFRA 365 — Etihad Rail: getting to Al Dhafra by train.
 * Timetable: Liwa International Festival schedule (official festival site, 10 Dec 2026 – 3 Jan 2027).
 * Outside that window: regular service published at the station opening (30 Nov 2026).
 * Arrival times are estimated from published journey times (Abu Dhabi → Madinat Zayed ≈ 55 min, → Liwa ≈ 80 min).
 * Fares: published one-way Comfort / Premium fares (Nov 2026). Always confirm on the Etihad Rail app or website.
 */
(() => {
  const isAr = () => document.documentElement.lang === 'ar';
  const t = (en, ar) => (isAr() ? ar : en);
  const $ = id => document.getElementById(id);
  const m = s => { const [h, mm] = s.split(':').map(Number); return h * 60 + mm; };

  const RAIL = {
    book: 'https://www.etihadrail.ae/',
    stations: {
      auh: { n: ['Abu Dhabi · Mohamed bin Zayed City Station', 'محطة أبوظبي · مدينة محمد بن زايد'], ll: [24.3339, 54.5297], exact: true, q: 'Abu Dhabi Mohamed bin Zayed City Station Etihad Rail' },
      mz: { n: ['Madinat Zayed Station', 'محطة مدينة زايد'], ll: [23.665, 53.705], exact: false, q: 'Etihad Rail Madinat Zayed Station' },
      liwa: { n: ['Liwa Station (Mezaira\'a)', 'محطة ليوا (مزيرعة)'], ll: [23.125, 53.79], exact: false, q: 'Etihad Rail Liwa Station Mezairaa' }
    },
    festival: { from: '2026-12-10', to: '2027-01-03', out: ['08:00', '14:10', '15:25', '17:20'], back: ['09:40', '19:20', '21:20', '00:55'] },
    regular: { out: ['14:25'], back: ['19:20'] },
    mins: { toMZ: 55, toLiwa: 80, liwaToMZ: 26 },
    fares: { auh_liwa: [59, 149], auh_mz: [49, 139], mz_liwa: [19, 49] },
    soon: [['Al Mirfa', 'المرفأ'], ['Al Dhannah (Ruwais)', 'الظنّة (الرويس)'], ['Al Sila', 'السلع']]
  };
  const fmt = mins => {
    mins = ((Math.round(mins) % 1440) + 1440) % 1440;
    let h = Math.floor(mins / 60); const mm = String(mins % 60).padStart(2, '0'); const pm = h >= 12; h = h % 12 || 12;
    return `${h}:${mm} ${isAr() ? (pm ? 'م' : 'ص') : (pm ? 'PM' : 'AM')}`;
  };
  const uaeNow = () => new Date(Date.now() + 4 * 3600e3);
  const dateStr = d => d.toISOString().slice(0, 10);

  function schedule(ds) {
    const f = RAIL.festival;
    const fest = ds >= f.from && ds <= f.to;
    const s = fest ? f : RAIL.regular;
    return {
      festival: fest,
      out: s.out.map(d => ({ dep: m(d), mz: m(d) + RAIL.mins.toMZ, liwa: m(d) + RAIL.mins.toLiwa })),
      back: s.back.map(d => { const dep = m(d) + (d === '00:55' ? 1440 : 0); return { dep, mz: dep + RAIL.mins.liwaToMZ, auh: dep + RAIL.mins.toLiwa, late: d === '00:55' }; })
    };
  }
  window.DHAFRA_RAIL = { RAIL, schedule, fmt };

  function section() {
    let s = $('rail');
    if (!s) {
      s = document.createElement('section');
      s.id = 'rail';
      const before = $('planner') || $('map');
      before.parentNode.insertBefore(s, before);
    }
    return s;
  }
  function navLink() {
    const nav = $('nav'); if (!nav) return;
    let a = $('navRail');
    if (!a) {
      a = document.createElement('a'); a.id = 'navRail'; a.href = '#rail';
      const p = [...nav.querySelectorAll('a')].find(l => l.getAttribute('href') === '#planner') || [...nav.querySelectorAll('a')].find(l => l.getAttribute('href') === '#map');
      p ? nav.insertBefore(a, p) : nav.append(a);
    }
    a.textContent = t('By train', 'بالقطار');
  }

  function nextTrains() {
    const now = uaeNow(); const ds = dateStr(now); const cur = now.getUTCHours() * 60 + now.getUTCMinutes();
    const sc = schedule(ds);
    const nOut = sc.out.find(x => x.dep > cur);
    const nBack = sc.back.find(x => x.dep > cur);
    const left = d => { const x = d - cur; return x >= 60 ? `${Math.floor(x / 60)}${t('h', 'س')} ${x % 60}${t('m', 'د')}` : `${x} ${t('min', 'د')}`; };
    return `
      <div class="rl-next">
        <div><small>${t('Next train · Abu Dhabi → Liwa', 'القطار القادم · أبوظبي ← ليوا')}</small><b>${nOut ? fmt(nOut.dep) : t('Tomorrow', 'غداً') + ' ' + fmt(sc.out[0].dep)}</b><small>${nOut ? t('in ', 'بعد ') + left(nOut.dep) : ''}</small></div>
        <div><small>${t('Next train · Liwa → Abu Dhabi', 'القطار القادم · ليوا ← أبوظبي')}</small><b>${nBack ? fmt(nBack.dep) : t('Tomorrow', 'غداً') + ' ' + fmt(sc.back[0].dep)}</b><small>${nBack ? t('in ', 'بعد ') + left(nBack.dep) : ''}</small></div>
        <div><small>${t('Timetable in use today', 'الجدول المعمول به اليوم')}</small><b>${sc.festival ? t('Liwa Festival · 4 trains each way', 'مهرجان ليوا · 4 رحلات بكل اتجاه') : t('Regular · 1 train each way', 'اعتيادي · رحلة بكل اتجاه')}</b><small>${sc.festival ? t('10 Dec 2026 – 3 Jan 2027', '10 ديسمبر 2026 – 3 يناير 2027') : t('Check the app for changes', 'تحقق من التطبيق لأي تغيير')}</small></div>
      </div>`;
  }

  function render() {
    const s = section();
    const sc = schedule(dateStr(uaeNow()));
    const fes = schedule(RAIL.festival.from);
    s.innerHTML = `
      <h2>${t('By train · Etihad Rail to Al Dhafra', 'بالقطار · قطار الاتحاد إلى الظفرة')}</h2>
      <p class="muted">${t('Liwa and Madinat Zayed stations opened on 30 November 2026. Abu Dhabi → Madinat Zayed takes about 55 minutes and → Liwa about 1 h 20 min — no driving, and you arrive at the oasis.',
        'افتُتحت محطتا ليوا ومدينة زايد في 30 نوفمبر 2026. الرحلة من أبوظبي إلى مدينة زايد حوالي 55 دقيقة، وإلى ليوا حوالي ساعة و20 دقيقة، بدون قيادة، وتصل إلى قلب الواحة.')}</p>
      ${nextTrains()}
      <div class="grid rl-grid">
        <div class="card">
          <h3>🚆 ${t('Abu Dhabi → Liwa', 'أبوظبي ← ليوا')}</h3>
          <table class="rl-t"><thead><tr><th>${t('Abu Dhabi', 'أبوظبي')}</th><th>${t('Madinat Zayed', 'مدينة زايد')}</th><th>${t('Liwa', 'ليوا')}</th></tr></thead>
          <tbody>${fes.out.map(x => `<tr><td><b>${fmt(x.dep)}</b></td><td>≈ ${fmt(x.mz)}</td><td>≈ ${fmt(x.liwa)}</td></tr>`).join('')}</tbody></table>
        </div>
        <div class="card">
          <h3>🚆 ${t('Liwa → Abu Dhabi', 'ليوا ← أبوظبي')}</h3>
          <table class="rl-t"><thead><tr><th>${t('Liwa', 'ليوا')}</th><th>${t('Madinat Zayed', 'مدينة زايد')}</th><th>${t('Abu Dhabi', 'أبوظبي')}</th></tr></thead>
          <tbody>${fes.back.map(x => `<tr><td><b>${fmt(x.dep)}</b>${x.late ? `<small> ${t('(after midnight)', '(بعد منتصف الليل)')}</small>` : ''}</td><td>≈ ${fmt(x.mz)}</td><td>≈ ${fmt(x.auh)}</td></tr>`).join('')}</tbody></table>
        </div>
      </div>
      <p class="muted rl-note">${t('Liwa Festival timetable, 10 Dec 2026 – 3 Jan 2027. Departure times are official; ≈ arrivals are estimated from published journey times. Outside the festival the regular service is 2:25 PM from Abu Dhabi and 7:20 PM from Liwa.',
        'جدول مهرجان ليوا من 10 ديسمبر 2026 إلى 3 يناير 2027. أوقات المغادرة رسمية، وأوقات الوصول (≈) تقديرية حسب مدة الرحلة المعلنة. خارج فترة المهرجان الرحلة الاعتيادية 2:25 م من أبوظبي و7:20 م من ليوا.')}</p>
      <div class="grid rl-grid">
        <div class="card">
          <h3>🎟️ ${t('One-way fares', 'أسعار التذكرة (اتجاه واحد)')}</h3>
          <table class="rl-t"><thead><tr><th></th><th>${t('Comfort', 'المريحة')}</th><th>${t('Premium', 'المميزة')}</th></tr></thead><tbody>
            <tr><td>${t('Abu Dhabi ↔ Liwa', 'أبوظبي ↔ ليوا')}</td><td>${RAIL.fares.auh_liwa[0]} AED</td><td>${RAIL.fares.auh_liwa[1]} AED</td></tr>
            <tr><td>${t('Abu Dhabi ↔ Madinat Zayed', 'أبوظبي ↔ مدينة زايد')}</td><td>${RAIL.fares.auh_mz[0]} AED</td><td>${RAIL.fares.auh_mz[1]} AED</td></tr>
            <tr><td>${t('Madinat Zayed ↔ Liwa', 'مدينة زايد ↔ ليوا')}</td><td>${RAIL.fares.mz_liwa[0]} AED</td><td>${RAIL.fares.mz_liwa[1]} AED</td></tr>
          </tbody></table>
          <small class="muted">${t('Published fares, Nov 2026; prices can change.', 'الأسعار المعلنة في نوفمبر 2026 وقد تتغير.')}</small>
        </div>
        <div class="card">
          <h3>🚕 ${t('From the station', 'من المحطة')}</h3>
          <ul class="rl-list">
            <li>${t('No festival shuttle from Liwa Station to Tal Moreeb: take a taxi (about AED 50 one way) or rent a car at the station.', 'لا يوجد باص للمهرجان من محطة ليوا إلى تل مرعب: خذ تاكسي (حوالي 50 درهماً للاتجاه الواحد) أو استأجر سيارة من المحطة.')}</li>
            <li>${t('Bus 652 from Liwa Station to Liwa bus station near Liwa Square; bus 664 from Madinat Zayed Station to the town centre.', 'باص 652 من محطة ليوا إلى محطة باصات ليوا قرب ساحة ليوا، وباص 664 من محطة مدينة زايد إلى وسط المدينة.')}</li>
            <li>${t('In Abu Dhabi, Etihad Rail shuttle buses connect the city to Mohamed bin Zayed City Station (book with your ticket).', 'في أبوظبي، باصات قطار الاتحاد تربط المدينة بمحطة مدينة محمد بن زايد (تُحجز مع التذكرة).')}</li>
          </ul>
        </div>
        <div class="card">
          <h3>🛤️ ${t('Coming next in Al Dhafra', 'قريباً في الظفرة')}</h3>
          <p>${RAIL.soon.map(x => x[+isAr()]).join(' · ')}</p>
          <small class="muted">${t('Announced to open around the end of December 2026 / early January 2027.', 'معلن افتتاحها في نهاية ديسمبر 2026 أو بداية يناير 2027.')}</small>
        </div>
      </div>
      <div class="actions rl-actions">
        <a class="rl-book" href="${RAIL.book}" target="_blank" rel="noopener">🎟️ ${t('Book on Etihad Rail ↗', 'احجز على قطار الاتحاد ↗')}</a>
        <button id="rlPlan">🗓️ ${t('Plan my day by train', 'خطط يومي بالقطار')}</button>
        <button class="pt-map" id="rlMap">📍 ${t('Stations on the map', 'المحطات على الخارطة')}</button>
      </div>
      <small class="muted">${t('Sources: Liwa International Festival visitor information and Etihad Rail announcements. Always confirm times and fares in the Etihad Rail app or website before travelling.', 'المصادر: معلومات زوار مهرجان ليوا الدولي وإعلانات قطار الاتحاد. تأكد دائماً من الأوقات والأسعار في تطبيق أو موقع قطار الاتحاد قبل السفر.')}</small>`;
    $('rlPlan').onclick = () => {
      const sel = $('plMode');
      if (sel) { sel.value = 'rail'; sel.dispatchEvent(new Event('change')); }
      const p = $('planner'); if (p) p.scrollIntoView({ behavior: 'smooth' });
    };
    $('rlMap').onclick = () => window.DHAFRA_MAP && window.DHAFRA_MAP.showStations && window.DHAFRA_MAP.showStations();
    navLink();
  }

  const css = document.createElement('style');
  css.textContent = `
    .rl-next{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:12px 0}
    .rl-next>div{background:linear-gradient(135deg,#142d27,#245c48);color:#f4e6c5;border-radius:14px;padding:12px 16px;display:grid;gap:2px}
    .rl-next b{font-size:24px;color:#fff}.rl-next small{color:#d9c99f}
    .rl-grid{margin-top:12px}
    .rl-t{width:100%;border-collapse:collapse;font-size:15px}
    .rl-t th,.rl-t td{padding:7px 6px;border-bottom:1px solid #eee6d2;text-align:start}
    .rl-t th{font-size:13px;color:#6b6b5d;font-weight:600}
    .rl-list{padding-inline-start:18px;margin:6px 0;display:grid;gap:6px}
    .rl-note{margin-top:6px}
    .rl-actions{margin:14px 0 6px}
    .rl-book{background:#d0662f;color:#fff;text-decoration:none;font-weight:700;padding:10px 16px;border-radius:999px;align-self:center}`;
  document.head.append(css);

  render();
  setInterval(() => { const n = document.querySelector('#rail .rl-next'); if (n) n.outerHTML = nextTrains(); }, 60000);
  $('lang').addEventListener('click', () => setTimeout(render, 0));
})();
