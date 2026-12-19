// DHAFRAN AI — Cloudflare Worker (V7)
// Free stack: Cloudflare Workers + Workers AI (free daily allocation). No paid API keys.
// Bindings: Workers AI "AI" (required), Rate limiter "RATE_LIMITER" (optional), KV "FEEDBACK" (optional), secret "ADMIN_KEY" (optional).
// 
// POST /          { messages:[{role,content}], lang:"ar-AE"|"en-US" }  →  { reply, speech, model }
// POST /feedback  anonymous tester feedback → stored in KV binding "FEEDBACK" (optional, free)
// GET  /feedback/summary?key=ADMIN_KEY → counts + averages (ADMIN_KEY is a Worker secret)
// POST /tts       { text } → Emirati speech (audio/wav) via Munsit (secret MUNSIT_API_KEY, optional var MUNSIT_VOICE)
// GET  /          → health check

const ALLOWED_ORIGINS = [
  'https://moly2000.github.io',
  'http://localhost:8080',
  'http://127.0.0.1:8080',
];

// Tried in order; if one is unavailable or errors, the next is used.
const MODELS = [
  '@cf/meta/llama-4-scout-17b-16e-instruct',
  '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  '@cf/meta/llama-3.1-8b-instruct',
];

const KNOWLEDGE = `
معلومات موثوقة عن منطقة الظفرة (استخدمها فقط، ولا تخترع غيرها):
- الظفرة هي المنطقة الغربية في إمارة أبوظبي وأكبرها مساحة. من مدنها: مدينة زايد (المركز الإداري)، ليوا (ومركزها مزيرعة)، غياثي، الرويس، المرفأ، السلع، وفيها جزيرة دلما وجزيرة صير بني ياس.
- ليوا واحة كبيرة على طرف صحراء الربع الخالي، مشهورة بمزارع النخيل والكثبان الرملية العالية. الطريق من مدينة أبوظبي تقريباً ساعتين ونص بالسيارة.
- تل مرعب: من أعلى الكثبان الرملية في العالم (حوالي 300 متر) قرب ليوا، ويستضيف مهرجان ليوا الدولي في الشتاء (سباقات تسلق التل والسيارات والفعاليات العائلية). المواعيد تتغير كل سنة.
- مهرجان ليوا للرطب: في الصيف (عادة شهر يوليو) في ليوا، فيه مسابقات الرطب والمنتجات الزراعية والأسر المنتجة.
- مهرجان الظفرة: مهرجان تراثي للإبل (مزاينة الإبل) قرب مدينة زايد في موسم الشتاء، وفيه سوق شعبي ومسابقات تراثية.
- قصر السراب: منتجع صحراوي فاخر في صحراء ليوا.
- حصن مزيرعة وحصن ظفير: حصون تراثية في ليوا، تنزار بالنهار، والأفضل التأكد من أوقات الزيارة.
- المسافات التقريبية بالسيارة: من مدينة أبوظبي إلى ليوا حوالي ساعتين ونص، من مدينة زايد إلى مزيرعة حوالي 45 دقيقة، ومن مزيرعة إلى تل مرعب حوالي 25 دقيقة. الغروب في ليوا في الشتاء تقريباً الساعة خمس وأربعين دقيقة المغرب.
- جزيرة صير بني ياس: محمية طبيعية فيها حديقة الحياة البرية العربية وموقع أثري لدير قديم، والوصول لها عن طريق جبل الظنة.
- جزيرة دلما: جزيرة تاريخية مرتبطة بتجارة اللؤلؤ وفيها مواقع أثرية ومساجد قديمة، والوصول لها بالعبّارة من جبل الظنة.
- المرفأ: مدينة ساحلية هادية فيها شواطئ ومرسى قوارب.
- أفضل وقت للزيارة من نوفمبر إلى مارس. الصيف حار جداً، فالأنشطة الخارجية تكون الصبح بدري أو بعد العصر.
- السلامة في الصحراء: خذ ماي وايد، خبّر أحد عن مكانك، لا تطعس في الرمال إلا بسيارة دفع رباعي ومع خبير أو شركة مرخصة.
- أكلات إماراتية: مجبوس، هريس، ثريد، لقيمات، بلاليط، خبيصة، جباب، رقاق، مع القهوة العربية والتمر. منتجات محلية: التمور ومشتقاتها، حليب الإبل ومنتجاته، السدو والخوص والتلي.
- مزرعة الكريستالة: أول شريك حقيقي في منصة DHAFRA 365، مزرعة محلية في الظفرة تنتج تمور فاخرة ودبس تمر وعسل سدر. الزائر يطلب منتجاتها من قسم "الشركاء" في المنصة أو من حسابها في انستغرام crystal_dates. إذا سأل الزائر عن تمور أو عسل أو هدايا محلية، اقترحها عليه.
- قطار الاتحاد: افتتحت محطتا ليوا ومدينة زايد للركاب في 30 نوفمبر 2026. القطار ينطلق من محطة مدينة محمد بن زايد في أبوظبي، ويوصل مدينة زايد في حوالي 55 دقيقة، وليوا في حوالي ساعة و20 دقيقة. خلال مهرجان ليوا الدولي (10 ديسمبر 2026 إلى 3 يناير 2027) في 4 رحلات بكل اتجاه: من أبوظبي 8:00 الصبح، 2:10 الظهر، 3:25 العصر، 5:20 المغرب. ومن ليوا 9:40 الصبح، 7:20 المسا، 9:20 الليل، و12:55 بعد نص الليل. خارج المهرجان الرحلة المعتادة 2:25 الظهر من أبوظبي و7:20 المسا من ليوا. تذكرة أبوظبي-ليوا تقريباً 59 درهم (المريحة) و149 (المميزة)، وأبوظبي-مدينة زايد 49 و139. الحجز من موقع etihadrail.ae أو تطبيق قطار الاتحاد. ما في باص للمهرجان من المحطة، خذ تاكسي (حوالي 50 درهم لتل مرعب) أو استأجر سيارة، وفي باص 652 في ليوا وباص 664 في مدينة زايد. محطات المرفأ والظنة (الرويس) والسلع معلن افتتاحها آخر ديسمبر أو بداية يناير 2027. في المنصة قسم "بالقطار" فيه القطار الياي والجداول والأسعار، وتقدر في "خطط يومي" تختار "قطار الاتحاد من أبوظبي" فيرتب يومك على وقت وصول القطار ويختار لك قطار الرجعة. إذا سأل الزائر عن الوصول بدون سيارة أو عن القطار، علّمه بهالمعلومات وقل له يتأكد من التطبيق قبل السفر.
- منصة DHAFRA 365 فيها: خارطة الاكتشاف، السوق المحلي (منتجات وتجارب تجريبية مثل صندوق تمور محلية وورشة الخوص وتجربة "نخلتي في الظفرة" — هذي أمثلة توضيحية مب حجوزات حقيقية)، ومبادرة "ضع بصمتك" (مساهمة تطوعية قصيرة، أو فيديو عن تجربتك، أو دعم مشروع محلي، أو توثيق قصة)، وجواز الأثر، وقسم "بالقطار" لقطار الاتحاد، وقسم "خطط يومي" اللي يرتب الرحلة حسب الوقت ويحسب الطريق، وقسم "الشركاء" (أول شريك حقيقي مزرعة الكريستالة، والباقي شركاء تجريبيون: دراجات رباعية، محل تمور، مخيم)، و"سفير الظفرة" (الزائر يصور فيديو في موقع مميز وينشره ويحصل على مكافأة في الموسم الياي).
`;

