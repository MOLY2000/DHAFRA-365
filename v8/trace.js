/* DHAFRA 365: Leave your mark. The visitor writes a line on the sand, the wind starts to wipe it,
 * and a real act for the people of Al Dhafra keeps it. Everything stays in this browser. */
(() => {
  const isAr = () => document.documentElement.lang === 'ar';
  const t = (en, ar) => (isAr() ? ar : en), L = a => a[+isAr()];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const DEEDS = [
    { id: 'economic', n: ['I’ll buy from a local farm', 'أشتري من مزرعة محلية'], d: ['A box of dates carries this place to your table, and the income stays with its people.', 'علبة تمر تحمل المكان إلى بيتك، ويبقى دخلها لأهله.'], go: ['See the farm’s products', 'شاهد منتجات المزرعة'], href: '#partners' },
    { id: 'green', n: ['I’ll plant a palm', 'أغرس نخلة'], d: ['Someone you will never meet will sit in its shade.', 'سيجلس في ظلها شخص لن تلتقيه أبداً.'], go: ['Ask DHAFRAN where', 'اسأل ظفران أين'], ask: ['Where can I join a palm planting activity in Al Dhafra?', 'وين أقدر أشارك في زراعة نخلة في الظفرة؟'] },
    { id: 'media', n: ['I’ll tell its story', 'أحكي قصتها'], d: ['One honest story can bring the next visitor here.', 'قصة صادقة واحدة قد تأتي بالزائر القادم.'], go: ['Choose where to film', 'اختر موقع التصوير'], href: '#ambassador' },
    { id: 'human', n: ['I’ll help someone here', 'أساعد أحداً من أهلها'], d: ['A photo for a small shop, a sign translated, an hour of your skill.', 'صورة لمحل صغير، أو ترجمة لافتة، أو ساعة من خبرتك.'], go: ['Meet the partners', 'تعرّف على الشركاء'], href: '#partners' }
  ];
  const IDEAS = [['Thank you, Liwa', 'شكراً يا ليوا'], ['I will come back', 'راجع لكِ يا ظفرة'], ['For my mother', 'هذا الأثر لأمي']];
  const el = document.createElement('div'); el.id = 'trace';
  el.innerHTML = '<canvas role="img"></canvas><div class="tr-ui" aria-live="polite"></div>';
  const cv = el.querySelector('canvas'), g = cv.getContext('2d'), ui = el.querySelector('.tr-ui');
  const bg = new Image(); let W = 1600, H = 900, step = 0, line = '', deed = null, raf = 0;
  const v = { walk: 0, ink: 0, wind: 0, keep: 0, palm: 0 };   // everything the picture depends on
  const clamp = x => Math.max(0, Math.min(1, x)), ease = x => 1 - Math.pow(1 - x, 3);

  function size() {
    const tall = el.clientWidth && el.clientWidth < 700; W = tall ? 900 : 1600; H = tall ? 1000 : 860;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  }
  const tall = () => W < 1000;
  // Pressed into the sand: lit lower lip, dark upper wall, shaded floor.
  function carve(draw, a, gold) {
    g.save(); g.globalAlpha = a;
    g.translate(0, 3); g.fillStyle = gold ? 'rgba(255,226,160,.95)' : 'rgba(255,205,140,.6)'; draw(); g.translate(0, -5); g.fillStyle = 'rgba(38,16,6,.85)'; draw(); g.translate(0, 2);
    g.fillStyle = gold ? '#F0C878' : 'rgba(92,48,22,.95)'; draw(); g.restore();
  }
  function foot(x, y, r, s, left, a) {
    carve(() => {
      g.save(); g.translate(x, y); g.rotate(r); g.scale((left ? -1 : 1) * s, s);
      g.beginPath(); g.ellipse(0, 16, 8.5, 11, 0, 0, 7); g.ellipse(1.5, 0, 6.5, 14, .08, 0, 7); g.ellipse(0, -14, 11.5, 11, -.12, 0, 7); g.fill();
      [[-9, -29, 4.6], [-2, -32, 3.8], [4, -30.5, 3.4], [9, -27, 3], [13, -22, 2.6]].forEach(([a1, b1, q]) => { g.beginPath(); g.arc(a1, b1, q, 0, 7); g.fill(); });
      g.restore();
    }, a);
  }
  function palm(x, y, s, k) {
    if (k <= 0) return; const h = 250 * s * ease(clamp(k * 1.5)), f = ease(clamp(k * 1.6 - .5)), lean = 26 * s;
    g.save(); g.lineCap = 'round';
    g.fillStyle = 'rgba(25,10,4,.35)'; g.beginPath(); g.ellipse(x - 60 * s * k, y + 5, 120 * s * k, 12 * s, 0, 0, 7); g.fill();
    const N = 26; for (let i = 0; i < N; i++) { const p = i / N, px = x + lean * p * p, py = y - h * p, w = (15 - 5 * p) * s; g.fillStyle = i % 2 ? '#4a2d18' : '#6a4224'; g.beginPath(); g.moveTo(px - w, py); g.lineTo(px + w, py); g.lineTo(px + w * .8, py - h / N - 1); g.lineTo(px - w * .8, py - h / N - 1); g.fill(); g.fillStyle = 'rgba(255,190,110,.35)'; g.fillRect(px + w * .45, py - h / N, w * .35, h / N); }
    const tx = x + lean, ty = y - h;
    if (f > 0) for (let i = 0; i < 26; i++) {
      const back = i < 12, u = back ? i / 11 : (i - 12) / 13, a = -Math.PI * u * (back ? 1 : 1.3) + (back ? 0 : .47), len = (165 + 26 * Math.sin(i * 2.3)) * s * f, c = Math.cos(a), si = Math.sin(a);
      const mx = tx + c * len * .5, my = ty + si * len * .72 - 26 * s * f, ex = tx + c * len, ey = ty + si * len * .5 + 62 * s * f * (.5 + .5 * Math.abs(c));
      const tone = back ? '#2c3d1e' : ['#4f6a2c', '#6b7f36', '#3f5826'][i % 3]; g.strokeStyle = tone;
      g.lineWidth = 2.6 * s; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); g.lineWidth = 1.15 * s;
      for (let j = 3; j <= 40; j++) {
        const p = j / 40, q = 1 - p, bx = q * q * tx + 2 * q * p * mx + p * p * ex, by = q * q * ty + 2 * q * p * my + p * p * ey, an = Math.atan2(2 * q * (my - ty) + 2 * p * (ey - my), 2 * q * (mx - tx) + 2 * p * (ex - mx)), l = 34 * s * f * Math.pow(Math.sin(Math.PI * (p * .78 + .16)), .7);
        [-.5, .5].forEach(o => { const lx = bx + Math.cos(an + o) * l, ly = by + Math.sin(an + o) * l; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo((bx + lx) / 2, (by + ly) / 2 - 2 * s, lx, ly + l * .22); g.stroke(); });
      }
    }
    if (k > .85) [[-9, 12], [5, 16], [15, 9], [-1, 24]].forEach(([a, b]) => { g.fillStyle = '#c06a1f'; g.beginPath(); g.ellipse(tx + a * s, ty + b * s, 6 * s, 9 * s, 0, 0, 7); g.fill(); });
    g.restore();
  }
  const grains = Array.from({ length: 260 }, (_, i) => [(i * 0.6180339) % 1, (i * 0.7548776) % 1, .5 + (i % 7) / 7]);
  function draw(now = 0) {
    size(); g.clearRect(0, 0, W, H);
    if (bg.naturalWidth) { const s = Math.max(W / bg.naturalWidth, H / bg.naturalHeight), w = bg.naturalWidth * s, h = bg.naturalHeight * s; g.drawImage(bg, (W - w) * .5, H - h, w, h); }
    const ty = H * (tall() ? .66 : .7), n = 9;
    for (let i = 0; i < n; i++) {   // steps come up from the front edge and stop beside the words
      const a = clamp(v.walk * n - i); if (!a) continue; const p = i / (n - 1), x0 = tall() ? W * .1 : W * .06, x1 = tall() ? W * .3 : W * .24;
      foot(x0 + (x1 - x0) * p + (i % 2 ? 17 : -17) * (1 - p * .4), H - 30 - (H * .29) * p, .42, (tall() ? 1.05 : 1.15) * (1 - p * .42), i % 2, a * .9);
    }
    if (line && v.ink) {
      const max = tall() ? W * .86 : W * .46, cx = tall() ? W * .5 : W * .5; let fs = tall() ? 92 : 104; g.direction = /[\u0600-\u06ff]/.test(line) ? 'rtl' : 'ltr';
      g.textAlign = 'center'; g.textBaseline = 'middle'; const font = () => { g.font = `600 ${fs}px "Aref Ruqaa","IBM Plex Sans Arabic",Inter,sans-serif`; }; font();
      while (g.measureText(line).width > max && fs > 30) { fs -= 3; font(); }
      const w = g.measureText(line).width + 40, a = 1 - v.wind * .86 * (1 - v.keep), cyy = tall() ? H * .82 : ty + 34;
      g.save(); g.beginPath(); g.direction === 'rtl' ? g.rect(cx + w / 2 - w * v.ink, 0, w * v.ink, H) : g.rect(cx - w / 2, 0, w * v.ink, H); g.clip();
      carve(() => g.fillText(line, cx, cyy), a * (1 - v.keep)); if (v.keep) carve(() => g.fillText(line, cx, cyy), v.keep, true); g.restore();
    }
    palm(tall() ? W * .76 : W * .85, tall() ? H * .7 : ty + 20, tall() ? .95 : 1.25, v.palm);
    const blow = v.wind * (1 - v.keep);
    if (blow > .02) { g.strokeStyle = `rgba(255,214,160,${.5 * blow})`; grains.forEach(([a, b, c]) => { const x = ((a + now / 1000 * .32 * c) % 1.1) * W - 40, y = H * (.52 + b * .46); g.lineWidth = 1.4 * c; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 34 * c, y - 3); g.stroke(); }); }
    if (step === 3) { g.fillStyle = 'rgba(245,239,227,.9)'; g.font = `600 ${tall() ? 26 : 24}px "IBM Plex Sans Arabic",Inter,sans-serif`; g.direction = isAr() ? 'rtl' : 'ltr'; g.textAlign = isAr() ? 'right' : 'left'; g.textBaseline = 'alphabetic'; g.fillText(t('Al Dhafra 365', 'الظفرة 365'), isAr() ? W - 34 : 34, 52); }
  }
  // Runs a list of [key, target, ms] one after another.
  function play(list, done) {
    cancelAnimationFrame(raf); if (calm) { list.forEach(([k, to]) => { v[k] = to; }); draw(); return done && done(); }
    let i = 0, t0 = 0, from = 0;
    const tick = now => {
      if (!t0) { t0 = now; from = v[list[i][0]]; }
      const [k, to, ms] = list[i], p = clamp((now - t0) / ms); v[k] = from + (to - from) * p; draw(now);
      if (p === 1) { i++; t0 = 0; if (i >= list.length) { done && done(); if (step === 2) raf = requestAnimationFrame(idle); return; } }
      raf = requestAnimationFrame(tick);
    }; raf = requestAnimationFrame(tick);
  }
  const idle = now => { if (step !== 2) return; if (el.isConnected && el.offsetParent && inView) draw(now); raf = requestAnimationFrame(idle); };
  let inView = true; new IntersectionObserver(e => { inView = e[0].isIntersecting; }).observe(el);

  function paint(focus) {
    cv.setAttribute('aria-label', line ? t(`Written on the sand: ${line}`, `مكتوب على الرمل: ${line}`) : t('Dunes above Liwa at sunset', 'كثبان ليوا وقت الغروب'));
    if (step === 0) ui.innerHTML = `<h2>${t('What would you leave behind?', 'ماذا تترك خلفك؟')}</h2><p>${t('Write a few words on the sand of Al Dhafra.', 'اكتب كلمات قليلة على رمال الظفرة.')}</p>
      <form><input maxlength="32" required autocomplete="off" aria-label="${t('Your words', 'كلماتك')}" placeholder="${t('A name, a promise, a thank you', 'اسم، أو وعد، أو شكر')}"><button>${t('Write it on the sand', 'اكتبها على الرمل')}</button></form>
      <div class="tr-ideas">${IDEAS.map(i => `<button type="button" data-tr="${L(i)}">${L(i)}</button>`).join('')}</div>`;
    if (step === 1) ui.innerHTML = '';
    if (step === 2) ui.innerHTML = `<h2>${t('The wind takes what we write', 'الريح تمحو ما نكتبه')}</h2><p>${t('What you do for its people stays. Choose one.', 'وما تفعله لأهلها يبقى. اختر واحداً.')}</p><div class="tr-deeds">${DEEDS.map(d => `<button type="button" data-deed="${d.id}">${L(d.n)}</button>`).join('')}</div>`;
    if (step === 3) ui.innerHTML = `<h2>${t('Now it stays', 'الآن سيبقى')}</h2><p>${L(deed.d)}</p><div class="tr-act">${deed.href ? `<a href="${deed.href}">${L(deed.go)}</a>` : `<a href="#" data-ask="${L(deed.ask)}">${L(deed.go)}</a>`}<button type="button" data-trdo="save">${t('Save the picture', 'احفظ الصورة')}</button><button type="button" data-trdo="again">${t('Write again', 'اكتب من جديد')}</button></div>
      <small>${t('Saved on this device only. Nothing was published or booked.', 'محفوظ في جهازك فقط. لم يُنشر شيء ولم يُحجز شيء.')}</small>`;
    el.dataset.step = step;
    if (focus) { const f = ui.querySelector('button,a'); if (f) f.focus({ preventScroll: true }); }
  }
  function write(s) {
    line = s.trim(); if (!line) return; Object.assign(v, { walk: 0, ink: 0, wind: 0, keep: 0, palm: 0 }); step = 1; paint();
    const go = () => play([['walk', 1, 1900], ['ink', 1, 1700], ['ink', 1, 900], ['wind', .55, 1500]], () => { step = 2; paint(true); play([['wind', 1, 2600]]); });
    document.fonts && document.fonts.load ? Promise.race([document.fonts.load('600 90px "Aref Ruqaa"', line), new Promise(r => setTimeout(r, 1200))]).then(go, go) : go();
  }
  function keep(id) {
    deed = DEEDS.find(d => d.id === id); step = 3; paint(true);
    try { state.marks.push({ type: id, text: line }); save(); stats(); } catch (e) {}
    play([['keep', 1, 1100], ['palm', 1, 2400]]);
  }
  function picture() {
    draw(); cv.toBlob(b => {
      if (!b) return; const f = new File([b], 'dhafra365-mark.png', { type: 'image/png' });
      if (matchMedia('(hover:none)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).catch(() => {}); return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });
  }
  ui.addEventListener('submit', e => { e.preventDefault(); write(ui.querySelector('input').value); });
  ui.addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return;
    if (b.dataset.tr) write(b.dataset.tr); else if (b.dataset.deed) keep(b.dataset.deed);
    else if (b.dataset.trdo === 'save') picture();
    else if (b.dataset.trdo === 'again') { step = 0; line = ''; Object.assign(v, { walk: 0, ink: 0, wind: 0, keep: 0, palm: 0 }); paint(); draw(); ui.querySelector('input').focus({ preventScroll: true }); }
    if (b.dataset.ask) e.preventDefault();
  });
  bg.onload = () => draw(); bg.src = 'img/home/trace.jpg';
  addEventListener('resize', () => { if (el.isConnected && step !== 1) draw(); });
  document.getElementById('lang').addEventListener('click', () => setTimeout(() => { paint(); draw(); }, 60));
  paint();
  window.DHAFRA_TRACE = { el, draw };
})();
