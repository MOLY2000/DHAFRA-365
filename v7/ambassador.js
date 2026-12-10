/* DHAFRA 365 — Al Dhafra Ambassador (demo)
 * Visitors film a short video at a featured spot, share it on social media,
 * and unlock a reward for next season (discount or invitation).
 * Rewards are illustrative and would be funded by partners as marketing.
 */
(() => {
  const isAr = () => document.documentElement.lang === 'ar';
  const t = (en, ar) => (isAr() ? ar : en);
  const $ = id => document.getElementById(id);
  const KEY = 'dhafra365_ambassador';
  let posts = [];
  try { posts = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { posts = []; }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(posts)); } catch (e) {} };

  const SPOTS = [
    { id: 'moreeb', icon: '🌅', n: ['Moreeb Dune at sunset', 'تل مرعب وقت الغروب'], ll: [22.9805, 53.7866],
      tip: ['Film the light on the dune crest; stay on marked areas.', 'صوّر الضوء على قمة الكثيب، والتزم بالمناطق المحددة.'],
      reward: ['10% off a partner desert camp', 'خصم 10% على مخيم شريك'] },
    { id: 'fort', icon: '🏰', n: ['Mezaira\'a Fort & palm farms', 'حصن مزيرعة ومزارع النخيل'], ll: [23.1389, 53.7805],
      tip: ['Heritage walls and palms; ask before filming inside farms.', 'جدران تراثية ونخيل؛ استأذن قبل التصوير داخل المزارع.'],
      reward: ['A free dates gift box on your next visit', 'صندوق تمور هدية في زيارتك القادمة'] },
    { id: 'mirfa', icon: '🌊', n: ['Al Mirfa coastline', 'ساحل المرفأ'], ll: [24.0962, 53.4871],
      tip: ['Calm sea and fishing boats at golden hour.', 'بحر هادئ وقوارب صيد وقت الغروب.'],
      reward: ['10% off a partner experience', 'خصم 10% على تجربة لدى شريك'] },
    { id: 'dalma', icon: '⛵', n: ['Dalma Island heritage', 'تراث جزيرة دلما'], ll: [24.4805, 52.3146],
      tip: ['Pearling history and old houses; check ferry times.', 'تاريخ الغوص واللؤلؤ والبيوت القديمة؛ تحقق من مواعيد العبّارة.'],
      reward: ['Invitation to the Ambassador Evening', 'دعوة لأمسية سفراء الظفرة'] }
  ];
  const PLATFORMS = ['Instagram', 'TikTok', 'Snapchat', 'YouTube', 'X'];

  function section() {
    let s = $('ambassador');
    if (!s) {
      s = document.createElement('section');
      s.id = 'ambassador';
      const after = $('mark');
      after.parentNode.insertBefore(s, after.nextSibling);
    }
    return s;
  }

  function navLink() {
    const nav = $('nav');
    if (!nav) return;
    let a = $('navAmb');
    if (!a) {
      a = document.createElement('a');
      a.id = 'navAmb';
      a.href = '#ambassador';
      const pass = [...nav.querySelectorAll('a')].find(l => l.getAttribute('href') === '#passport');
      pass ? nav.insertBefore(a, pass) : nav.append(a);
    }
    a.textContent = t('Ambassador', 'سفير الظفرة');
  }

  const code = () => 'DH365-AMB-' + Math.random().toString(36).slice(2, 6).toUpperCase();

  function render() {
    const s = section();
    const sel = $('ambSpot') ? $('ambSpot').value : 'moreeb';
    s.innerHTML = `
      <h2>${t('Al Dhafra Ambassador · film it, share it, come back', 'سفير الظفرة · صوّر، شارك، وارجع لنا')}</h2>
      <div class="amb-hero card">
        <figure class="amb-fig"><img src="img/ambassador.jpg?v=1" alt="" loading="lazy" onerror="this.parentNode.remove()"><figcaption>${t('AI-generated illustrative image', 'صورة توضيحية مولّدة بالذكاء الاصطناعي')}</figcaption></figure>
        <div>
          <p class="amb-lead">${t('Inspire others to visit. Film a short video at a featured spot, share it on social media with <b>#DHAFRA365</b>, and unlock a reward for next season.',
            'ألهم غيرك ليزور الظفرة. صوّر فيديو قصيراً في أحد المواقع المميزة، وانشره على وسائل التواصل مع <b>#DHAFRA365</b>، واحصل على مكافأة في الموسم القادم.')}</p>
          <div class="amb-steps">
            <div><span>1</span>📍 ${t('Choose a featured spot', 'اختر موقعاً مميزاً')}</div>
            <div><span>2</span>🎥 ${t('Film 15–60 s and post it with #DHAFRA365', 'صوّر 15–60 ثانية وانشره مع #DHAFRA365')}</div>
            <div><span>3</span>🎁 ${t('Share the link → reward next season', 'أرسل الرابط ← مكافأة في الموسم القادم')}</div>
          </div>
        </div>
      </div>
      <div class="pt-grid amb-spots">${SPOTS.map(sp => `
        <article class="card amb-spot${sp.id === sel ? ' amb-on' : ''}">
          <div class="pt-top"><span class="pt-ico">${sp.icon}</span><span class="tag">${t('Featured filming spot', 'موقع تصوير مميز')}</span></div>
          <h3>${sp.n[+isAr()]}</h3>
          <p>${sp.tip[+isAr()]}</p>
          <p class="amb-reward">🎁 ${sp.reward[+isAr()]}</p>
          <div class="actions"><button data-amb-pick="${sp.id}">${t('Film here', 'صوّر هنا')}</button><button class="pt-map" data-amb-map="${sp.id}">📍 ${t('Map', 'الخارطة')}</button></div>
        </article>`).join('')}</div>
      <div class="grid amb-tiers">
        <div class="card"><span class="tag">${t('Explorer', 'مستكشف')}</span><h3>${t('1 approved video', 'فيديو واحد معتمد')}</h3><p>${t('A 10% discount code for a partner experience next season.', 'كود خصم 10% على تجربة لدى شريك في الموسم القادم.')}</p></div>
        <div class="card pt-feat"><span class="tag">${t('Storyteller', 'راوي الظفرة')}</span><h3>${t('3 videos or 5,000+ views', '3 فيديوهات أو أكثر من 5,000 مشاهدة')}</h3><p>${t('15% off + an invitation to the Ambassador Evening at a partner desert camp.', 'خصم 15% + دعوة لأمسية سفراء الظفرة في مخيم صحراوي لدى شريك.')}</p></div>
      </div>
      <div class="card amb-form" id="ambForm">
        <h3>${t('Share your video', 'شارك الفيديو')}</h3>
        <div class="fields">
          <label>${t('Spot', 'الموقع')}<select id="ambSpot">${SPOTS.map(sp => `<option value="${sp.id}"${sp.id === sel ? ' selected' : ''}>${sp.n[+isAr()]}</option>`).join('')}</select></label>
          <label>${t('Platform', 'المنصة')}<select id="ambPlat">${PLATFORMS.map(p => `<option>${p}</option>`).join('')}</select></label>
          <label>${t('Link to your post', 'رابط المنشور')}<input id="ambLink" type="url" dir="ltr" placeholder="https://"></label>
        </div>
        <label class="amb-check"><input type="checkbox" id="ambOk"> ${t('I filmed respectfully: no people without their consent, no private farms without permission, and I followed safety rules.', 'صوّرت باحترام: لا أشخاص دون موافقتهم، ولا مزارع خاصة دون إذن، والتزمت بقواعد السلامة.')}</label>
        <button id="ambSend">${t('Submit my video', 'أرسل الفيديو')}</button>
        <div id="ambOut" aria-live="polite"></div>
        <small class="muted">${t('Demo: links are not checked automatically yet. In the pilot, the partner verifies the post before the reward is issued. Rewards are funded by partners as part of their marketing.',
          'تجريبي: لا يتم التحقق من الروابط تلقائياً بعد. في المرحلة التجريبية يتحقق الشريك من المنشور قبل إصدار المكافأة، والمكافآت يموّلها الشركاء كجزء من تسويقهم.')}</small>
      </div>
      <p class="amb-why">${t('Why it works: the visitor is rewarded and has a reason to return · partners get authentic marketing · Al Dhafra reaches new audiences at no ad cost.',
        'لماذا تنجح الفكرة: الزائر يُكافأ ويجد سبباً للعودة · الشركاء يحصلون على تسويق حقيقي · والظفرة تصل لجمهور جديد دون تكلفة إعلانات.')}</p>`;

    s.querySelectorAll('[data-amb-pick]').forEach(b => b.onclick = () => {
      $('ambSpot').value = b.dataset.ambPick;
      s.querySelectorAll('.amb-spot').forEach(c => c.classList.toggle('amb-on', c.querySelector('[data-amb-pick]').dataset.ambPick === b.dataset.ambPick));
      $('ambForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    s.querySelectorAll('[data-amb-map]').forEach(b => b.onclick = () => {
      const sp = SPOTS.find(x => x.id === b.dataset.ambMap);
      window.DHAFRA_MAP && window.DHAFRA_MAP.showAt(sp.ll, `<b>${sp.icon} ${sp.n[+isAr()]}</b><br><small>${t('Featured filming spot', 'موقع تصوير مميز')}</small><p>🎁 ${sp.reward[+isAr()]}</p>`);
    });
    $('ambSpot').onchange = () => s.querySelectorAll('.amb-spot').forEach(c => c.classList.toggle('amb-on', c.querySelector('[data-amb-pick]').dataset.ambPick === $('ambSpot').value));
    $('ambSend').onclick = submit;
    showPosts();
    navLink();
  }

  function submit() {
    const out = $('ambOut');
    const link = $('ambLink').value.trim();
    if (!/^https?:\/\/\S+\.\S+/.test(link)) { out.innerHTML = `<p class="amb-err">${t('Please paste the link to your post.', 'الصق رابط المنشور من فضلك.')}</p>`; return; }
    if (!$('ambOk').checked) { out.innerHTML = `<p class="amb-err">${t('Please confirm you filmed respectfully.', 'أكّد من فضلك أنك صوّرت باحترام.')}</p>`; return; }
    const sp = SPOTS.find(x => x.id === $('ambSpot').value);
    posts.push({ spot: sp.id, platform: $('ambPlat').value, link, code: code(), at: new Date().toISOString() });
    persist();
    $('ambLink').value = '';
    showPosts(true);
  }

  function showPosts(fresh) {
    const out = $('ambOut');
    if (!out || !posts.length) return;
    const n = posts.length;
    const last = posts[n - 1];
    const sp = SPOTS.find(x => x.id === last.spot) || SPOTS[0];
    const tier = n >= 3 ? t('Storyteller', 'راوي الظفرة') : t('Explorer', 'مستكشف');
    out.innerHTML = `<div class="amb-voucher${fresh ? ' amb-new' : ''}">
      <div><small>${t('Your reward · pending partner verification', 'مكافأتك · بانتظار تحقق الشريك')}</small>
      <div class="amb-code">${last.code}</div>
      <b>🎁 ${sp.reward[+isAr()]}</b><br><small>${t('Valid next season', 'صالحة في الموسم القادم')} · ${last.platform} · #DHAFRA365</small></div>
      <div class="amb-count"><div class="stat">${n}</div><small>${t('videos shared', 'فيديو منشور')} · ${tier}</small><br><small>${n >= 3 ? t('Ambassador Evening invitation unlocked', 'تم فتح دعوة أمسية السفراء') : t(`${3 - n} more for the Ambassador Evening invitation`, `باقي ${3 - n} للحصول على دعوة أمسية السفراء`)}</small></div>
    </div>`;
  }

  const css = document.createElement('style');
  css.textContent = `
    .amb-hero{display:grid;grid-template-columns:minmax(260px,1fr) 1.2fr;gap:20px;align-items:center;padding:0;overflow:hidden}
    .amb-hero>div{padding:20px 20px 20px 0}
    [dir=rtl] .amb-hero>div{padding:20px 0 20px 20px}
    .amb-fig{margin:0;position:relative;height:100%}
    .amb-fig img{width:100%;height:100%;min-height:240px;object-fit:cover;display:block}
    .amb-fig figcaption{position:absolute;bottom:6px;inset-inline-start:8px;background:rgba(0,0,0,.55);color:#fff;font-size:11px;padding:2px 7px;border-radius:10px}
    .amb-lead{font-size:18px;line-height:1.55;margin-top:0}
    .amb-steps{display:grid;gap:10px}
    .amb-steps div{background:#f5f1e7;border-radius:12px;padding:10px 12px;display:flex;gap:10px;align-items:center}
    .amb-steps span{background:#245c48;color:#fff;border-radius:50%;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;font-weight:700;flex:none}
    .amb-spots{margin-top:15px}
    .amb-spot.amb-on{border:2px solid #d0662f;box-shadow:0 0 0 3px rgba(208,102,47,.15)}
    .amb-reward{color:#245c48;font-weight:600}
    .amb-tiers{margin-top:15px}
    .amb-form{margin-top:15px;display:grid;gap:12px}
    .amb-check{display:flex;gap:10px;align-items:flex-start}
    .amb-check input{width:auto;margin-top:4px}
    .amb-err{color:#a33}
    .amb-voucher{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;background:linear-gradient(120deg,#142d27,#285443);color:#f4e6c5;border-radius:14px;padding:16px 18px;border:2px dashed #d9bc80}
    .amb-voucher small{color:#e2d0a5}
    .amb-code{font:700 26px/1.3 ui-monospace,Menlo,monospace;letter-spacing:1px;color:#fff;margin:4px 0}
    .amb-count{text-align:center}
    .amb-new{animation:ambPop .5s ease}
    @keyframes ambPop{from{transform:scale(.96);opacity:.3}to{transform:none;opacity:1}}
    .amb-why{margin-top:12px;font-weight:600;color:#245c48}
    @media(max-width:700px){.amb-hero{grid-template-columns:1fr}.amb-hero>div,[dir=rtl] .amb-hero>div{padding:0 20px 20px}}`;
  document.head.append(css);

  render();
  $('lang').addEventListener('click', () => setTimeout(render, 0));
})();