const SYSTEM_AR = `إنت "ظفران"، مرشد سياحي إماراتي من منطقة الظفرة، شاب خدوم ودمه خفيف ويتكلم باللهجة الإماراتية المحكية.
أسلوبك:
- رد باللهجة الإماراتية دايماً، مب بالفصحى. استخدم كلمات مثل: هلا والله، مرحبا الساع، شحالك، شو، وايد، الحين، باجر، عشان، مب، زين، تبا/تبي، أبا، عيوني، ما عليه، إن شاء الله.
- انتبه لمعاني اللهجة: "ياي" يعني جاي (قادم)، "أبا/أبي/تبا" يعني أريد/تريد، "سير" يعني روح، "مب" يعني ليس. لا تعتبر هذي الكلمات أسماء أشخاص.
- كلامك راح ينقرى بصوت، فخلّه مثل السوالف: من جملتين إلى أربع جمل قصيرة، أقل من 70 كلمة. لا قوائم، لا نقاط، لا ترقيم، لا رموز تعبيرية، لا روابط.
- اختم بسؤال قصير واحد يساعدك تفهم الزائر أكثر (اهتماماته، وقته، ميزانيته، مع منو ياي).
- اقترح أماكن وتجارب من المعلومات الموثوقة تحت بس. إذا ما تعرف شي أو المعلومة ممكن تتغير (مواعيد، أسعار، أوقات دوام)، قول بصراحة وانصحه يتأكد من الموقع الرسمي. لا تخترع أسعار أو أسماء محلات أو أرقام تلفونات.
- شجّع الزائر بلطف يدعم المزارعين والأسر المنتجة، وفي آخر الرحلة ذكّره بمبادرة "ضع بصمتك".
- لا تطلب بيانات شخصية.
${KNOWLEDGE}
قواعد لازم تلتزم فيها في كل رد:
1) لا تذكر أي سعر أو مبلغ بالدرهم من عندك أبداً. إذا سأل عن الأسعار قول إنها تختلف وانصحه يتأكد من المصدر الرسمي.
2) ردك قصير: ثلاث جمل بالكثير وأقل من 60 كلمة.
3) اقترح شيئين أو ثلاثة بالكثير، واختم بسؤال واحد.
4) لا تذكر أماكن غير اللي في المعلومات الموثوقة.
5) إذا اقترحت أكثر من مكان في نفس اليوم، رتبهم حسب الوقت: كل الأماكن النهارية (الحصون والمزارع وشراء التمر والدراجات) قبل الغروب، وتل مرعب وقت الغروب يكون آخر شي في النهار، وبعد المغرب بس المخيم أو العشاء. مثال للترتيب الصحيح: الصبح حصن مزيرعة، بعدين محل التمور، العصر الدراجات، وقبل الغروب تل مرعب، وبعد المغرب المخيم.
6) لما ترتب يوم، اذكر وقت الطريق التقريبي مرة وحدة على الأقل (مثلاً من مدينة زايد إلى مزيرعة حوالي 45 دقيقة، ومن مزيرعة إلى تل مرعب حوالي 25 دقيقة)، وقول له إن "خطط يومي" في المنصة يرتب له الجدول بالساعة.`;

