/* SWR · shared UI: language, nav, bag, size helper, product art, cards, footer, motion */
(function () {
  const S = window.SWR;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- language ---------- */
  let lang = 'en'; try { lang = localStorage.getItem('swr-lang') === 'ar' ? 'ar' : 'en'; } catch (e) {}
  const AR = lang === 'ar';
  document.documentElement.lang = lang; document.documentElement.dir = AR ? 'rtl' : 'ltr';
  // [english, arabic]
  const T = {
    shop: ['Shop', 'تسوّق'], newin: ['New in', 'الجديد'], sizeguide: ['Size guide', 'دليل القياسات'], store: ['The store', 'المحل'], home: ['Home', 'الرئيسية'],
    shopAll: ['Shop all', 'تسوّق الكل'], bag: ['Your bag', 'شنطتك'], menu: ['Menu', 'القائمة'], close: ['Close', 'سكّر'],
    empty: ['Your bag is empty', 'شنطتك فاضية'], emptyP: ['Pick something you like from the shop.', 'نقّي شي بيعجبك من المحل.'], goShop: ['Go to the shop', 'روح عالمحل'],
    subtotal: ['Subtotal', 'المجموع'], feeLater: ['Delivery is added at checkout', 'التوصيل بينزاد عند الطلب'], checkout: ['Checkout', 'كمّل الطلب'], remove: ['Remove', 'شيل'],
    size: ['Size', 'القياس'], colour: ['Colour', 'اللون'], colours: n => [`${n} colours`, `${n} ألوان`],
    soon: ['Photo soon', 'الصورة قريباً'], tagNew: ['New', 'جديد'],
    added: ['Added to your bag', 'انزادت عالشنطة'], pickSize: ['Pick your size first', 'نقّي قياسك أوّل'],
    findSize: ['Find my size', 'لاقي قياسي'], findSizeT: ['Find your size', 'لاقي قياسك'], findSizeP: ['Tell us a few things. We’ll tell you what to order.', 'قلّنا كم شغلة، ومنقلّك شو تطلب.'],
    buying: ['What are you buying?', 'شو بدّك تشتري؟'], tTops: ['Tops & jackets', 'كنزات وجاكيتات'], tBottoms: ['Jeans & pants', 'جينز وبناطيل'], tShoes: ['Sneakers', 'سنيكرز'],
    height: ['Height (cm)', 'الطول (سم)'], weight: ['Weight (kg)', 'الوزن (كغ)'], foot: ['Foot length (cm)', 'طول الإجر (سم)'],
    footHow: ['Stand on paper, mark your heel and longest toe, and measure.', 'وقاف على ورقة، علّم الكعب وأطول إصبع، وقيس.'],
    howFit: ['How do you like it?', 'كيف بتحبّه؟'], fitClose: ['Fitted', 'ضيّق'], fitTrue: ['Regular', 'عادي'], fitBig: ['Oversized', 'واسع'],
    showSize: ['Show my size', 'فرجيني قياسي'], order: ['Order', 'اطلب'], enterHW: ['Enter your height and weight', 'حطّ طولك ووزنك'], enterFoot: ['Enter your foot length', 'حطّ طول إجرك'],
    noteUp: ['One size up for a relaxed, oversized look.', 'قياس أكبر للوك الواسع.'], noteDown: ['One size down for a closer fit.', 'قياس أصغر لقصّة أضيق.'], noteTrue: ['This is the size most men your height and weight wear.', 'هيدا القياس يلّي بيلبسه أغلب الشباب بطولك ووزنك.'],
    tall: ['You’re tall: ask us about the longest length.', 'إنت طويل: اسألنا عن أطول طول.'], shortL: ['Wide legs stack nicely over the sneaker.', 'الرجل الواسعة بتقعد حلو فوق السنيكرز.'], stdL: ['Standard length is right for you.', 'الطول العادي مناسب إلك.'],
    shoeNote: ['Between sizes? Go half a size up for sneakers.', 'بين قياسين؟ خود الأكبر بالسنيكرز.'],
    guideOnly: ['A guide, not a promise. Not sure? Message us your height and weight.', 'هيدا دليل مش وعد. مش متأكد؟ ابعتلنا طولك ووزنك.'],
    you: ['YOU', 'إلك'], wa: ['WhatsApp', 'واتساب'], waUs: ['WhatsApp us', 'راسلنا عالواتساب'],
    fShop: ['Shop', 'المحل'], fOrder: ['Order', 'الطلب'], fBrowse: ['Browse', 'تصفّح'], fFollow: ['Follow', 'تابعنا'], directions: ['Get directions', 'الاتجاهات'],
    address: ['Dana’s intersection, Tarik El Jdideh, Beirut', 'تقاطع دنا، طريق الجديدة، بيروت'], addrShort: ['Tarik El Jdideh, Beirut', 'طريق الجديدة، بيروت'],
    delivery: ['Delivery all over Lebanon', 'توصيل لكل لبنان'], slogan: ['The difference between style and fashion is SWR.', 'الفرق بين الستايل والموضة هو SWR.'],
    staff: ['Staff', 'الموظفين'], view: ['View', 'شوف'], quick: ['Quick add', 'زيد بسرعة'], waHi: ['Hi SWR!', 'مرحبا SWR!']
  };
  const t = (k, ...a) => { const v = T[k]; if (!v) return k; const r = typeof v === 'function' ? v(...a) : v; return r[AR ? 1 : 0]; };
  const tr = (en, ar) => AR && ar ? ar : en;                     // inline pair
  const nm = p => tr(p.name, p.ar), cn = c => tr(c.name, c.ar), dsc = p => tr(p.desc, p.desc_ar), dts = p => AR && p.details_ar && p.details_ar.length ? p.details_ar : p.details;
  const catName = id => { const c = S.CATS.find(x => x.id === id); return c ? tr(c.name, c.ar) : ''; };
  const bidi = s => `<bdi dir="ltr">${s}</bdi>`;
  const money = n => bidi(S.money(n));
  const wa = msg => `https://wa.me/${S.settings().wa}?text=${encodeURIComponent(msg)}`;
  function i18n(root = document) {
    if (!AR) return;
    $$('[data-i]', root).forEach(el => { const v = T[el.dataset.i]; if (v) el.innerHTML = v[1]; });
    $$('[data-ar]', root).forEach(el => { el.innerHTML = el.dataset.ar; });
    $$('[data-ip]', root).forEach(el => { const v = T[el.dataset.ip]; if (v) el.placeholder = v[1]; });
  }
  function addT(obj) { Object.assign(T, obj); }

  /* ---------- icons ---------- */
  const I = {
    arrow: `<svg class="ico ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    x: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    bag: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
    plus: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    wa: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>`,
    ruler: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/></svg>`,
    burger: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9h16M4 15h16"/></svg>`
  };

  /* ---------- product art: drawn placeholders until the real photos arrive ---------- */
  let gid = 0;
  const lum = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11); };
  const SHAPES = {
    tee: { body: 'M64 26C76 36 124 36 136 26L184 48 170 92 148 84V226H52V84L30 92 16 48Z', fr: 'M64 26C76 46 124 46 136 26', bk: 'M66 26C80 32 120 32 134 26', lines: ['M52 216H148'] },
    knit: { body: 'M66 22C78 32 122 32 134 22L164 32Q182 40 186 72L196 198 170 202 156 98V224H44V98L30 202 4 198 14 72Q18 40 36 32Z', fr: 'M66 22C78 42 122 42 134 22', bk: 'M68 22C80 28 120 28 132 22',
      lines: ['M44 210H156', 'M10 186 34 189', 'M190 186 166 189', 'M62 60V206', 'M80 56V206', 'M100 56V206', 'M120 56V206', 'M138 60V206'] },
    polo: { body: 'M70 20C82 26 118 26 130 20L164 30Q182 38 186 70L196 196 170 200 156 96V224H44V96L30 200 4 196 14 70Q18 38 36 30Z', fr: 'M70 20 100 44 130 20M70 20 62 40 92 44M130 20 138 40 108 44M100 44V96M96 60h8M96 78h8', bk: 'M70 20C82 30 118 30 130 20',
      lines: ['M44 210H156', 'M10 184 34 187', 'M190 184 166 187', 'M64 106V206', 'M82 104V206', 'M118 104V206', 'M136 106V206'] },
    hoodie: { back: 'M64 28C56 -2 144 -2 136 28Z', body: 'M64 26C76 34 124 34 136 26L166 34Q184 42 188 74L196 200 170 204 156 100V226H44V100L30 204 4 200 12 74Q16 42 34 34Z', fr: 'M64 26C70 50 130 50 136 26M88 40V70M112 40V68M62 150H138L148 200H52Z', bk: 'M64 26C76 40 124 40 136 26',
      lines: ['M44 212H156', 'M10 188 34 191', 'M190 188 166 191'] },
    jacket: { body: 'M70 18 100 30 130 18 166 30Q184 38 188 72L196 202 170 206 156 100V226H44V100L30 206 4 202 12 72Q16 38 34 30Z', fr: 'M70 18 92 70 100 30 108 70 130 18M100 30V226M58 160H84M116 160H142', bk: 'M70 18C82 30 118 30 130 18M100 40V220',
      lines: ['M44 214H156', 'M10 190 34 193', 'M190 190 166 193'] },
    puffer: { body: 'M72 10H128L130 26 168 34Q188 42 192 76L198 200 170 206 158 104V228H42V104L30 206 2 200 8 76Q12 42 32 34L70 26Z', fr: 'M100 12V228M72 26H128', bk: 'M72 26H128',
      lines: ['M42 64Q100 74 158 64', 'M42 104Q100 114 158 104', 'M42 144Q100 154 158 144', 'M42 184Q100 194 158 184', 'M14 92 36 96', 'M190 92 164 96', 'M10 140 32 144', 'M194 140 168 144'] },
    set: { body: 'M68 6 100 16 132 6 162 16Q178 24 182 50L188 118 166 120 156 62V120H44V62L34 120 12 118 18 50Q22 24 38 16Z M48 128H152L160 238H112L100 160 88 238H40Z', fr: 'M100 16V120M68 6 86 40 100 16 114 40 132 6M48 140H152', bk: 'M68 6C82 16 118 16 132 6M48 140H152',
      lines: ['M44 112H156'] },
    pants: { body: 'M50 8H150L162 236H112L100 72 88 236H38Z', fr: 'M50 24H150M100 24V64M76 26 72 120M124 26 128 120', bk: 'M50 24H150M62 40H90M110 40H138', lines: ['M40 226H86M114 226H160'] },
    jeans: { body: 'M50 8H150L166 236H114L100 74 86 236H34Z', fr: 'M50 24H150M100 24V66M56 26C60 46 74 50 88 48M144 26C140 46 126 50 112 48', bk: 'M50 24H150M60 50H92V78L76 86 60 78ZM108 50H140V78L124 86 108 78Z', lines: ['M36 224H86M114 224H164'] },
    cargo: { body: 'M50 8H150L162 236H112L100 72 88 236H38Z', fr: 'M50 24H150M100 24V64M40 120H66V160H40ZM134 120H160V160H134ZM40 128H66M134 128H160', bk: 'M50 24H150M40 120H66V160H40ZM134 120H160V160H134Z', lines: ['M40 226H86M114 226H160'] },
    shoe: { body: 'M18 156C16 128 34 104 58 98 72 110 92 112 106 104L122 94C142 116 168 126 186 132 198 136 198 150 196 160Z', fr: 'M70 104 84 128M84 100 98 124M98 96 112 120M40 134C80 128 130 134 186 148', bk: 'M40 134C80 128 130 134 186 148', sole: 'M14 154H198L196 170Q196 176 188 176H22Q14 176 14 168Z', lines: [] }
  };
  function art(kind, hex, view = 'front') {
    const s = SHAPES[kind] || SHAPES.tee, id = 'a' + (++gid), light = lum(hex) > 140;
    const ln = light ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.13)', dt = light ? 'rgba(0,0,0,.24)' : 'rgba(255,255,255,.2)';
    const vb = view === 'detail' ? (kind === 'shoe' ? '40 80 110 92' : kind === 'pants' || kind === 'jeans' || kind === 'cargo' ? '34 0 132 130' : '40 0 120 130') : (kind === 'shoe' ? '0 60 210 140' : '-6 -6 212 248');
    const flip = view === 'back' && kind === 'shoe' ? ' transform="matrix(-1 0 0 1 212 0)"' : '';
    const det = view === 'back' ? s.bk : s.fr;
    return `<svg class="art" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>
      <linearGradient id="${id}h" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient>
      <linearGradient id="${id}v" y1="0" y2="1" x1="0" x2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>
      <g${flip}>${s.back ? `<path d="${s.back}" fill="${hex}"/><path d="${s.back}" fill="#000" opacity=".22"/>` : ''}
      <path d="${s.body}" fill="${hex}"/>
      ${s.sole ? `<path d="${s.sole}" fill="${light ? '#d8d6d0' : '#f1f0eb'}"/><path d="M14 168H198" stroke="rgba(0,0,0,.18)" stroke-width="2"/>` : ''}
      <path d="${s.body}" fill="url(#${id}h)"/><path d="${s.body}" fill="url(#${id}v)"/>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">${s.lines.map(l => `<path d="${l}" stroke="${ln}" stroke-width="2"/>`).join('')}
      ${det ? `<path d="${det}" stroke="${dt}" stroke-width="2.6"/>` : ''}</g></g></svg>`;
  }
  // a photo if the colour has one, otherwise the drawing
  function media(p, col, k = 0, view) {
    col = col || p.colors[0];
    if (col.imgs && col.imgs[k]) return `<img src="${esc(col.imgs[k])}" alt="${esc(nm(p))}, ${esc(cn(col))}" loading="lazy">`;
    return `<div class="ph">${art(p.art, col.hex, view || ['front', 'back', 'detail'][k] || 'front')}</div>`;
  }
  const hasPhoto = p => p.colors.some(c => c.imgs && c.imgs.length);

  /* ---------- product card ---------- */
  function card(p, i = 0) {
    const col = p.colors[0], two = (col.imgs && col.imgs[1]) || !col.imgs.length;
    return `<a class="pc rv" href="product/index.html?id=${encodeURIComponent(p.id)}" data-cur style="--i:${i % 4}">
      <div class="im">${media(p, col, 0)}${two ? `<div class="b">${media(p, col, 1)}</div>` : ''}
        ${p.tag ? `<span class="tg">${esc(t('tagNew'))}</span>` : ''}${col.imgs && col.imgs.length ? '' : `<span class="soon">${t('soon')}</span>`}
        <button class="qa" type="button" data-quick="${esc(p.id)}" aria-label="${esc(t('quick'))}">${I.plus}</button></div>
      <div class="nm"><span>${esc(nm(p))}</span><b>${p.old ? `<s>${money(p.old)}</s> ` : ''}${money(p.price)}</b></div>
      <div class="sw">${p.colors.slice(0, 5).map(c => `<i style="background:${c.hex}" title="${esc(cn(c))}"></i>`).join('')}<span>${p.colors.length > 1 ? t('colours', p.colors.length) : esc(cn(p.colors[0]))}</span></div></a>`;
  }

  /* ---------- chrome ---------- */
  function chrome(active) {
    const st = S.settings();
    const links = [['shop/index.html', 'shop', 'shop'], ['index.html#new', 'newin', 'new'], ['#size', 'sizeguide', 'size'], ['index.html#store', 'store', 'store']];
    const ann = tr(st.announce, st.announce_ar).split(' · ');
    document.body.insertAdjacentHTML('afterbegin', `
<div class="pt" id="pt" aria-hidden="true"><b>SWR</b></div>
<div class="ann" id="ann"><div class="ann-in">${ann.concat(ann).map(a => `<span>${esc(a)}</span>`).join('')}</div></div>
<header class="nav ${active === 'home' ? 'over' : ''}" id="nav">
  <nav class="lk" aria-label="Main">${links.map(l => `<a href="${l[0]}" ${l[2] === 'size' ? 'data-size' : ''} class="${l[2] === active ? 'on' : ''}">${t(l[1])}</a>`).join('')}</nav>
  <a class="mark" href="index.html" aria-label="SWR Men's Wear"><b>SWR</b><small>MEN'S WEAR</small></a>
  <div class="r">
    <button class="ib lng" type="button" id="lngB">${AR ? 'EN' : 'عربي'}</button>
    <button class="ib" type="button" id="bagB" aria-label="${esc(t('bag'))}">${I.bag}<span class="n" id="bagN">0</span></button>
    <button class="ib burger" type="button" id="menuB" aria-label="${esc(t('menu'))}">${I.burger}</button>
  </div>
</header>
<nav class="mnav" id="mnav" aria-label="${esc(t('menu'))}">
  <button class="x" type="button" data-close-menu aria-label="${esc(t('close'))}">${I.x}</button>
  <div class="mn-l"><a href="index.html"><i>01</i>${t('home')}</a><a href="shop/index.html"><i>02</i>${t('shopAll')}</a><a href="index.html#new"><i>03</i>${t('newin')}</a><a href="#size" data-size><i>04</i>${t('sizeguide')}</a><a href="index.html#store"><i>05</i>${t('store')}</a></div>
  <div class="mn-b"><a class="btn w full" href="${wa(t('waHi'))}" target="_blank" rel="noopener">${I.wa}<span>${t('waUs')}</span></a><span>${t('addrShort')} · ${bidi(esc(st.phone))}</span></div>
</nav>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="bag" aria-label="${esc(t('bag'))}">
  <div class="dh"><h3>${t('bag')} <span id="bagC"></span></h3><button class="x" type="button" data-close aria-label="${esc(t('close'))}">${I.x}</button></div>
  <div class="db" id="bagBody"></div><div class="df" id="bagFoot"></div>
</aside>
<div class="modal" id="size" role="dialog" aria-modal="true" aria-labelledby="szT">
  <div class="mh"><div><h3 id="szT">${t('findSizeT')}</h3><p>${t('findSizeP')}</p></div><button class="x" type="button" data-close aria-label="${esc(t('close'))}">${I.x}</button></div>
  <div class="fld"><label>${t('buying')}</label><div class="seg" id="szType"><button type="button" data-v="tops" class="on">${t('tTops')}</button><button type="button" data-v="bottoms">${t('tBottoms')}</button><button type="button" data-v="shoes">${t('tShoes')}</button></div></div>
  <div class="g2" id="szHW"><div class="fld"><label for="szH">${t('height')}</label><input class="inp" id="szH" type="number" inputmode="numeric" min="140" max="215" placeholder="178"></div>
    <div class="fld"><label for="szW">${t('weight')}</label><input class="inp" id="szW" type="number" inputmode="numeric" min="40" max="160" placeholder="75"></div></div>
  <div class="fld" id="szFt" hidden><label for="szF">${t('foot')}</label><input class="inp" id="szF" type="number" inputmode="decimal" step="0.5" min="22" max="32" placeholder="27"><span class="hint">${t('footHow')}</span></div>
  <div class="fld" id="szFitW"><label>${t('howFit')}</label><div class="seg" id="szFit"><button type="button" data-v="-1">${t('fitClose')}</button><button type="button" data-v="0" class="on">${t('fitTrue')}</button><button type="button" data-v="1">${t('fitBig')}</button></div></div>
  <button class="btn full" type="button" id="szGo">${t('showSize')}${I.arrow}</button>
  <div class="sres" id="szRes"></div>
</div>
<div class="toast" id="toast" role="status"></div>
<div class="cur" id="cur" aria-hidden="true"><span>${t('view')}</span></div>`);
    const foot = $('footer[data-foot]'); if (foot) foot.outerHTML = footer();

    const nav = $('#nav');
    const onS = () => { nav.classList.toggle('solid', active !== 'home' || scrollY > (window.SWR_OVER || innerHeight) - 80); nav.classList.toggle('up', scrollY > 120 && scrollY > lastY && !$('.mnav.on')); lastY = scrollY; };
    let lastY = 0; addEventListener('scroll', onS, { passive: true }); onS();
    UI.navCheck = onS;
    $('#lngB').onclick = () => { try { localStorage.setItem('swr-lang', AR ? 'en' : 'ar'); } catch (e) {} location.reload(); };
    $('#bagB').onclick = () => open('bag');
    $('#menuB').onclick = () => { $('#mnav').classList.add('on'); lock(true); };
    $$('[data-close-menu], #mnav a').forEach(a => a.addEventListener('click', () => { $('#mnav').classList.remove('on'); lock(false); }));
    document.addEventListener('click', e => {
      const sz = e.target.closest('[data-size]'); if (sz) { e.preventDefault(); sizeOpen(sz.dataset.size); return; }
      const q = e.target.closest('[data-quick]'); if (q) { e.preventDefault(); e.stopPropagation(); quickAdd(q.dataset.quick, q); return; }
      if (e.target.closest('[data-close]') || e.target.id === 'scrim') closeAll();
    });
    addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); $('#mnav').classList.remove('on'); } });
    document.addEventListener('cart', () => renderBag()); renderBag(true);
    sizeSetup(); transitions(); cursor(); magnets();
    if (location.hash === '#size') setTimeout(() => sizeOpen(), 400);
  }
  function footer() {
    const st = S.settings();
    return `<footer class="foot"><div class="wrap">
      <div class="fcols">
        <div><span class="k">${t('fShop')}</span><p>${t('address')}</p><a href="https://maps.app.goo.gl/45cSX1Lsyk16ziJx5" target="_blank" rel="noopener">${t('directions')}</a></div>
        <div><span class="k">${t('fOrder')}</span><a href="${wa(t('waHi'))}" target="_blank" rel="noopener">${t('wa')} ${bidi(esc(st.phone))}</a><p>${t('delivery')}</p></div>
        <div><span class="k">${t('fBrowse')}</span><a href="shop/index.html">${t('shopAll')}</a><a href="#size" data-size>${t('sizeguide')}</a></div>
        <div><span class="k">${t('fFollow')}</span><a href="https://www.instagram.com/swr_.official_/" target="_blank" rel="noopener">Instagram ${bidi('@swr_.official_')}</a><a href="https://www.facebook.com/search/top?q=SWR%20men%27s%20wear" target="_blank" rel="noopener">Facebook</a></div>
      </div>
      <div class="huge" aria-hidden="true">SWR</div>
      <div class="base"><span>© 2026 SWR Men’s Wear · ${t('slogan')}</span><span><a href="admin/index.html">${t('staff')}</a> · Demo by <a href="https://www.instagram.com/yallawebsite.lb" target="_blank" rel="noopener">Yalla Website</a></span></div>
    </div></footer>`;
  }

  /* ---------- open / close ---------- */
  function lock(on) { document.documentElement.classList.toggle('lock', on); }
  function open(id) { closeAll(); $('#' + id).classList.add('on'); $('#scrim').classList.add('on'); lock(true); }
  function closeAll() { $$('.drawer.on,.modal.on').forEach(m => m.classList.remove('on')); const sc = $('#scrim'); if (sc) sc.classList.remove('on'); if (!$('.mnav.on')) lock(false); document.dispatchEvent(new CustomEvent('closeall')); }
  let tt; function toast(msg) { const el = $('#toast'); el.innerHTML = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M20 6 9 17l-5-5"/></svg><span></span>`; el.lastChild.textContent = msg; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2300); }

  /* ---------- bag ---------- */
  function renderBag(silent) {
    const n = S.count(), nEl = $('#bagN'); nEl.textContent = n; nEl.classList.toggle('on', n > 0); $('#bagC').textContent = n ? `(${n})` : '';
    if (!silent) { const b = $('#bagB'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
    const lines = S.lines(), body = $('#bagBody'), foot = $('#bagFoot');
    if (!lines.length) { body.innerHTML = `<div class="empty"><div class="eart">${art('tee', '#D9D4CA')}</div><b>${t('empty')}</b><p>${t('emptyP')}</p></div>`; foot.innerHTML = `<a class="btn full" href="shop/index.html">${t('goShop')}${I.arrow}</a>`; return; }
    body.innerHTML = lines.map((l, i) => `<div class="line"><a class="th" href="product/index.html?id=${encodeURIComponent(l.id)}">${media(l.p, l.col, 0)}</a><div><div class="t">${esc(nm(l.p))}</div><div class="m">${esc(cn(l.col))} · ${t('size')} ${bidi(esc(l.size))}</div>
      <div class="q"><button type="button" data-q="${i}" data-d="-1" aria-label="-">−</button><span>${l.qty}</span><button type="button" data-q="${i}" data-d="1" aria-label="+">+</button></div></div>
      <div class="e"><div class="pr">${money(l.price * l.qty)}</div><button type="button" class="rm" data-rm="${i}">${t('remove')}</button></div></div>`).join('');
    const st = S.settings(), sub = S.subtotal(), left = st.freeOver - sub;
    foot.innerHTML = `${st.freeOver ? `<div class="free"><span>${left > 0 ? (AR ? `زيد ${S.money(left)} وبيصير التوصيل مجاني` : `Add ${S.money(left)} more for free delivery`) : (AR ? 'التوصيل مجاني على هالطلب' : 'Free delivery on this order')}</span><i style="--p:${Math.min(1, sub / st.freeOver)}"></i></div>` : ''}
      <div class="row"><span>${t('subtotal')}</span><b>${money(sub)}</b></div><p class="sm">${t('feeLater')}</p><a class="btn full" href="checkout/index.html">${t('checkout')}${I.arrow}</a>`;
    $$('[data-q]', body).forEach(b => b.onclick = () => { const c = S.cart(), it = c[+b.dataset.q]; it.qty = Math.max(1, Math.min(10, it.qty + +b.dataset.d)); S.saveCart(c); });
    $$('[data-rm]', body).forEach(b => b.onclick = () => { const c = S.cart(); c.splice(+b.dataset.rm, 1); S.saveCart(c); });
  }
  // the picked piece flies into the bag icon
  function fly(from) {
    if (!from || reduce) return;
    const a = from.getBoundingClientRect(), b = $('#bagB').getBoundingClientRect();
    const g = from.cloneNode(true); g.className = 'flyer'; Object.assign(g.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
    document.body.appendChild(g);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    g.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .5}px,${dy - 60}px) scale(.45)`, opacity: 1, offset: .6 }, { transform: `translate(${dx}px,${dy}px) scale(.06)`, opacity: .2 }],
      { duration: 800, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => g.remove();
  }
  function quickAdd(id, btn) {
    const p = S.get(id); if (!p) return;
    const rec = myRec(p.sizeType), size = rec && p.sizes.includes(rec) && !p.soldOut.includes(rec) ? rec : null;
    if (!size) { location.href = 'product/index.html?id=' + encodeURIComponent(id); return; }
    S.add({ id: p.id, color: p.colors[0].name, size, qty: 1 }); fly(btn.closest('.im')); toast(`${t('added')} · ${nm(p)} · ${size}`);
  }

  /* ---------- size helper ---------- */
  const TOPS = S.SIZES.tops, BOTS = S.SIZES.bottoms, SHOES = S.SIZES.shoes;
  let szType = 'tops', szFit = 0;
  function me() { try { return JSON.parse(localStorage.getItem('swr-me') || 'null') || {}; } catch (e) { return {}; } }
  function recommend(type, m, fitAdj = 0) {
    const h = m.h, w = m.w;
    if (type === 'shoes') {
      if (!(m.f >= 22 && m.f <= 32)) return null;
      const eu = Math.round((m.f + 1.5) * 1.5), i = Math.max(0, Math.min(SHOES.length - 1, SHOES.indexOf(String(Math.max(40, Math.min(45, eu))))));
      return { size: SHOES[i], note: t('shoeNote') };
    }
    if (!(h >= 140 && h <= 215 && w >= 40 && w <= 160)) return null;
    if (type === 'bottoms') {
      const cuts = [58, 63, 68, 74, 80, 86, 95];
      let i = cuts.findIndex(c => w < c); if (i < 0) i = BOTS.length - 1;
      i = Math.max(0, Math.min(BOTS.length - 1, i + fitAdj));
      return { size: BOTS[i], note: h >= 186 ? t('tall') : h <= 166 ? t('shortL') : t('stdL') };
    }
    const cuts = [62, 72, 83, 95];
    let i = cuts.findIndex(c => w < c); if (i < 0) i = 4;
    if (h >= 186 && i < 2) i++; if (h >= 193 && i < 3) i++;
    if (h <= 165 && i > 0 && w < cuts[i - 1] + 4) i--;
    i = Math.max(0, Math.min(4, i + fitAdj));
    return { size: TOPS[i], note: fitAdj > 0 ? t('noteUp') : fitAdj < 0 ? t('noteDown') : t('noteTrue') };
  }
  const myRec = type => { const r = recommend(type, me(), 0); return r && r.size; };
  const CH = {
    tops: [['', AR ? 'الطول (سم)' : 'Height (cm)', AR ? 'الوزن (كغ)' : 'Weight (kg)'], ['S', '160–172', '50–62'], ['M', '168–180', '62–72'], ['L', '174–186', '72–83'], ['XL', '178–192', '83–95'], ['XXL', '180+', '95+']],
    bottoms: [[AR ? 'الخصر' : 'Waist', AR ? 'الوزن (كغ)' : 'Weight (kg)'], ['28', '50–58'], ['30', '58–63'], ['31', '63–68'], ['32', '68–74'], ['33', '74–80'], ['34', '80–86'], ['36', '86–95'], ['38', '95+']],
    shoes: [['EU', AR ? 'طول الإجر (سم)' : 'Foot (cm)'], ['40', '25'], ['41', '25.5–26'], ['42', '26.5'], ['43', '27–27.5'], ['44', '28'], ['45', '28.5–29']]
  };
  function chart(type, hit) { const c = CH[type]; return `<table class="chart"><tr>${c[0].map(h => `<th>${h}</th>`).join('')}</tr>${c.slice(1).map(r => `<tr class="${r[0] === hit ? 'hit' : ''}">${r.map(v => `<td>${bidi(v)}</td>`).join('')}</tr>`).join('')}</table>`; }
  function setType(v) {
    szType = v; $$('#szType button').forEach(x => x.classList.toggle('on', x.dataset.v === v));
    $('#szHW').hidden = v === 'shoes'; $('#szFt').hidden = v !== 'shoes'; $('#szFitW').hidden = v === 'shoes';
  }
  function sizeSetup() {
    $$('#szType button').forEach(b => b.onclick = () => { setType(b.dataset.v); if ($('#szRes').classList.contains('on')) calc(); });
    $$('#szFit button').forEach(b => b.onclick = () => { szFit = +b.dataset.v; $$('#szFit button').forEach(x => x.classList.toggle('on', x === b)); if ($('#szRes').classList.contains('on')) calc(); });
    $('#szGo').onclick = calc;
    ['szH', 'szW', 'szF'].forEach(id => $('#' + id).addEventListener('keydown', e => { if (e.key === 'Enter') calc(); }));
    const m = me(); if (m.h) $('#szH').value = m.h; if (m.w) $('#szW').value = m.w; if (m.f) $('#szF').value = m.f;
  }
  function calc() {
    const m = Object.assign(me(), szType === 'shoes' ? { f: +$('#szF').value } : { h: +$('#szH').value, w: +$('#szW').value });
    const r = recommend(szType, m, szFit);
    if (szType === 'shoes') $('#szF').classList.toggle('err', !r); else { $('#szH').classList.toggle('err', !(m.h >= 140 && m.h <= 215)); $('#szW').classList.toggle('err', !(m.w >= 40 && m.w <= 160)); }
    if (!r) { toast(szType === 'shoes' ? t('enterFoot') : t('enterHW')); return; }
    try { localStorage.setItem('swr-me', JSON.stringify(m)); } catch (e) {}
    const res = $('#szRes');
    res.innerHTML = `<div class="big"><span>${t('order')}</span><b>${bidi(r.size)}</b></div><p>${r.note}</p>${chart(szType, r.size)}<p class="sm">${t('guideOnly')}</p>`;
    res.classList.remove('on'); void res.offsetWidth; res.classList.add('on');
    document.dispatchEvent(new CustomEvent('sizepick', { detail: { size: r.size, type: szType } }));
  }
  function sizeOpen(type) { if (SHOES && (type === 'tops' || type === 'bottoms' || type === 'shoes')) setType(type); open('size'); if (fine) setTimeout(() => (szType === 'shoes' ? $('#szF') : $('#szH')).focus(), 350); }

  /* ---------- motion ---------- */
  function split(root = document) {
    $$('[data-split]:not(.sp)', root).forEach(el => {
      el.classList.add('sp'); let k = 0;
      const walk = n => [...n.childNodes].forEach(c => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            const o = document.createElement('span'); o.className = 'w'; const i = document.createElement('span'); i.textContent = w; i.style.transitionDelay = (k++ * 55) + 'ms'; o.appendChild(i); frag.appendChild(o); });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
      });
      walk(el);
    });
  }
  function reveal(root = document) {
    split(root);
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -5% 0px' });
    $$('.rv:not(.in),[data-split]:not(.in),.cv:not(.in)', root).forEach(el => io.observe(el));
  }
  function transitions() {
    const pt = $('#pt');
    requestAnimationFrame(() => requestAnimationFrame(() => pt.classList.add('out')));
    addEventListener('pageshow', e => { if (e.persisted) pt.classList.remove('in'), pt.classList.add('out'); });
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || reduce) return;
      if (a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href); if (u.origin !== location.origin) return;
      if (u.pathname === location.pathname && u.search === location.search) return;   // same page, maybe a hash
      e.preventDefault(); pt.classList.remove('out'); pt.classList.add('in'); setTimeout(() => { location.href = u.href; }, 420);
    });
  }
  function cursor() {
    if (!fine || reduce) return;
    const c = $('#cur'); let x = 0, y = 0, cx = 0, cy = 0, on = false;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; const hit = e.target.closest && e.target.closest('[data-cur]') && !e.target.closest('.qa'); if (hit !== on) { on = !!hit; c.classList.toggle('on', on); } }, { passive: true });
    (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; c.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  }
  function magnets(root = document) {
    if (!fine || reduce) return;
    $$('.mag', root).forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  window.UI = { $, $$, esc, t, tr, addT, i18n, AR, nm, cn, dsc, dts, catName, bidi, money, wa, I, art, media, hasPhoto, card, chrome, open, closeAll, toast, fly, reveal, split, sizeOpen, recommend, me, myRec, magnets, reduce, fine, lock };
})();
