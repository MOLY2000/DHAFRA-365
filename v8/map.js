/* DHAFRA 365 — real map (Leaflet + Esri satellite + OpenStreetMap).
 * Real coordinates for Al Dhafra places (from OpenStreetMap / Nominatim).
 * Demo partner pins use approximate, illustrative locations.
 */
(() => {
  const isAr = () => document.documentElement.lang === 'ar';
  const t = (en, ar) => (isAr() ? ar : en);

  const AREAS = [
    { area: 'Liwa', n: ['Liwa (Mezaira\'a)', 'ليوا (مزيرعة)'], ll: [23.1389, 53.7805], d: ['Liwa Oasis hub, Mezaira\'a Fort and date farms.', 'قلب واحة ليوا، حصن مزيرعة ومزارع النخيل.'] },
    { area: 'Madinat Zayed', n: ['Madinat Zayed', 'مدينة زايد'], ll: [23.652, 53.7047], d: ['Capital of Al Dhafra; home of the Al Dhafra Festival.', 'عاصمة الظفرة، وفيها مهرجان الظفرة.'] },
    { area: 'Dalma', n: ['Dalma Island', 'جزيرة دلما'], ll: [24.4805, 52.3146], d: ['Historic pearling island; reached by ferry.', 'جزيرة تاريخية للغوص على اللؤلؤ، والوصول بالعبّارة.'] },
    { area: 'Al Mirfa', n: ['Al Mirfa', 'المرفأ'], ll: [24.0962, 53.4871], d: ['Coastal town on the Arabian Gulf.', 'مدينة ساحلية على الخليج العربي.'] },
    { area: 'Ruwais', n: ['Ruwais (Al Dhannah)', 'الرويس (الظنّة)'], ll: [24.1121, 52.7426], d: ['Western coastal city.', 'مدينة ساحلية في الغرب.'] }
  ];
  const LANDMARKS = [
    { n: ['Moreeb Dune (Tal Moreeb)', 'تل مرعب'], ll: [22.9805, 53.7866], d: ['One of the world\'s tallest dunes; Liwa festival site.', 'من أعلى الكثبان في العالم، وموقع مهرجان ليوا.'] },
    { n: ['Qasr Al Sarab', 'قصر السراب'], ll: [22.8973, 54.3369], d: ['Desert resort in the Empty Quarter dunes.', 'منتجع صحراوي بين كثبان الربع الخالي.'] },
    { n: ['Sir Bani Yas Island', 'جزيرة صير بني ياس'], ll: [24.3166, 52.5991], d: ['Island wildlife reserve.', 'جزيرة ومحمية للحياة البرية.'] }
  ];

  const gmaps = ll => `https://www.google.com/maps/dir/?api=1&destination=${ll[0]},${ll[1]}`;
  let map, layer, markers = {};

  function load(src, css) {
    return new Promise((res, rej) => {
      const el = document.createElement(css ? 'link' : 'script');
      if (css) { el.rel = 'stylesheet'; el.href = src; } else { el.src = src; }
      el.onload = res; el.onerror = rej; document.head.append(el);
    });
  }

  const pinIcon = (bg, emoji, size = 30) => L.divIcon({
    className: 'dm-pin',
    html: `<span style="background:${bg};width:${size}px;height:${size}px">${emoji}</span>`,
    iconSize: [size, size], iconAnchor: [size / 2, size / 2], popupAnchor: [0, -size / 2]
  });

  function draw() {
    if (!map) return;
    layer.clearLayers(); markers = {};
    AREAS.forEach(a => {
      L.marker(a.ll, { icon: pinIcon('#245c48', '◉', 30), title: a.n[+isAr()], zIndexOffset: 1000 }).addTo(layer)
        .bindTooltip(a.n[+isAr()], { permanent: true, direction: 'top', offset: [0, -14], className: 'dm-label' })
        .bindPopup(`<b>${a.n[+isAr()]}</b><p>${a.d[+isAr()]}</p><button data-area="${a.area}" class="dm-btn">${t('Show experiences here', 'اعرض التجارب هنا')}</button> <a href="${gmaps(a.ll)}" target="_blank" rel="noopener">${t('Directions ↗', 'الاتجاهات ↗')}</a>`);
    });
    LANDMARKS.forEach(m => {
      L.marker(m.ll, { icon: pinIcon('#b48a3c', '★', 26), title: m.n[+isAr()] }).addTo(layer)
        .bindPopup(`<b>${m.n[+isAr()]}</b><p>${m.d[+isAr()]}</p><a href="${gmaps(m.ll)}" target="_blank" rel="noopener">${t('Directions in Google Maps ↗', 'الاتجاهات في خرائط Google ↗')}</a>`);
    });
    (window.DHAFRA_PARTNERS || []).forEach(p => {
      if (!p.ll) return;
      markers[p.id] = L.marker(p.ll, { icon: pinIcon('#d0662f', p.icon, 30), title: p.name[+isAr()] }).addTo(layer)
        .bindPopup(`${p.img ? `<img src="${p.img}" alt="" class="dm-img">` : ''}<b>${p.name[+isAr()]}</b><br><small>${p.type[+isAr()]} · ${t('Potential partner · approximate location', 'شريك محتمل · موقع تقريبي')}</small><p><a href="#partners">${t('Book via DHAFRA 365', 'احجز عبر ظفرة 365')}</a> · <a href="${gmaps(p.ll)}" target="_blank" rel="noopener">${t('Directions ↗', 'الاتجاهات ↗')}</a></p>`, { maxWidth: 260 });
    });
    const RL = window.DHAFRA_RAIL;
    if (RL) Object.entries(RL.RAIL.stations).forEach(([k, st]) => {
      markers['st_' + k] = L.marker(st.ll, { icon: pinIcon('#2b3a67', '🚆', 28), title: st.n[+isAr()], zIndexOffset: 500 }).addTo(layer)
        .bindPopup(`<b>${st.n[+isAr()]}</b><br><small>${t('Etihad Rail passenger station', 'محطة ركاب قطار الاتحاد')}${st.exact ? '' : t(' · approximate pin', ' · موقع تقريبي')}</small><p><a href="#rail">${t('Train times', 'مواعيد القطار')}</a> · <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.q)}" target="_blank" rel="noopener">${t('Open in Google Maps ↗', 'افتح في خرائط Google ↗')}</a> · <a href="${RL.RAIL.book}" target="_blank" rel="noopener">${t('Book ↗', 'احجز ↗')}</a></p>`);
    });
    const legend = document.getElementById('dmLegend');
    if (legend) legend.innerHTML = `<span><i style="background:#245c48"></i>${t('Areas', 'المناطق')}</span><span><i style="background:#b48a3c"></i>${t('Landmarks', 'معالم')}</span><span><i style="background:#d0662f"></i>${t('Local partners (potential)', 'شركاء محليون (محتملون)')}</span><span><i style="background:#2b3a67"></i>${t('Etihad Rail stations', 'محطات قطار الاتحاد')}</span>`;
  }

  window.DHAFRA_MAP = {
    focus(id) {
      const m = markers[id];
      if (!m) return;
      document.getElementById('map').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => { map.flyTo(m.getLatLng(), 11, { duration: 1 }); setTimeout(() => m.openPopup(), 1100); }, 400);
    },
    showAt(ll, html) {
      if (!map) return;
      document.getElementById('map').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => { map.flyTo(ll, 10, { duration: 1 }); setTimeout(() => L.popup({ maxWidth: 260 }).setLatLng(ll).setContent(html).openOn(map), 1100); }, 400);
    },
    showStations() {
      if (!map) return;
      document.getElementById('map').scrollIntoView({ behavior: 'smooth' });
      const ks = Object.keys(markers).filter(k => k.startsWith('st_'));
      setTimeout(() => { map.fitBounds(L.latLngBounds(ks.map(k => markers[k].getLatLng())).pad(0.2)); setTimeout(() => markers['st_liwa'] && markers['st_liwa'].openPopup(), 600); }, 400);
    },
    get map() { return map; },
    redraw: draw
  };

  async function init() {
    const box = document.querySelector('#map .map');
    if (!box) return;
    const svg = box.querySelector('svg');
    if (svg) svg.style.display = 'none';
    const holder = document.createElement('div');
    holder.innerHTML = '<div id="realMap" role="region" aria-label="Map of Al Dhafra"></div><div id="dmLegend" class="dm-legend"></div>';
    box.prepend(holder);
    try {
      await load('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css', true);
      await load('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js');
    } catch (e) {
      if (svg) svg.style.display = '';
      holder.remove();
      return;
    }
    map = L.map('realMap', { scrollWheelZoom: false, zoomControl: true }).setView([23.6, 53.4], 8);
    const sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18, attribution: 'Imagery © Esri, Maxar, Earthstar Geographics'
    });
    const labels = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18 });
    const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '© OpenStreetMap contributors'
    });
    const satGroup = L.layerGroup([sat, labels]).addTo(map);
    L.control.layers({ 'Satellite / قمر صناعي': satGroup, 'Street map / خارطة الطرق': osm }, null, { position: 'topright' }).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
    L.control.scale({ imperial: false }).addTo(map);
    layer = L.layerGroup().addTo(map);
    draw();
    map.fitBounds(L.latLngBounds([...AREAS, ...LANDMARKS].map(x => x.ll)).pad(0.12));
  }

  const css = document.createElement('style');
  css.textContent = `
    .map #realMap svg{width:auto;height:auto}
    #realMap{height:480px;border-radius:12px;z-index:0}
    .dm-pin span{display:flex;align-items:center;justify-content:center;border-radius:50%;border:3px solid #fff;color:#fff;font-size:14px;box-shadow:0 2px 6px rgba(0,0,0,.45)}
    .dm-label{background:rgba(20,45,39,.85);color:#f4e6c5;border:0;font-weight:600;box-shadow:none}
    .dm-label:before{display:none}
    .dm-btn{padding:6px 10px;font-size:13px;margin-top:4px}
    .dm-img{width:240px;height:150px;object-fit:cover;border-radius:8px;margin-bottom:6px;display:block}
    .dm-legend{display:flex;gap:16px;flex-wrap:wrap;padding:8px 4px 0;font-size:14px}
    .dm-legend i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-inline-end:6px;vertical-align:middle}
    .leaflet-popup-content p{margin:6px 0}`;
  document.head.append(css);

  init();
  document.getElementById('lang').addEventListener('click', () => setTimeout(draw, 0));
})();
