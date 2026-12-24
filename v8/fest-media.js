/* DHAFRA 365: a picture and a real video for every festival.
 * Videos stay on YouTube and belong to the channel named under each one; nothing is copied here. */
(() => {
  const isAr = () => document.documentElement.lang === 'ar';
  const t = (en, ar) => (isAr() ? ar : en), H = 'img/home/hero-';
  // v: YouTube id, by: channel, s: length, y: edition or year shown in the film, p: our own illustrative pictures
  const M = {
    'liwa-intl': { v: '6RDWPpp-kN4', by: ['Liwa International Festival and Visit Abu Dhabi', 'مهرجان ليوا الدولي و\u2066Visit Abu Dhabi\u2069'], s: 79, y: 2026, p: [H + 'festival.jpg', 'img/buggy.jpg', 'img/camp.jpg'] },
    dhafra: { v: 'fKNoEVhmB8I', by: ['Baynounah TV', 'قناة بينونة'], s: 274, y: 2026, p: ['img/fest/dhafra.jpg'] },
    rutab: { v: 'fvUR3_ZjKi8', by: ['Baynounah TV', 'قناة بينونة'], s: 65, y: 2025, p: [H + 'dates.jpg'] },
    auction: { v: 'BQpeQI5WqIM', by: ['Al Ittihad News Center', 'مركز الاتحاد للأخبار'], s: 168, y: 2023, p: ['img/dates.jpg'] },
    maritime: { v: 'iftN4DMXGsc', by: ['Baynounah TV', 'قناة بينونة'], s: 766, y: 2023, p: [H + 'coast.jpg'] },
    dalma: { v: 'WicRYW_w158', by: ['Abu Dhabi Sports Council', 'مجلس أبوظبي الرياضي'], s: 60, y: 2025, p: ['img/fest/dalma.jpg'] },
    sila: { v: 'wtGtm3jmD4M', by: ['Emarat TV', 'قناة الإمارات'], s: 99, y: 2026, p: ['img/fest/sila.jpg'] },
    yasat: { v: '3gdV4Tbvb8E', by: ['Al Dhafra TV', 'قناة الظفرة'], s: 164, y: 2023, p: ['img/fest/yasat.jpg'] }
  };
  const time = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  // Claude's review page cannot load outside pictures or players, so there the button opens YouTube.
  const open = !/claude/.test(location.hostname);
  window.DHAFRA_FEST_MEDIA = f => {
    const m = M[f.id]; if (!m) return '';
    const n = m.p.length, img = m.p.map((s, i) => `<img class="fm-img${n > 1 ? ' fm-n' : ''}" src="${s}" alt="" loading="lazy" style="--i:${i}">`).join('') ||
      (open ? `<img class="fm-img" src="https://i.ytimg.com/vi/${m.v}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">` : '');
    return `<a class="fm" href="https://www.youtube.com/watch?v=${m.v}" target="_blank" rel="noopener" data-fm="${f.id}" aria-label="${t('Watch the festival', 'شاهد المهرجان')}: ${f.n[+isAr()]}">
      <b class="fm-name" aria-hidden="true">${f.icon}</b>${img}<span class="fm-play"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M4 2l12 7-12 7z"/></svg>${t('Feel the atmosphere', 'عِش الأجواء')} <bdi>${time(m.s)}</bdi></span></a>
      <small class="fm-by">${t('Video', 'الفيديو')}: <bdi>${m.by[+isAr()]}</bdi>${t(', ', '، ')}${m.y}${n ? t('. Illustrative picture.', '. الصورة تعبيرية.') : ''}</small>`;
  };
  let dlg;
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-fm]'); if (!a || !open || e.ctrlKey || e.metaKey) return; e.preventDefault();
    const m = M[a.dataset.fm];
    if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'fm-dlg'; document.body.append(dlg); dlg.addEventListener('close', () => { dlg.innerHTML = ''; }); dlg.addEventListener('click', x => { if (x.target === dlg || x.target.closest('[data-x]')) dlg.close(); }); }
    dlg.innerHTML = `<div><span><bdi>${m.by[+isAr()]}</bdi>${t(', ', '، ')}${m.y}</span><a href="${a.href}" target="_blank" rel="noopener">YouTube</a><button type="button" data-x aria-label="${t('Close', 'إغلاق')}">✕</button></div><iframe src="https://www.youtube-nocookie.com/embed/${m.v}?autoplay=1&rel=0&playsinline=1&hl=${isAr() ? 'ar' : 'en'}" title="${t('Festival video', 'فيديو المهرجان')}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    dlg.showModal();
  });
  const css = document.createElement('style');
  css.textContent = `
    #festivals .fs-grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:20px}
    #festivals .fs-card{overflow:hidden;padding-top:0}
    .fm{position:relative;display:block;margin:0 -18px;aspect-ratio:16/10;overflow:hidden;background:linear-gradient(160deg,#285443,#0f2a24);text-decoration:none}
    .fm-name{position:absolute;inset:0;display:grid;place-items:center;font-size:76px;padding-bottom:30px}
    .fm-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:fmz 14s ease-in-out infinite alternate}
    .fm-n{animation:fmz 14s ease-in-out infinite alternate,fmf 12s linear infinite;animation-delay:0s,calc(var(--i)*4s - .6s);opacity:0}.fm-n:nth-of-type(1){z-index:0}
    @keyframes fmz{from{transform:scale(1.02) translateX(-1%)}to{transform:scale(1.16) translateX(2%)}}
    @keyframes fmf{0%{opacity:0}6%{opacity:1}34%{opacity:1}41%{opacity:0}100%{opacity:0}}
    .fm::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 50%,rgba(9,24,20,.72))}
    .fm-play{position:absolute;z-index:2;bottom:14px;inset-inline-start:16px;display:inline-flex;align-items:center;gap:8px;background:#fffbf3;color:#173D35;border-radius:999px;padding:10px 16px;font-weight:700;font-size:15px}.fm-play bdi{font-weight:400;color:#55533f}
    .fm:hover .fm-play{background:#D4A65A}.fm:focus-visible{outline:3px solid #D4A65A;outline-offset:-3px}
    .fm-by{display:block;color:#6c6a58;font-size:12.5px;margin:10px 0 2px}
    .fm-dlg{border:0;padding:0;background:#0f2a24;color:#F5EFE3;border-radius:18px;overflow:hidden;width:min(94vw,1100px,calc((100dvh - 110px)*16/9));max-width:none}
    .fm-dlg::backdrop{background:rgba(5,14,12,.88)}.fm-dlg div{display:flex;align-items:center;gap:14px;padding:8px 8px 8px 16px}.fm-dlg span{flex:1}.fm-dlg a{color:#E0B973}.fm-dlg button{min-width:44px;min-height:44px;border:0;border-radius:12px;background:#245C48;color:#fff}
    .fm-dlg iframe{display:block;width:100%;aspect-ratio:16/9;border:0;background:#000}
    @media(prefers-reduced-motion:reduce){.fm-img{animation:none}.fm-n{opacity:0}.fm-n:nth-of-type(1),.fm-n[style*="--i:0"]{opacity:1}}`;
  document.head.append(css);
})();