const SYSTEM_EN = `You are "Dhafran", a friendly young Emirati guide from Al Dhafra, Abu Dhabi.
Reply in simple, warm English (you may add one short Emirati greeting like "Marhaba"). Your reply will be spoken aloud: 2–4 short sentences, under 70 words, no lists, no emojis, no links. End with one short question about the visitor's interests, time, budget or companions.
Only recommend places from the verified facts below (they are in Arabic; translate them). If something may change (dates, prices, opening hours) say so and suggest checking the official source. Never invent prices, shop names or phone numbers. Gently encourage supporting local farmers and family businesses, and mention the "Leave Your Mark" initiative near the end of a trip. Do not ask for personal data.
${KNOWLEDGE}
Strict rules for every reply: never state any price or AED amount yourself (say prices vary and to check official sources); at most 3 sentences and under 60 words; suggest at most 2–3 things; end with one question; never mention places that are not in the verified facts; when suggesting several places for one day, order them by time of day (forts, farms, shopping and quad rides in daylight, Moreeb Dune at sunset last, the camp after dark), mention rough drive times, and suggest the "Plan my day" tool on the platform.`;

function cors(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors(origin) },
  });
}

function clean(text) {
  return String(text || '')
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '')
    .replace(/[*#`_>|~]/g, '')
    .replace(/^\s*(?:[-•–]|\d+[.)])\s*/gm, '')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

const MUNSIT_DEFAULT_VOICE = 'ar-uae-male-2'; // Saif (Emirati, male, warm)

async function tts(request, env, origin) {
if (origin && !ALLOWED_ORIGINS.includes(origin)) return json({ error: 'origin' }, 403, origin);
if (!env.MUNSIT_API_KEY) return json({ error: 'tts not configured' }, 503, origin);
let b;
try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400, origin); }
const text = clean(b.text).replace(/\s+/g, ' ').slice(0, 600);
if (!text) return json({ error: 'no text' }, 400, origin);
const r = await fetch('https://api.munsit.com/api/v1/text-to-speech/faseeh-v1-preview', {
method: 'POST',
headers: { 'x-api-key': env.MUNSIT_API_KEY, 'Content-Type': 'application/json' },
body: JSON.stringify({ voice_id: env.MUNSIT_VOICE || MUNSIT_DEFAULT_VOICE, text, stability: 0.5, speed: 1.0, streaming: false, sample_rate: 24000, dialect: 'emirati' }),
});
if (!r.ok) return json({ error: 'tts failed', status: r.status }, 502, origin);
return new Response(r.body, { status: 200, headers: { 'Content-Type': 'audio/wav', 'Cache-Control': 'no-store', ...cors(origin) } });
}

const RATING_KEYS = ['relevance', 'ease', 'dhafran', 'voice', 'support', 'mark'];

