/* DHAFRA 365 — Local Partners Marketplace (demo)
 * Shows how local businesses join the platform (annual plan or per-booking commission),
 * how visitors book everything in one place, and how all three sides benefit.
 * All partners, prices and plans are ILLUSTRATIVE. No payments are taken.
 */
(() => {
  const isAr = () => document.documentElement.lang === 'ar';
  const t = (en, ar) => (isAr() ? ar : en);
  const $ = id => document.getElementById(id);

  const PLANS = {
    pilot: { label: ['Pilot partner', 'شريك المرحلة التجريبية'] },
    annual: { fee: 1800, label: ['Annual partner plan', 'اشتراك سنوي'] },
    commission: { rate: 0.05, label: ['5% per booking', '5% على كل حجز'] }
  };

  const PARTNERS = [
    {
      id: 'crystal', real: true, type: ['Local farm · dates, date syrup & Sidr honey', 'مزرعة محلية · تمور ودبس وعسل سدر'], icon: '💎',
      name: ['Al Kristala Farm · Crystal Dates', 'مزرعة الكريستالة'], area: ['Al Dhafra', 'الظفرة'], ll: [23.12, 53.66], plan: 'pilot',
      imgs: ['img/partners/crystal_dates.jpg?v=1', 'img/partners/crystal_dibs.jpg?v=1', 'img/partners/crystal_honey.jpg?v=1', 'img/partners/crystal_logo.jpg?v=1'],
      ig: 'https://www.instagram.com/crystal_dates/', wa: 'https://wa.me/971508287087',
      note: ['A local family farm producing premium dates, date syrup (dibs) and Sidr honey. The owner agreed to join DHAFRA 365 as its first real partner, and shared his products and prices for the platform.',
        'مزرعة محلية لإنتاج التمور الفاخرة والدبس وعسل السدر. وافق صاحبها على الانضمام إلى ظفرة 365 كأول شريك حقيقي، وشارك منتجاته وأسعاره للمنصة.'],
      items: [
        { id: 'k1', n: ['Premium dates · small box', 'تمور فاخرة · علبة صغيرة'], p: 30, x: true },
        { id: 'k2', n: ['Premium dates · large box', 'تمور فاخرة · علبة كبيرة'], p: 45, x: true },
        { id: 'k3', n: ['Premium date syrup (dibs) · bottle', 'دبس فاخر · عبوة'], p: 45 },
        { id: 'k4', n: ['Sidr honey · ¼ kg', 'عسل سدر · ربع كيلو'], p: 60 },
        { id: 'k5', n: ['Sidr honey · ½ kg', 'عسل سدر · نصف كيلو'], p: 100 },
        { id: 'k6', n: ['Sidr honey · 1 kg', 'عسل سدر · كيلو'], p: 200 }
      ]
    },
    {
      id: 'quad1', type: ['Quad bike rental', 'تأجير دراجات رباعية'], icon: '🏍️',
      name: ['Dune Riders Liwa', 'دون رايدرز ليوا'], img: 'img/quad.jpg?v=2', ll: [22.995, 53.805], area: ['Near Tal Moreeb, Liwa', 'قرب تل مرعب، ليوا'], plan: 'commission',
      note: ['Helmets, safety briefing and licensed guide included. Riders 16+.', 'خوذة وتعليمات سلامة ومرشد مرخّص. للأعمار 16 سنة فأكثر.'],
      items: [
        { id: 'q1', n: ['Quad bike · 1 hour', 'دراجة رباعية · ساعة'], p: 250 },
        { id: 'q2', n: ['Guided dune tour · 2 hours', 'جولة كثبان مع مرشد · ساعتان'], p: 450 }
      ]
    },
    {
      id: 'quad2', type: ['Quad & buggy rental', 'تأجير رباعيات وبقي'], icon: '🚙',
      name: ['Sahra Quad Hub', 'مركز صحراء للرباعيات'], img: 'img/buggy.jpg?v=2', ll: [23.625, 53.735], area: ['Madinat Zayed', 'مدينة زايد'], plan: 'annual',
      note: ['Family buggies for 2–4 people, sunset slots.', 'بقي عائلي لشخصين إلى أربعة، ومواعيد وقت الغروب.'],
      items: [
        { id: 'b1', n: ['Family buggy · 1 hour', 'بقي عائلي · ساعة'], p: 300 },
        { id: 'b2', n: ['Sunset quad ride · 90 min', 'جولة رباعية وقت الغروب · 90 دقيقة'], p: 380 }
      ]
    },
    {
      id: 'dates', type: ['Local dates shop', 'محل تمور محلي'], icon: '🌴',
      name: ['Liwa Palm Dates — family farm shop', 'تمور نخيل ليوا — محل مزرعة عائلية'], img: 'img/dates.jpg?v=2', ll: [23.118, 53.83], area: ['Mezaira\'a, Liwa', 'مزيرعة، ليوا'], plan: 'commission',
      note: ['Grown and packed by a Liwa farming family. Pick up or delivery.', 'من إنتاج وتعبئة أسرة مزارعة في ليوا. استلام أو توصيل.'],
      items: [
        { id: 'd1', n: ['Khalas dates box · 1 kg', 'صندوق تمر خلاص · 1 كغ'], p: 60 },
        { id: 'd2', n: ['Premium mixed dates box', 'صندوق تمور مشكّلة فاخر'], p: 95 },
        { id: 'd3', n: ['Date paste & dibs gift set', 'طقم هدية عجوة ودبس'], p: 45 }
      ]
    },
    {
      id: 'camp', type: ['Desert camp company', 'شركة مخيمات'], icon: '⛺',
      name: ['Najmat Al Dhafra Camps', 'مخيمات نجمة الظفرة'], img: 'img/camp.jpg?v=2', ll: [22.95, 54.05], area: ['Liwa desert', 'صحراء ليوا'], plan: 'annual',
      note: ['Tent, dinner, campfire and stargazing. Licensed operator.', 'خيمة وعشاء وشبّة نار ومراقبة النجوم. مشغّل مرخّص.'],
      items: [
        { id: 'c1', n: ['Overnight desert camp · per person', 'مبيت في المخيم · للشخص'], p: 350 },
        { id: 'c2', n: ['Family tent · up to 4 people', 'خيمة عائلية · حتى 4 أشخاص'], p: 1200 }
      ]
    }
  ];

  window.DHAFRA_PARTNERS = PARTNERS;
  const basket = new Map(); // itemId -> qty
  const findItem = id => {
    for (const pr of PARTNERS) for (const it of pr.items) if (it.id === id) return { pr, it };
    return null;
  };

  function section() {
    let s = $('partners');
    if (!s) {
      s = document.createElement('section');
      s.id = 'partners';
      const mark = $('mark');
      mark.parentNode.insertBefore(s, mark);
    }
    return s;
  }

  function navLink() {
    const nav = $('nav');
    if (!nav) return;
    let a = $('navPartners');
    if (!a) {
      a = document.createElement('a');
      a.id = 'navPartners';
      a.href = '#partners';
      const links = nav.querySelectorAll('a');
      const markLink = [...links].find(l => l.getAttribute('href') === '#mark');
      markLink ? nav.insertBefore(a, markLink) : nav.append(a);
    }
    a.textContent = t('Partners', 'الشركاء');
  }

  const money = v => `${Math.round(v).toLocaleString('en-US')} AED`;

  function render() {
    const s = section();
    s.innerHTML = `
      <h2>${t('Local partners · book everything in one place', 'شركاء الظفرة · احجز كل شيء من مكان واحد')}</h2>
      <p class="notice">${t('First real partner: Al Kristala Farm (real products and prices). The other partners are potential partners: examples of businesses the platform would host. Booking requests are not payments — partners confirm availability directly.', 'أول شريك حقيقي: مزرعة الكريستالة (منتجات وأسعار حقيقية). باقي الشركاء شركاء محتملون: أمثلة لمشاريع تستضيفها المنصة. طلب الحجز ليس دفعاً، والشريك يؤكد التوفر مباشرة.')}</p>
      <div class="pt-grid">${PARTNERS.map(card).join('')}</div>
      <div class="card pt-basket" id="ptBasket"></div>
      <h3 class="pt-h">${t('Everyone wins', 'الكل مستفيد')}</h3>
      <div class="grid pt-win">
        <div class="card"><div class="pt-ico">🧳</div><h3>${t('The visitor', 'الزائر')}</h3><p>${t('One trusted place for camps, quad rides, dates and more — verified local partners, one trip plan, recommended by DHAFRAN.', 'مكان واحد موثوق للمخيمات والرباعيات والتمور وغيرها؛ شركاء محليون موثّقون وخطة رحلة واحدة، بترشيح من ظفران.')}</p></div>
        <div class="card"><div class="pt-ico">🏪</div><h3>${t('The local business', 'المحل المحلي')}</h3><p>${t('New customers who would never have found them, booking requests, and insights about what visitors want — all year, not just in festival weeks.', 'زبائن جدد ما كانوا ليعرفوه، وطلبات حجز، ومعرفة باهتمامات الزوار طوال السنة لا في أسابيع المهرجانات فقط.')}</p></div>
        <div class="card"><div class="pt-ico">📈</div><h3>${t('The platform', 'المنصة')}</h3><p>${t('Sustainable revenue: an annual partner plan or a small fee on each confirmed booking — keeping DHAFRA 365 free for visitors.', 'دخل مستدام: اشتراك سنوي للشريك أو رسوم صغيرة على كل حجز مؤكد، فتبقى ظفرة 365 مجانية للزائر.')}</p></div>
      </div>
      <h3 class="pt-h">${t('Join as a partner', 'انضم كشريك')}</h3>
      <div class="grid pt-plans">
        <div class="card"><span class="tag">${t('Pay as you grow', 'ادفع حسب نموك')}</span><h3>${t('Commission plan', 'خطة العمولة')}</h3><div class="stat">5%</div><p>${t('per confirmed booking · no upfront cost · listing + booking requests', 'على كل حجز مؤكد · بدون رسوم مسبقة · ظهور في المنصة + طلبات حجز')}</p></div>
        <div class="card pt-feat"><span class="tag">${t('Most popular', 'الأكثر اختياراً')}</span><h3>${t('Annual partner plan', 'الاشتراك السنوي')}</h3><div class="stat">1,800 <small>AED / ${t('year', 'سنة')}</small></div><p>${t('0% commission · featured listing · recommended by DHAFRAN · monthly visitor insights', 'بدون عمولة · ظهور مميز · ترشيح من ظفران · تقرير شهري عن الزوار')}</p></div>
      </div>
      <div class="card pt-calc">
        <h3>${t('Partner calculator', 'حاسبة الشريك')}</h3>
        <div class="fields">
          <label>${t('Bookings per month', 'عدد الحجوزات شهرياً')}<input id="ptN" type="number" min="0" value="20"></label>
          <label>${t('Average booking value (AED)', 'متوسط قيمة الحجز (درهم)')}<input id="ptV" type="number" min="0" value="300"></label>
        </div>
        <div id="ptOut" aria-live="polite"></div>
        <small>${t('Illustrative pricing for the pilot; to be validated with Al Dhafra businesses.', 'أسعار توضيحية للمرحلة التجريبية، وسيتم التحقق منها مع مشاريع الظفرة.')}</small>
      </div>`;
    s.querySelectorAll('[data-map]').forEach(b => b.onclick = () => window.DHAFRA_MAP && window.DHAFRA_MAP.focus(b.dataset.map));
    s.querySelectorAll('[data-thumb]').forEach(im => im.onclick = () => { const m = s.querySelector(`[data-main="${im.dataset.thumb}"]`); if (m) m.src = im.dataset.src; s.querySelectorAll(`[data-thumb="${im.dataset.thumb}"]`).forEach(x => x.classList.toggle('on', x === im)); });
    s.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { basket.set(b.dataset.add, (basket.get(b.dataset.add) || 0) + 1); renderBasket(); });
    $('ptN').oninput = $('ptV').oninput = calc;
    renderBasket();
    calc();
    navLink();
  }

  function card(pr) {
    const plan = PLANS[pr.plan];
    if (pr.real) return realCard(pr, plan);
    return `<article class="card pt-card">
      ${pr.img ? `<figure class="pt-fig"><img src="${pr.img}" alt="${pr.type[+isAr()]}" loading="lazy" onerror="this.parentNode.remove()"><figcaption>${t('AI-generated illustrative image', 'صورة توضيحية مولّدة بالذكاء الاصطناعي')}</figcaption></figure>` : ''}
      <div class="pt-top"><span class="pt-ico">${pr.icon}</span><span class="tag">${t('Potential partner', 'شريك محتمل')} · ${plan.label[+isAr()]}</span></div>
      <h3>${pr.name[+isAr()]}</h3>
      <small>${pr.type[+isAr()]} · ${pr.area[+isAr()]}</small>
      <p>${pr.note[+isAr()]}</p>
      <button class="pt-map" data-map="${pr.id}">📍 ${t('Show on map', 'اعرضه على الخارطة')}</button>
      <ul class="pt-items">${pr.items.map(it => `<li><span>${it.n[+isAr()]}</span><b>${it.p} AED</b><button data-add="${it.id}" aria-label="${t('Add', 'أضف')} ${it.n[+isAr()]}">+ ${t('Add', 'أضف')}</button></li>`).join('')}</ul>
    </article>`;
  }

  function realCard(pr, plan) {
    return `<article class="card pt-card pt-real">
      <figure class="pt-fig pt-gal"><img src="${pr.imgs[0]}" alt="${pr.name[+isAr()]}" loading="lazy" data-main="${pr.id}"><figcaption>${t('Photos provided by the farm', 'صور من المزرعة')}</figcaption></figure>
      <div class="pt-thumbs">${pr.imgs.map((u, i) => `<img src="${u}" alt="" loading="lazy" data-thumb="${pr.id}" data-src="${u}"${i === 0 ? ' class="on"' : ''}>`).join('')}</div>
      <div class="pt-top"><span class="pt-ico">${pr.icon}</span><span class="tag pt-realtag">✓ ${t('Real local partner', 'شريك محلي حقيقي')} · ${plan.label[+isAr()]}</span></div>
      <h3>${pr.name[+isAr()]}</h3>
      <small>${pr.type[+isAr()]} · ${pr.area[+isAr()]}</small>
      <p>${pr.note[+isAr()]}</p>
      <div class="actions pt-links"><a href="${pr.ig}" target="_blank" rel="noopener">📷 Instagram · crystal_dates</a><a href="${pr.wa}" target="_blank" rel="noopener">💬 ${t('Order on WhatsApp', 'اطلب عبر واتساب')}</a></div>
      <ul class="pt-items">${pr.items.map(it => `<li><span>${it.n[+isAr()]}${it.x ? `<br><small>${t('excl. VAT & delivery', 'غير شامل الضريبة والتوصيل')}</small>` : ''}</span><b>${it.p} AED</b><button data-add="${it.id}" aria-label="${t('Add', 'أضف')} ${it.n[+isAr()]}">+ ${t('Add', 'أضف')}</button></li>`).join('')}</ul>
      <small class="muted">${t('Prices shared by the farm, December 2026.', 'الأسعار كما أرسلتها المزرعة، ديسمبر 2026.')}</small>
    </article>`;
  }

  function renderBasket() {
    const box = $('ptBasket');
    if (!box) return;
    const rows = [...basket.entries()].map(([id, q]) => ({ ...findItem(id), q }));
    if (!rows.length) {
      box.innerHTML = `<h3>🧺 ${t('Your Al Dhafra trip', 'رحلتك إلى الظفرة')}</h3><p class="muted">${t('Add a camp, a quad ride or local dates — everything in one booking request.', 'أضف مخيماً أو جولة رباعية أو تموراً محلية؛ كل شيء في طلب حجز واحد.')}</p>`;
      return;
    }
    let total = 0, platform = 0;
    rows.forEach(r => { const v = r.it.p * r.q; total += v; if (r.pr.plan === 'commission') platform += v * PLANS.commission.rate; });
    const local = total - platform;
    box.innerHTML = `<h3>🧺 ${t('Your Al Dhafra trip', 'رحلتك إلى الظفرة')}</h3>
      <ul class="pt-items">${rows.map(r => `<li><span>${r.it.n[+isAr()]} × ${r.q}<br><small>${r.pr.name[+isAr()]}</small></span><b>${money(r.it.p * r.q)}</b><button data-del="${r.it.id}" aria-label="${t('Remove', 'احذف')}">−</button></li>`).join('')}</ul>
      <div class="pt-split">
        <div><small>${t('Visitor pays', 'يدفع الزائر')}</small><div class="stat">${money(total)}</div><small>${t('listed prices, no markup', 'الأسعار المعلنة دون زيادة')}</small></div>
        <div><small>${t('Stays with local businesses', 'يبقى للمشاريع المحلية')}</small><div class="stat">${money(local)}</div><small>${Math.round(local / total * 100)}%</small></div>
        <div><small>${t('Platform fee (commission partners)', 'رسوم المنصة (شركاء العمولة)')}</small><div class="stat">${money(platform)}</div><small>${t('annual-plan partners pay 0%', 'شركاء الاشتراك السنوي 0%')}</small></div>
      </div>
      <button id="ptSend">${t('Send booking requests', 'أرسل طلبات الحجز')}</button> <span id="ptMsg" aria-live="polite"></span>`;
    box.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const id = b.dataset.del; const q = (basket.get(id) || 1) - 1; q > 0 ? basket.set(id, q) : basket.delete(id); renderBasket(); });
    $('ptSend').onclick = () => {
      const n = new Set(rows.map(r => r.pr.id)).size;
      $('ptMsg').textContent = t(`Demo: ${n} booking request(s) prepared for ${n} local partner(s). No payment was taken.`,
        `تجريبي: تم تجهيز ${n} طلب حجز إلى ${n} من الشركاء المحليين. لم يتم أي دفع.`);
    };
  }

  function calc() {
    const n = Math.max(0, Number($('ptN').value) || 0), v = Math.max(0, Number($('ptV').value) || 0);
    const yearly = n * v * 12, commission = yearly * PLANS.commission.rate, annual = PLANS.annual.fee;
    const better = commission > annual ? 'annual' : 'commission';
    const breakEven = v > 0 ? Math.ceil(annual / (PLANS.commission.rate * v * 12)) : 0;
    $('ptOut').innerHTML = `<div class="pt-split">
      <div><small>${t('Yearly sales via DHAFRA 365', 'المبيعات السنوية عبر ظفرة 365')}</small><div class="stat">${money(yearly)}</div></div>
      <div><small>${t('Cost on commission plan', 'التكلفة بخطة العمولة')}</small><div class="stat">${money(commission)}</div></div>
      <div><small>${t('Cost on annual plan', 'التكلفة بالاشتراك السنوي')}</small><div class="stat">${money(annual)}</div></div>
    </div>
    <p><b>${better === 'annual' ? t('The annual plan is cheaper for this partner.', 'الاشتراك السنوي أوفر لهذا الشريك.') : t('The commission plan is cheaper for this partner.', 'خطة العمولة أوفر لهذا الشريك.')}</b>
    ${t(`Break-even: about ${breakEven} bookings per month.`, `نقطة التعادل: حوالي ${breakEven} حجز شهرياً.`)}</p>`;
  }

  const css = document.createElement('style');
  css.textContent = `
    .pt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(255px,1fr));gap:15px}
.pt-fig{margin:-20px -20px 12px;position:relative}.pt-fig img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:15px 15px 0 0;display:block}.pt-fig figcaption{position:absolute;bottom:6px;inset-inline-start:8px;background:rgba(0,0,0,.55);color:#fff;font-size:11px;padding:2px 7px;border-radius:10px}
    .pt-map{background:transparent;color:#245c48;border:1px solid #245c48;padding:5px 10px;font-size:13px}.pt-map:hover{background:#eef4f0}
    .pt-real{border:2px solid #245c48;grid-column:1/-1}
    .pt-realtag{background:#245c48!important;color:#fff!important}
    .pt-thumbs{display:flex;gap:6px;margin:-4px 0 10px}.pt-thumbs img{width:64px;height:44px;object-fit:cover;border-radius:6px;cursor:pointer;opacity:.6;border:2px solid transparent}.pt-thumbs img.on{opacity:1;border-color:#245c48}
    .pt-links a{font-weight:600;color:#245c48;background:#eef4f0;padding:6px 12px;border-radius:999px;text-decoration:none}
    @media(min-width:760px){.pt-real{display:grid;grid-template-columns:minmax(300px,1.1fr) 1fr;column-gap:20px}.pt-real>.pt-gal{grid-row:1/span 8;margin-block:-20px;margin-inline:-20px 0;height:calc(100% + 40px)}.pt-real>.pt-gal img{height:100%;aspect-ratio:auto;border-radius:0;border-start-start-radius:15px;border-end-start-radius:15px}.pt-real>.pt-thumbs{grid-column:2}}
    .pt-card .pt-top{display:flex;justify-content:space-between;align-items:center;gap:8px}
    .pt-ico{font-size:28px}
    .pt-items{list-style:none;padding:0;margin:10px 0 0;display:grid;gap:8px}
    .pt-items li{display:grid;grid-template-columns:1fr auto;grid-template-areas:'n n' 'p b';align-items:center;gap:6px 8px;border-top:1px solid #eee6d2;padding-top:8px}.pt-items li>span{grid-area:n}.pt-items li>b{grid-area:p}.pt-items li>button{grid-area:b}.pt-basket .pt-items li{grid-template-columns:1fr auto auto;grid-template-areas:'n p b'}
    .pt-items button{padding:6px 10px;font-size:14px}
    .pt-basket{margin-top:15px;border:2px solid #d9bc80}
    .pt-split{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:12px 0}
    .pt-split .stat{font-size:24px}
    .pt-h{margin-top:26px}
    .pt-plans .pt-feat{border:2px solid #245c48}
    .pt-calc{margin-top:15px}
    #ptMsg{margin-inline-start:10px;color:#245c48;font-weight:600}`;
  document.head.append(css);

  render();
  $('lang').addEventListener('click', () => setTimeout(render, 0));
})();
