/* DHAFRA 365 — Market landscape: who else serves Al Dhafra visitors, and how we differ.
 * Researched 14 Dec 2026 from public sources (links in the section).
 */
(() => {
  const isAr = () => document.documentElement.lang === 'ar';
  const t = (en, ar) => (isAr() ? ar : en);
  const $ = id => document.getElementById(id);

  const GROUPS = [
    { icon: '🏛️', n: ['Official Abu Dhabi platforms', 'المنصات الرسمية في أبوظبي'],
      who: 'Ask Abu Dhabi (DCT) · Experience Abu Dhabi app · Liwa International Festival app',
      does: ['An official AI assistant that suggests things to do and builds itineraries from Experience Abu Dhabi content; an emirate-wide guide app; a festival app for the calendar and camping/RV spot booking.',
        'مساعد ذكي رسمي يقترح الأنشطة ويبني برامج الرحلات من محتوى Experience Abu Dhabi، وتطبيق دليل للإمارة كلها، وتطبيق للمهرجان لعرض الفعاليات وحجز أماكن التخييم والكرفانات.'],
      gap: ['Ask Abu Dhabi says it cannot make bookings or payments; the festival app is seasonal (11 Dec–2 Jan). None is built around Al Dhafra\'s small businesses all year.',
        'Ask Abu Dhabi يوضح أنه لا يحجز ولا يدفع، وتطبيق المهرجان موسمي (11 ديسمبر – 2 يناير). ولا أحد منها مبني حول مشاريع الظفرة الصغيرة طوال السنة.'] },
    { icon: '🌍', n: ['Global booking platforms', 'منصات الحجز العالمية'],
      who: 'GetYourGuide · Headout · Pelago · Expedia · Airbnb Experiences',
      does: ['List Liwa desert safaris, camps and quad rides with payments and cancellations.',
        'تعرض رحلات صحراء ليوا والمخيمات والرباعيات مع الدفع والإلغاء.'],
      gap: ['Many listed Liwa trips depart from Abu Dhabi or Dubai; family date shops and small Liwa businesses are rarely listed, and commission leaves the region.',
        'كثير من رحلات ليوا المعروضة تنطلق من أبوظبي أو دبي، ونادراً ما تظهر محلات التمور العائلية والمشاريع الصغيرة في ليوا، والعمولة تخرج من المنطقة.'] },
    { icon: '🤖', n: ['AI travel assistants', 'مساعدات السفر بالذكاء الاصطناعي'],
      who: 'Emirates NBD AI Travel Assistant · Tripy · Obaid · ChatGPT',
      does: ['Chat-based trip planning; some add voice, events and loyalty passes.',
        'تخطيط الرحلات بالمحادثة، وبعضها يضيف الصوت والفعاليات وبطاقات المكافآت.'],
      gap: ['Built for outbound travel, Dubai or the whole UAE. None is focused on Al Dhafra, its dialect or its local producers.',
        'مبنية للسفر إلى الخارج أو لدبي أو للإمارات عموماً، ولا أحد منها يركّز على الظفرة ولهجتها ومنتجيها المحليين.'] },
    { icon: '🌴', n: ['Date & farm platforms', 'منصات التمور والمزارع'],
      who: 'eZad (Agthia / Al Foah) · Landscaper · Smart Palm',
      does: ['Bulk B2B date auctions, a producer-to-consumer farm marketplace, and palm-farm management.',
        'مزادات تمور بالجملة بين الشركات، وسوق يربط المنتج بالمستهلك، وإدارة مزارع النخيل.'],
      gap: ['They serve farmers and traders, not the visitor standing in Liwa who wants to buy, book and come back.',
        'تخدم المزارعين والتجار، لا الزائر الموجود في ليوا الذي يريد أن يشتري ويحجز ويعود.'] },
    { icon: '📣', n: ['Referral & ambassador programmes', 'برامج الإحالة والسفراء'],
      who: 'Dubai Invite · Visit Abu Dhabi influencer ambassadors',
      does: ['Rewards residents for inviting visitors to Dubai; contracted influencers promote Abu Dhabi.',
        'يكافئ المقيمين على دعوة الزوار إلى دبي، ومؤثرون متعاقدون يروّجون لأبوظبي.'],
      gap: ['Not open to every visitor, not tied to Al Dhafra spots, and not funded by local partners.',
        'ليست مفتوحة لكل زائر، ولا مرتبطة بمواقع الظفرة، ولا يموّلها الشركاء المحليون.'] }
  ];

  const COLS = () => ['Ask Abu Dhabi', t('Liwa festival app', 'تطبيق مهرجان ليوا'), t('Global booking sites', 'منصات الحجز العالمية'), t('AI travel apps', 'تطبيقات السفر الذكية'), 'DHAFRA 365'];
  const Y = '✓', N = '✗';
  const ROWS = () => { const P = t('Partly', 'جزئياً'), U = t('Not stated', 'غير مذكور'); return [
    [t('Focused on Al Dhafra, all year', 'مخصّص للظفرة طوال السنة'), N, t('Seasonal', 'موسمي'), N, N, Y],
    [t('Speaks Emirati dialect with an Emirati voice', 'يتكلم باللهجة الإماراتية وبصوت إماراتي'), U, N, N, P, Y],
    [t('Understands visitors\' dialects (Iraqi, Gulf) and English', 'يفهم لهجات الزوار (عراقي، خليجي) والإنجليزية'), U, N, N, P, Y],
    [t('Books small local businesses in one basket', 'يحجز من المشاريع المحلية الصغيرة في سلة واحدة'), N, t('Camping only', 'التخييم فقط'), P, P, Y],
    [t('Ranks experiences by local impact (DARE)', 'يرتّب التجارب حسب الأثر المحلي (DARE)'), N, N, N, N, Y],
    [t('Every visitor can be a partner-rewarded ambassador', 'كل زائر يمكن أن يكون سفيراً بمكافأة من الشريك'), N, N, N, P, Y],
    [t('Visitor gives back (Leave Your Mark, Impact Passport)', 'الزائر يساهم (ضع بصمتك، جواز الأثر)'), N, N, N, N, Y]
  ]; };

  const SOURCES = [
    ['Ask Abu Dhabi — Experience Abu Dhabi', 'https://visitabudhabi.ae/en/plan-your-trip/essential-info/ask-abu-dhabi'],
    ['Liwa International Festival official app — Khaleej Times', 'https://www.khaleejtimes.com/travel/uae-attractions/abu-dhabi-liwa-international-festival-2026-start-official-app'],
    ['Experience Abu Dhabi app — App Store', 'https://apps.apple.com/app/id721678554'],
    ['Emirates NBD AI Travel Assistant — Zawya', 'https://www.zawya.com/en/press-release/companies-news/emirates-nbd-elevates-customer-travel-experience-with-launch-of-uaes-first-bank-led-ai-travel-assistant-in-collaboration-with-visa-and-tripadvisor-1509819'],
    ['Tripy — Times of AI', 'https://www.timesofai.com/press-release/tripy-launches-the-worlds-first-ai-native-platform-for-travel-events-and-city-intelligence/'],
    ['eZad date auctions — Abu Dhabi Media Office', 'https://www.mediaoffice.abudhabi/en/economy/adafsa-and-agthia-group-announce-the-results-of-date-trading-markets-launched-to-support-uae-date-farmers/'],
    ['Landscaper, Smart Palm — Aletihad', 'https://en.aletihad.ae/news/culture/4680844/'],
    ['Dubai Invite — Property Finder', 'https://www.propertyfinder.ae/blog/?p=214717'],
    ['Munsit Emirati TTS — Entrepreneur ME', 'https://mena.entrepreneur.com/technology/cntxt-ai-introduces-munsit-emirati-tts-the-most-accurate/504199'],
    ['Falcon-Emirati (TII) — Zawya', 'https://www.zawya.com/en/press-release/companies-news/tii-launches-falcon-emirati-alongside-new-arabic-ai-models-for-speech-and-visual-text-understanding-1523900']
  ];

  function section() {
    let s = $('landscape');
    if (!s) {
      s = document.createElement('section');
      s.id = 'landscape';
      const before = $('testing') || $('sources');
      before.parentNode.insertBefore(s, before);
    }
    return s;
  }

  function navLink() {
    const nav = $('nav');
    if (!nav) return;
    let a = $('navLand');
    if (!a) {
      a = document.createElement('a');
      a.id = 'navLand';
      a.href = '#landscape';
      const test = [...nav.querySelectorAll('a')].find(l => l.getAttribute('href') === '#testing');
      test ? nav.insertBefore(a, test) : nav.append(a);
    }
    a.textContent = t('Competitors', 'المنافسون');
    let p = $('navProof');
    if (!p) { p = document.createElement('a'); p.id = 'navProof'; p.href = 'proof.html'; nav.append(p); }
    p.textContent = t('Impact & proof', 'الأثر والإثباتات');
  }

  const cell = v => `<td class="${v === '✓' ? 'ls-y' : v === '✗' ? 'ls-n' : 'ls-p'}">${v}</td>`;

  function render() {
    const s = section();
    s.innerHTML = `
      <h2>${t('Market landscape · who else is out there, and why DHAFRA 365', 'المنافسون · من غيرنا في السوق، ولماذا ظفرة 365')}</h2>
      <p class="ls-lead">${t('We reviewed 15+ apps, platforms and programmes that already serve visitors to Abu Dhabi and Al Dhafra (research: 14 Dec 2026). Each solves part of the journey; none keeps the value of a visit inside Al Dhafra after the season ends.',
        'درسنا أكثر من 15 تطبيقاً ومنصة وبرنامجاً تخدم زوار أبوظبي والظفرة اليوم (بحث 14 ديسمبر 2026). كل منها يحل جزءاً من رحلة الزائر، لكن لا أحد منها يُبقي قيمة الزيارة داخل الظفرة بعد انتهاء الموسم.')}</p>
      <div class="pt-grid ls-groups">${GROUPS.map(g => `
        <article class="card">
          <div class="pt-top"><span class="pt-ico">${g.icon}</span></div>
          <h3>${g.n[+isAr()]}</h3>
          <small dir="ltr" class="ls-who">${g.who}</small>
          <p><b>${t('What they do:', 'ماذا تقدّم:')}</b> ${g.does[+isAr()]}</p>
          <p class="ls-gap"><b>${t('The gap:', 'الفجوة:')}</b> ${g.gap[+isAr()]}</p>
        </article>`).join('')}</div>
      <div class="card ls-tablewrap">
        <table class="ls-table">
          <thead><tr><th></th>${COLS().map((c, i, a) => `<th${i === a.length - 1 ? ' class="ls-us"' : ''}>${c}</th>`).join('')}</tr></thead>
          <tbody>${ROWS().map(r => `<tr><th>${r[0]}</th>${r.slice(1).map(cell).join('')}</tr>`).join('')}</tbody>
        </table>
        <small class="muted">${t('Based on what each product publicly states. "Not stated" means the public page does not say.', 'بحسب ما يعلنه كل منتج. «غير مذكور» يعني أن الصفحة العامة لا تذكر ذلك.')}</small>
      </div>
      <div class="grid ls-two">
        <div class="card ls-pos">
          <span class="tag">${t('Our position', 'موقعنا')}</span>
          <h3>${t('A local layer that complements, not competes', 'طبقة محلية تكمّل ولا تنافس')}</h3>
          <p>${t('DHAFRA 365 is the Al Dhafra layer: it can feed verified Liwa businesses, spots and stories into official channels such as Experience Abu Dhabi and the Liwa festival app, and keep visitors connected to the region after the festival — so more of every visit stays with the people of Al Dhafra.',
            'ظفرة 365 هي الطبقة الخاصة بالظفرة: يمكنها أن تغذّي القنوات الرسمية مثل Experience Abu Dhabi وتطبيق مهرجان ليوا بمشاريع ومواقع وقصص موثّقة من ليوا، وأن تُبقي الزائر مرتبطاً بالمنطقة بعد المهرجان، فيبقى جزء أكبر من كل زيارة عند أهل الظفرة.')}</p>
        </div>
        <div class="card">
          <span class="tag">${t('Honest risks & our answer', 'المخاطر بصراحة وكيف نتعامل معها')}</span>
          <ul class="ls-risks">
            <li><b>${t('Official players are stronger in data and reach.', 'الجهات الرسمية أقوى منا في البيانات والانتشار.')}</b> ${t('We position as a partner and can plug our local listings into their channels.', 'نقدّم أنفسنا كشريك، ويمكن ربط قوائمنا المحلية بقنواتهم.')}</li>
            <li><b>${t('Emirati voice AI is available to everyone (e.g. Munsit, Falcon-Emirati).', 'تقنيات الصوت واللهجة الإماراتية متاحة للجميع (مثل Munsit وFalcon-Emirati).')}</b> ${t('Our edge is the loop: dialect + local booking + impact + returning ambassadors.', 'ميزتنا هي الحلقة كاملة: اللهجة + الحجز المحلي + الأثر + الزائر الذي يعود سفيراً.')}</li>
            <li><b>${t('Most partners are still potential partners.', 'أغلب الشركاء ما زالوا شركاء محتملين.')}</b> ${t('The first real partner, Al Kristala Farm, has joined with real products and prices; next we onboard more Al Dhafra businesses.', 'انضم أول شريك حقيقي، مزرعة الكريستالة، بمنتجات وأسعار حقيقية؛ والخطوة القادمة ضم مشاريع أخرى من الظفرة.')}</li>
          </ul>
        </div>
      </div>
      <details class="ls-src"><summary>${t('Sources', 'المصادر')}</summary><ul dir="ltr">${SOURCES.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></details>`;
    navLink();
  }

  const css = document.createElement('style');
  css.textContent = `
    .ls-lead{font-size:17px;line-height:1.6;max-width:900px}
    .ls-who{display:block;color:#6b6b5d;margin:2px 0 8px}
    .ls-gap{background:#fbf3e4;border-radius:10px;padding:8px 10px}
    .ls-tablewrap{margin-top:15px;overflow-x:auto}
    .ls-table{width:100%;border-collapse:collapse;font-size:14px;min-width:720px}
    .ls-table th,.ls-table td{padding:9px 8px;border-bottom:1px solid #eee6d2;text-align:center}
    .ls-table tbody th{text-align:start;font-weight:600}
    .ls-table thead th{font-size:13px;color:#444}
    .ls-table .ls-us{background:#245c48;color:#fff;border-radius:8px 8px 0 0}
    .ls-table td:last-child{background:#eef4f0;font-weight:700}
    .ls-y{color:#245c48;font-weight:700}.ls-n{color:#a33}.ls-p{color:#8a6d2f;font-size:13px}
    .ls-two{margin-top:15px}
    .ls-pos{border:2px solid #245c48}
    .ls-risks{padding-inline-start:18px;margin:8px 0 0;display:grid;gap:8px}
    .ls-src{margin-top:12px}.ls-src ul{font-size:13px}`;
  document.head.append(css);

  render();
  $('lang').addEventListener('click', () => setTimeout(render, 0));
})();
