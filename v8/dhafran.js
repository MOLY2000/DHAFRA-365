/* DHAFRA 365 V7 — DHAFRAN Natural Emirati Voice
 * Free. Voice priority:
 *   0) Saif — real Emirati-dialect voice from Munsit (Abu Dhabi), served by the DHAFRAN worker
 *   1) Microsoft natural Emirati voice built into Edge (Hamdan, ar-AE)
 *   2) any other natural ar-AE voice, then Gulf Arabic, then any Arabic voice
 * Spoken text is cleaned (no emojis, lists, links) and split into short phrases
 * so the voice sounds conversational and never cuts off mid-answer.
 */
(() => {
  const endpoint = window.DHAFRAN_ENDPOINT || '';
  const welcome = 'هلا والله ومرحبا الساع عيوني! وياك ظفران، ودوري أرابعك طول رحلتك في منطقة الظفرة. قول لي، شو تحب تسوي اليوم؟';
  const GULF = ['ar-ae', 'ar-sa', 'ar-qa', 'ar-kw', 'ar-bh', 'ar-om'];
  const NATURAL = /natural|online|neural|premium|enhanced|wavenet/i;

  const panel = document.createElement('aside');
  panel.id = 'dhafran';
  panel.dir = 'rtl';
  panel.innerHTML = `
    <button id="df-open" aria-expanded="false" aria-controls="df-panel">🎙 تحدث مع ظفران · DHAFRAN</button>
    <div id="df-panel" hidden>
      <header><strong>ظفران | DHAFRAN · صوت إماراتي</strong><button id="df-close" aria-label="إغلاق">×</button></header>
      <div id="df-tip" hidden></div>
      <div id="df-log" role="log" aria-live="polite"></div>
      <div id="df-quick"></div>
      <div id="df-voice">
        <button id="df-mic" type="button" aria-pressed="false">🎙 تكلم</button>
        <button id="df-audio" type="button" aria-pressed="false">🔊 تفعيل الصوت</button>
        <button id="df-replay" type="button">إعادة</button>
        <button id="df-stop" type="button">إيقاف</button>
        <select id="df-voice-pick" aria-label="صوت ظفران" hidden></select>
        <select id="df-lang" aria-label="لغة المحادثة"><option value="ar-AE">العربية الإماراتية</option><option value="en-US">English</option></select>
      </div>
      <div id="df-voice-status" role="status"></div>
      <form id="df-form">
        <input id="df-input" aria-label="سولف ويا ظفران" placeholder="سولف ويا ظفران..." maxlength="1000" required>
        <button>إرسال</button>
      </form>
      <small id="df-status">مساعد ذكي • لا تشارك بيانات شخصية • تأكد من المواعيد من المصادر الرسمية قبل الزيارة. قد يعالج المتصفح صوتك خارج جهازك.</small>
    </div>`;
  document.body.append(panel);

  const el = id => document.getElementById(id);
  const log = el('df-log');
  const history = [];
  const synth = window.speechSynthesis;
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let busy = false, enabled = false, last = welcome, rec = null, listening = false;
  let voices = [], chosen = { ar: null, en: null }, queue = [], speakingToken = 0;
  let emiratiVoice = false, audio = null, audioCache = { text: '', url: '' };

  const status = t => { el('df-voice-status').textContent = t; };
  const norm = l => (l || '').toLowerCase().replace('_', '-');

  function add(role, text) {
    const p = document.createElement('p');
    p.className = role;
    p.dir = 'auto';   // English lines read left-to-right inside the RTL panel
    p.textContent = text;
    log.append(p);
    log.scrollTop = log.scrollHeight;
  }

  /* ---------- voice selection ---------- */
  const FEMALE = /fatima|zariyah|amal|noura|laila|layla|hoda|salma|sana|rana|mouna|iman|amany|reem|aisha|hala|maryam|yasmin|mariam|female/i;
  function score(v) {
    const l = norm(v.lang), n = v.name || '', nat = NATURAL.test(n);
    if (!l.startsWith('ar') || FEMALE.test(n)) return -1;   // Dhafran is one Emirati man
    if (/hamdan/i.test(n)) return 100;
    if (l === 'ar-ae') return nat ? 90 : 70;
    if (GULF.includes(l)) return nat ? 60 : 40;
    return nat ? 35 : 20;
  }
  function enScore(v) {
    const l = norm(v.lang);
    if (!l.startsWith('en')) return -1;
    return (NATURAL.test(v.name) ? 50 : 10) + (l === 'en-gb' || l === 'en-us' ? 5 : 0);
  }
  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices();
    const ar = voices.filter(v => score(v) >= 0).sort((a, b) => score(b) - score(a));
    const en = voices.filter(v => enScore(v) >= 0).sort((a, b) => enScore(b) - enScore(a));
    chosen.ar = ar[0] || null;
    chosen.en = en[0] || null;
    const pick = el('df-voice-pick');
    pick.innerHTML = ar.length
      ? ar.map(v => `<option value="${v.name.replace(/"/g, '&quot;')}">${label(v)}</option>`).join('')
      : '<option value="">لا يوجد صوت عربي في هذا المتصفح</option>';
    if (chosen.ar) pick.value = chosen.ar.name;
    window.DHAFRAN_VOICE = chosen.ar ? chosen.ar.name : '';
    updateTip();
  }
  function label(v) {
    const n = v.name || '';
    if (/hamdan/i.test(n)) return 'حمدان · إماراتي طبيعي';
    if (/fatima/i.test(n)) return 'فاطمة · إماراتية طبيعية';
    return `${n.replace(/^Microsoft |^Google /, '').slice(0, 28)} (${v.lang})`;
  }
  function isNaturalEmirati(v) { return !!v && score(v) >= 90; }
  function updateTip() {
    const tip = el('df-tip');
    if (emiratiVoice || isNaturalEmirati(chosen.ar)) { tip.hidden = true; return; }
    const isEdge = /Edg\//.test(navigator.userAgent);
    const isWindows = /Windows/.test(navigator.userAgent);
    const edgeLink = isWindows && !isEdge
      ? ` <a href="microsoft-edge:${location.href}">افتح المنصة في Edge</a>`
      : '';
    tip.innerHTML = `🔈 للحصول على صوت ظفران الإماراتي الطبيعي (حمدان) افتح المنصة في متصفح <b>Microsoft Edge</b> على الكمبيوتر أو الجوال.${edgeLink}`;
    tip.hidden = false;
  }
  function safeGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch {} }

  /* ---------- text → natural spoken phrases ---------- */
  function toSpeech(text) {
    return text
      .replace(/https?:\/\/\S+/g, '')
      .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '')
      .replace(/[*#`_>|~\[\]]/g, '')
      .replace(/^\s*(?:[-•–]|\d+[.)])\s*/gm, '')
      .replace(/\bAED\b/gi, 'درهم')
      .replace(/(\d+)\s*km\b/gi, '$1 كيلو')
      .replace(/[:：]\s*(?=\n|$)/g, '')
      .replace(/\s*\n+\s*/g, '\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
  }
  function phrases(text) {
    const parts = toSpeech(text).match(/[^.!?؟!؛\n]+[.!?؟!؛]*/g) || [];
    const out = [];
    for (let p of parts) {
      p = p.trim();
      if (!p) continue;
      while (p.length > 180) {               // keep each utterance short
        let cut = p.lastIndexOf('،', 180);
        if (cut < 60) cut = p.lastIndexOf(' ', 180);
        if (cut < 60) cut = 180;
        out.push(p.slice(0, cut + 1).trim());
        p = p.slice(cut + 1).trim();
      }
      if (p) out.push(p);
    }
    return out;
  }

  /* ---------- speaking ---------- */
  function stopSpeaking() {
    speakingToken++;
    queue = [];
    if (synth) synth.cancel();
    if (audio) { audio.pause(); audio = null; }
  }
  function stop() {
    stopSpeaking();
    if (rec) { rec.abort(); rec = null; }
    listening = false;
    el('df-mic').setAttribute('aria-pressed', 'false');
    el('df-mic').textContent = '🎙 تكلم';
  }
  /* Saif — real Emirati-dialect voice (Munsit, Abu Dhabi) via the DHAFRAN worker */
  async function speakEmirati(text, token) {
    const clean = phrases(text).join(' ');
    let url = audioCache.text === clean ? audioCache.url : '';
    if (!url) {
      status('ظفران يجهّز صوته…');
      const r = await fetch(endpoint.replace(/\/$/, '') + '/tts', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: clean })
      });
      if (!r.ok) throw Error('tts ' + r.status);
      const blob = await r.blob();
      if (!blob.size) throw Error('empty audio');
      if (audioCache.url) URL.revokeObjectURL(audioCache.url);
      url = URL.createObjectURL(blob);
      audioCache = { text: clean, url };
    }
    if (token !== speakingToken) return;
    audio = new Audio(url);
    audio.onended = () => status('');
    audio.onplaying = () => { const S = (window.DHAFRA_STATS = window.DHAFRA_STATS || {}); S.saifPlays = (S.saifPlays || 0) + 1; };
    status('ظفران يتكلم… 🇦🇪');
    await audio.play();
  }

  function speak(text) {
    const arabic = /[\u0600-\u06ff]/.test(text);
    if (arabic && emiratiVoice && endpoint) {
      stopSpeaking();
      const token = speakingToken;
      speakEmirati(text, token).catch(() => { if (token === speakingToken) speakBrowser(text); });
      return;
    }
    speakBrowser(text);
  }

  function speakBrowser(text) {
    if (!synth || !window.SpeechSynthesisUtterance) { status('الصوت غير مدعوم في هذا المتصفح.'); return; }
    stopSpeaking();
    const arabic = /[\u0600-\u06ff]/.test(text);
    const voice = arabic ? chosen.ar : chosen.en;
    if (!voice) { status(arabic ? 'لا يوجد صوت عربي في هذا المتصفح — جرّب Microsoft Edge.' : 'No English voice available.'); return; }
    const natural = NATURAL.test(voice.name) || score(voice) >= 90;
    const token = speakingToken;
    queue = phrases(text);
    const next = () => {
      if (token !== speakingToken) return;
      const chunk = queue.shift();
      if (!chunk) { status(''); return; }
      const u = new SpeechSynthesisUtterance(chunk);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = natural ? 1.0 : 0.95;
      u.pitch = 1.0;
      u.onend = () => setTimeout(next, 120);   // short natural pause between phrases
      u.onerror = e => { if (token === speakingToken && e.error !== 'interrupted' && e.error !== 'canceled') status('تعذر تشغيل الصوت. جرّب إعادة الاستماع.'); };
      synth.speak(u);
    };
    status(isNaturalEmirati(voice) ? 'ظفران يتكلم… 🇦🇪' : 'ظفران يتكلم… (صوت الجهاز)');
    next();
  }

  /* ---------- chat ---------- */
  async function ask(q) {
    if (busy || !q.trim()) return;
    stop();
    add('user', q);
    busy = true;
    el('df-form').querySelector('button').disabled = true;
    status('ظفران يفكر…');
    history.push({ role: 'user', content: q });
    { const S = (window.DHAFRA_STATS = window.DHAFRA_STATS || {}); S.chatTurns = (S.chatTurns || 0) + 1; }
    try {
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-10), lang: el('df-lang').value, client: 'v7' })
      });
      if (!r.ok) throw Error(r.status);
      const d = await r.json();
      const reply = typeof d.reply === 'string' ? d.reply.trim() : '';
      if (!reply) throw Error('empty');
      history.push({ role: 'assistant', content: reply });
      last = reply;
      add('assistant', reply);
      status('');
      if (enabled && !el('df-panel').hidden) speak(d.speech || reply);
    } catch {
      history.pop();
      add('assistant', 'السموحة، ما قدرت أتصل بالخدمة الحين. جرّب مرة ثانية.');
      status('تعذر الاتصال');
    } finally {
      busy = false;
      el('df-form').querySelector('button').disabled = false;
    }
  }

  /* ---------- UI wiring ---------- */
  add('assistant', welcome);
  function toggle(open) {
    el('df-panel').hidden = !open;
    el('df-open').setAttribute('aria-expanded', String(open));
    if (open) { loadVoices(); el('df-input').focus(); } else stop();
  }
  el('df-open').onclick = () => toggle(el('df-panel').hidden);
  el('df-close').onclick = () => toggle(false);
  el('df-audio').onclick = () => {
    enabled = !enabled;
    el('df-audio').setAttribute('aria-pressed', String(enabled));
    el('df-audio').textContent = enabled ? '🔊 الصوت مفعّل' : '🔊 تفعيل الصوت';
    if (enabled) speak(last); else stop();
  };
  el('df-replay').onclick = () => speak(last);
  el('df-stop').onclick = () => { stop(); status('تم إيقاف الصوت'); };
  el('df-voice-pick').onchange = e => {
    chosen.ar = voices.find(v => v.name === e.target.value) || chosen.ar;
    safeSet('dhafranVoice', chosen.ar ? chosen.ar.name : '');
    window.DHAFRAN_VOICE = chosen.ar ? chosen.ar.name : '';
    updateTip();
    speak('هلا عيوني، هذا صوتي الجديد. شو رايك؟');
  };

  el('df-mic').onclick = () => {
    if (busy) return;
    if (listening) { stop(); return; }
    if (!Recognition) { status('التعرف الصوتي غير مدعوم هنا. استخدم Chrome أو Edge، أو اكتب سؤالك.'); return; }
    stop();
    const r = new Recognition();
    rec = r;
    r.lang = el('df-lang').value;
    r.interimResults = true;
    r.continuous = false;
    r.onstart = () => {
      if (rec !== r) return;
      listening = true;
      el('df-mic').setAttribute('aria-pressed', 'true');
      el('df-mic').textContent = '■ إيقاف';
      status('أسمعك عيوني… تكلم براحتك');
    };
    r.onresult = e => {
      if (rec !== r) return;
      const res = e.results[e.results.length - 1];
      el('df-input').value = res[0].transcript.slice(0, 1000);
      if (res.isFinal) {
        if (enabled) {                         // voice conversation mode: send right away
          const q = el('df-input').value;
          el('df-input').value = '';
          rec = null;
          setTimeout(() => ask(q), 150);
        } else {
          status('راجع النص واضغط إرسال — أو فعّل الصوت للمحادثة الصوتية المباشرة.');
        }
      }
    };
    r.onerror = e => { if (rec === r) status('تعذر التعرف على الصوت: ' + e.error); };
    r.onend = () => {
      listening = false;
      el('df-mic').setAttribute('aria-pressed', 'false');
      el('df-mic').textContent = '🎙 تكلم';
      if (rec === r) rec = null;
    };
    try { r.start(); } catch { rec = null; status('تعذر بدء الميكروفون.'); }
  };

  el('df-form').onsubmit = e => {
    e.preventDefault();
    if (busy) return;
    const q = el('df-input').value;
    el('df-input').value = '';
    ask(q);
  };
  ['رتب لي يوم في ليوا بميزانية 300 درهم', 'وين ألقى منتجات محلية؟', 'كيف أترك بصمتي في الظفرة؟'].forEach(q => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = q;
    b.onclick = () => ask(q);
    el('df-quick').append(b);
  });

  if (endpoint) {
    fetch(endpoint).then(r => r.json()).then(d => { emiratiVoice = !!d.tts; updateTip(); }).catch(() => {});
  }

  if (synth) {
    loadVoices();
    synth.addEventListener ? synth.addEventListener('voiceschanged', loadVoices) : (synth.onvoiceschanged = loadVoices);
  }
})();