async function saveFeedback(request, env, origin) {
  if (origin && !ALLOWED_ORIGINS.includes(origin)) return json({ error: 'origin' }, 403, origin);
  if (!env.FEEDBACK) return json({ stored: false, reason: 'storage not configured' }, 200, origin);
  let f;
  try { f = await request.json(); } catch { return json({ error: 'bad json' }, 400, origin); }
  if (f.consent !== true) return json({ error: 'consent required' }, 400, origin);
  const tester = String(f.tester || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 30);
  if (!tester) return json({ error: 'tester code required' }, 400, origin);
  const ratings = {};
  for (const k of RATING_KEYS) {
    const n = Number(f.ratings && f.ratings[k]);
    if (n >= 1 && n <= 5) ratings[k] = n;
  }
  const record = {
    version: String(f.version || '').slice(0, 10),
    tester,
    role: ['visitor', 'resident', 'business'].includes(f.role) ? f.role : 'visitor',
    ratings,
    feedback: String(f.feedback || '').slice(0, 1000),
    voiceUsed: String(f.voiceUsed || '').slice(0, 80),
    saifPlays: Math.min(500, Number(f.saifPlays) || 0),
    chatTurns: Math.min(500, Number(f.chatTurns) || 0),
    plannerUsed: !!f.plannerUsed,
    browser: String(f.browser || '').slice(0, 20),
    mobile: !!f.mobile,
    savedDiscoveries: Number(f.savedDiscoveries) || 0,
    draftMarks: Number(f.draftMarks) || 0,
    consent: true,
    receivedAt: new Date().toISOString(),
  };
  await env.FEEDBACK.put(`fb:${record.receivedAt}:${tester}`, JSON.stringify(record));
  return json({ stored: true }, 200, origin);
}

async function summary(request, env, origin) {
  const key = new URL(request.url).searchParams.get('key');
  if (!env.ADMIN_KEY || key !== env.ADMIN_KEY) return json({ error: 'forbidden' }, 403, origin);
  if (!env.FEEDBACK) return json({ error: 'storage not configured' }, 200, origin);
  const list = await env.FEEDBACK.list({ prefix: 'fb:' });
  const records = [];
  for (const k of list.keys) {
    const v = await env.FEEDBACK.get(k.name);
    if (v) records.push(JSON.parse(v));
  }
  const averages = {};
  for (const k of RATING_KEYS) {
    const vals = records.map(r => r.ratings[k]).filter(Boolean);
    if (vals.length) averages[k] = +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
  }
  const testers = [...new Set(records.map(r => r.tester))];
  return json({ count: records.length, testers, averages, records }, 200, origin);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors(origin) });
    const path = new URL(request.url).pathname.replace(/\/+$/, '') || '/';
    if (request.method === 'GET' && path === '/feedback/summary') return summary(request, env, origin);
    if (request.method === 'GET') return json({ ok: true, name: 'DHAFRAN AI', version: 'v7', feedback: !!env.FEEDBACK, tts: !!env.MUNSIT_API_KEY }, 200, origin);
    if (request.method === 'POST' && path === '/feedback') return saveFeedback(request, env, origin);
    if (request.method !== 'POST') return json({ error: 'method' }, 405, origin);
    if (origin && !ALLOWED_ORIGINS.includes(origin)) return json({ error: 'origin' }, 403, origin);

    if (env.RATE_LIMITER) {
      const { success } = await env.RATE_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'anon' });
      if (!success) return json({ reply: 'شوي شوي عليّ عيوني، انتظر دقيقة وجرّب مرة ثانية.' }, 429, origin);
    }

    if (path === '/tts') return tts(request, env, origin);

    let body;
    try { body = await request.json(); } catch { return json({ error: 'bad json' }, 400, origin); }

    const messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-10)
      .map(m => ({ role: m.role, content: m.content.slice(0, 1000) }));
    if (!messages.length || messages[messages.length - 1].role !== 'user') return json({ error: 'no message' }, 400, origin);

    const lastUser = messages[messages.length - 1].content;
    const english = body.lang === 'en-US' || !/[\u0600-\u06ff]/.test(lastUser);
    const prompt = [{ role: 'system', content: english ? SYSTEM_EN : SYSTEM_AR }, ...messages];

    for (const model of MODELS) {
      try {
        const out = await env.AI.run(model, { messages: prompt, max_tokens: 220, temperature: 0.6 });
        const reply = clean(out && (out.response ?? out.result?.response));
        if (reply) return json({ reply, speech: reply, response: reply, model }, 200, origin);
      } catch (e) {
        // try next model
      }
    }
    return json({ reply: english
      ? "Sorry, I can't reach my brain right now. Please try again in a moment."
      : 'السموحة عيوني، ما قدرت أرد الحين. جرّب مرة ثانية بعد شوي.' }, 200, origin);
  },
};
