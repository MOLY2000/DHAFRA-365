/* DHAFRA 365 — 365 Stories
 * Short vertical films in the voices of visitors. Scenes are AI-generated and labelled as such,
 * on the card, in the player and inside the films. No invented names, likes or comments.
 */
(() => {
  const isAr = () => document.documentElement.lang === 'ar';
  const t = (en, ar) => (isAr() ? ar : en);
  const $ = id => document.getElementById(id);
  const DIR = 'img/stories/';

  // To publish a story that is still in production: add its file name to `video` and its length to `sec`.
  const STORIES = [
    { id: 'british', video: 'british.mp4', sec: 13, n: ['I Arrived a Stranger', 'وصلتُ غريباً'],
      by: ['A traveller from the UK · Liwa palm farm', 'مسافر من بريطانيا · مزرعة نخيل في ليوا'],
      q: ['Funny how a place you’ve never been can feel like home.', 'غريب كيف يشعرك مكان لم تزره من قبل أنك في بيتك.'] },
    { id: 'iraqi', video: 'iraqi.mp4', sec: 15, n: ['The Thing I Forgot', 'الشي اللي نسيته'],
      by: ['A traveller from Iraq · the road out of Al Dhafra', 'مسافر من العراق · طريق العودة من الظفرة'],
      q: ['I left a piece of me there.', 'آني ناسي قطعة مني هناك.'] },
    { id: 'egyptian', video: '', sec: 0, n: ['The Footprint of a Stranger', 'أثر غريب'],
      by: ['A traveller from Egypt · near Moreeb Dune', 'مسافر من مصر · قرب تل مرعب'],
      q: ['Maybe we leave a bit of our story everywhere we go.', 'يمكن إحنا بنسيب حتة من حكايتنا في كل مكان بنروحه.'] }
  ];
  const time = s => `0:${String(s).padStart(2, '0')}`;
  const L = a => a[isAr() ? 1 : 0];

  function section() {
    let s = $('stories');
    if (!s) {
      s = document.createElement('section');
      s.id = 'stories';
      const mark = $('mark') || $('ambassador');
      if (mark) mark.parentNode.insertBefore(s, mark);
      else (document.querySelector('main') || document.body).append(s);
    }
    return s;
  }

  function render() {
    section().innerHTML = `
      <div class="st-head"><h2>${t('365 Stories', 'قصص 365')}</h2>
        <p>${t('Al Dhafra in the words and accents of its visitors. Fifteen seconds or less.', 'الظفرة بكلام زوارها ولهجاتهم. خمس عشرة ثانية أو أقل.')}</p></div>
      <div class="st-row">${STORIES.map(s => `
        <article class="st-card">
          <button type="button" class="st-cover" ${s.video ? `data-story="${s.id}"` : 'disabled'} aria-label="${s.video ? t('Play', 'تشغيل') : t('Coming soon', 'قريباً')}: ${L(s.n)}">
            <img src="${DIR}${s.id}.jpg" alt="" width="864" height="900" loading="lazy">
            <span class="st-badge">${s.video ? time(s.sec) : t('Coming soon', 'قريباً')}</span></button>
          <div class="st-text"><h3>${L(s.n)}</h3><small>${L(s.by)}</small><q>${L(s.q)}</q>
            <em>${t('Dramatised scene, made with AI', 'مشهد تمثيلي بالذكاء الاصطناعي')}</em></div>
        </article>`).join('')}</div>
      <p class="st-cta">${t('Have your own moment here? Film it and share it with', 'عندك لحظة هنا؟ صوّرها وشاركها مع')} <b dir="ltr">${t('#DHAFRA365', '\u2067#الظفرة365\u2069')}</b></p>`;
  }

  let dlg;
  function play(id) {
    const s = STORIES.find(x => x.id === id);
    if (!s || !s.video) return;
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'st-dlg';
      document.body.append(dlg);
      dlg.addEventListener('close', () => { dlg.innerHTML = ''; });
      dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-st-close]')) dlg.close(); });
    }
    const list = STORIES.filter(x => x.video), next = list[(list.indexOf(s) + 1) % list.length];
    dlg.dir = isAr() ? 'rtl' : 'ltr';
    dlg.innerHTML = `<div class="st-bar"><b>${L(s.n)}</b><button type="button" data-st-close aria-label="${t('Close', 'إغلاق')}">✕</button></div>
      <video src="${DIR}${s.video}" poster="${DIR}${s.id}.jpg" controls autoplay playsinline></video>
      <div class="st-foot"><span>${t('Dramatised scene, made with AI', 'مشهد تمثيلي بالذكاء الاصطناعي')}</span>
      ${next !== s ? `<button type="button" data-story="${next.id}">${t('Next story', 'القصة التالية')}</button>` : ''}</div>`;
    if (!dlg.open) dlg.showModal();
    const v = dlg.querySelector('video'), p = v.play();
    if (p) p.catch(() => {});
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-story]');
    if (b) play(b.dataset.story);
  });

  const css = document.createElement('style');
  css.textContent = `
    #stories{background:#0F2A24;color:#F5EFE3;border-radius:22px;padding:28px 24px}
    #stories h2{margin:0;color:#F5EFE3}#stories .st-head p{margin:6px 0 20px;color:#D8CFBD}
    .st-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
    .st-card{display:flex;flex-direction:column;background:#173D35;border-radius:20px;overflow:hidden}
    .st-cover{position:relative;display:block;width:100%;padding:0;margin:0;border:0;border-radius:0;background:#0F2A24;aspect-ratio:864/900;overflow:hidden;cursor:pointer}
    .st-cover:hover{background:#0F2A24}
    .st-cover img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
    .st-cover:not(:disabled):hover img{transform:scale(1.04)}
    .st-cover:focus-visible{outline:3px solid #D4A65A;outline-offset:-3px}
    .st-cover:disabled{cursor:default;opacity:1}.st-cover:disabled img{filter:brightness(.62) saturate(.8)}
    .st-badge{position:absolute;top:12px;right:12px;background:rgba(9,24,20,.82);color:#fff;font-size:14px;font-weight:600;padding:5px 12px;border-radius:99px}
    .st-cover[data-story=iraqi] .st-badge{top:auto;bottom:12px}
    .st-cover:disabled .st-badge{background:#D4A65A;color:#0F2A24}
    .st-text{display:flex;flex-direction:column;gap:6px;padding:16px 18px 18px;flex:1}
    .st-text h3{margin:0;color:#F5EFE3;font-size:19px}.st-text small{color:#E0B973;font-size:13px}
    .st-text q{line-height:1.6;quotes:none}.st-text em{font-style:normal;font-size:12px;color:#B9C6BE;margin-top:auto;padding-top:6px}
    #stories .st-cta{margin:20px 0 0;color:#D8CFBD}#stories .st-cta b{color:#E0B973}
    .st-dlg{border:0;padding:0;background:#0F2A24;color:#F5EFE3;border-radius:20px;width:min(94vw,calc((100dvh - 150px)*9/16));max-width:none;max-height:none;overflow:hidden}
    .st-dlg::backdrop{background:rgba(5,14,12,.86)}
    .st-dlg video{display:block;width:100%;aspect-ratio:9/16;background:#000}
    .st-bar,.st-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 14px}
    .st-foot{font-size:12px;color:#B9C6BE}
    .st-dlg button{min-height:40px;min-width:40px;background:#245C48;color:#fff;border:0;border-radius:10px;padding:8px 12px;cursor:pointer}
    @media(max-width:860px){#stories{padding:22px 0 22px 18px}[dir=rtl] #stories{padding:22px 18px 22px 0}
      .st-row{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;padding-inline-end:18px;scrollbar-width:none}.st-card{flex:0 0 78%;scroll-snap-align:start}
      #stories .st-head,#stories .st-cta{padding-inline-end:18px}}
    @media(prefers-reduced-motion:reduce){.st-cover img{transition:none}}`;
  document.head.append(css);

  render();
  const lang = $('lang');
  if (lang) lang.addEventListener('click', () => setTimeout(render, 0));
})();
