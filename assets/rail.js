/* SWR · the rail: pieces on hangers, tap one and the camera walks up to it */
(function () {
  const { $, $$, esc, t, tr, nm, cn, dsc, catName, money, I, art, toast, open, myRec, AR } = UI;
  const root = $('#rail'); if (!root) return;
  // what hangs on the rail: product + colour (+ optional cut-out photos: front / back)
  const RAIL = [
    { id: 'cord-puffer', color: 'Cream', h: .47, kind: 'top' },
    { id: 'paisley-hoodie', color: 'Teal', h: .45, kind: 'top' },
    { id: 'wide-jeans', color: 'Light wash', h: .4, kind: 'pants' },
    { id: 'knit-polo', color: 'Beige', h: .43, kind: 'top' },
    { id: 'zip-jacket', color: 'Stone', h: .46, kind: 'top' }
  ];
  const prods = SWR.visible();
  const items = RAIL.map(r => { const p = prods.find(x => x.id === r.id); if (!p) return null; const col = p.colors.find(c => c.name === r.color) || p.colors[0]; return Object.assign({}, r, { p, col }); }).filter(Boolean);
  if (!items.length) { root.remove(); return; }

  const HANGER = `<svg class="hanger" viewBox="0 0 200 70" aria-hidden="true"><path d="M100 30V18c0-12 14-14 16-5 1.5 6-5 9-8 5" fill="none" stroke="#bdbdbd" stroke-width="3.2" stroke-linecap="round"/><path d="M100 30C78 36 30 50 8 60c-4 2-3 6 2 6h180c5 0 6-4 2-6-22-10-70-24-92-30Z" fill="#111"/><path d="M14 62h172" stroke="rgba(255,255,255,.18)"/></svg>`;
  const CLIP = `<svg class="hanger" viewBox="0 0 200 70" aria-hidden="true"><path d="M100 34V20c0-12 14-14 16-5 1.5 6-5 9-8 5" fill="none" stroke="#bdbdbd" stroke-width="3.2" stroke-linecap="round"/><rect x="18" y="34" width="164" height="7" rx="3.5" fill="#111"/><rect x="26" y="40" width="16" height="26" rx="3" fill="#1a1a1a"/><rect x="158" y="40" width="16" height="26" rx="3" fill="#1a1a1a"/></svg>`;
  const face = (it, v) => it[v] ? `<img src="${esc(it[v])}" alt="">` : art(it.p.art, it.col.hex, v);

  root.innerHTML = `<div class="room" id="room"><div class="scroller" id="scroller">
    <div class="scene" id="scene"><div class="wall"></div>
      ${items.map(() => `<div class="pool"></div>`).join('')}
      <div class="rod"><span class="br l"></span><span class="br r"></span></div>
      ${items.map((it, i) => `<button type="button" class="hang k-${it.kind}" data-i="${i}" style="--h:${it.h};--d:${(5 + i * 1.3).toFixed(1)}s;--dl:${(-i * 1.7).toFixed(1)}s" aria-label="${esc(nm(it.p))}, ${esc(cn(it.col))}">
        ${it.kind === 'pants' ? CLIP : HANGER}
        <span class="g"><span class="flip"><span class="face fr">${face(it, 'front')}</span><span class="face bk">${face(it, 'back')}</span></span></span>
        <span class="tag"><b>${money(it.p.price)}</b><i>${esc(cn(it.col))}</i></span></button>`).join('')}
      <div class="floor"></div></div></div>
    <div class="rui">
      <div class="ttl"><span class="k">${tr('The rail · Tarik El Jdideh', 'الرفّ · طريق الجديدة')}</span><h1>${tr('Pick it off the rail.', 'نقّيها عن الرفّ.')}</h1></div>
      <div class="zn" id="zn"></div>
      <div class="hint" id="hint"><i></i><span></span></div>
    </div>
    <aside class="pick" id="pick" aria-live="polite"><button type="button" class="x pk-x" id="pkX" aria-label="${esc(t('close'))}">${I.x}</button><div class="pk-in" id="pkIn"></div></aside>
    <button type="button" class="arr l" id="prevB" aria-label="Previous">${'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>'}</button>
    <button type="button" class="arr r" id="nextB" aria-label="Next">${'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>'}</button>
  </div>`;

  const room = $('#room'), scroller = $('#scroller'), scene = $('#scene'), pick = $('#pick'), hangs = $$('.hang', scene), pools = $$('.pool', scene);
  let cur = -1, view = 'front', size = null, qty = 1;
  const mob = () => innerWidth < 900;
  function layout() {
    const W = room.clientWidth, H = room.clientHeight, m = mob(), n = items.length;
    room.style.setProperty('--rh', H + 'px');
    const slot = m ? W * .6 : Math.min(W * .18, 300), sw = m ? Math.max(W, n * slot + W * .4) : W;
    scene.style.width = sw + 'px'; room.classList.toggle('scroll', sw > W);
    room.style.setProperty('--mw', (slot * .92).toFixed(0) + 'px');
    hangs.forEach((h, i) => { const x = m ? W * .2 + slot * (i + .5) : sw / 2 + (i - (n - 1) / 2) * slot * 1.08; h.style.setProperty('--x', x + 'px'); pools[i].style.setProperty('--x', x + 'px'); });
    $('#hint span').textContent = m ? tr('Swipe the rail · tap a piece', 'اسحب الرفّ · كبس على قطعة') : tr('Tap a piece', 'كبس على قطعة');
    if (m && AR && !room._rtlSet) { room._rtlSet = 1; }
  }
  function zoomTo(i) {
    const el = hangs[i], g = $('.g', el);
    scene.style.transition = 'none'; const prev = scene.style.transform; scene.style.transform = 'none';
    const sr = scene.getBoundingClientRect(), gr = g.getBoundingClientRect(), hr = $('.hanger', el).getBoundingClientRect();
    const r = { left: Math.min(gr.left, hr.left), top: hr.top, width: Math.max(gr.right, hr.right) - Math.min(gr.left, hr.left), height: gr.bottom - hr.top };
    scene.style.transform = prev; void scene.offsetWidth; scene.style.transition = '';
    const cx = r.left - sr.left + r.width / 2, cy = r.top - sr.top + r.height / 2;
    const W = room.clientWidth, H = room.clientHeight, m = mob();
    let s, X, Y;
    if (m) { const top = 120, bot = H - pick.offsetHeight - 20, avail = Math.max(150, bot - top); s = Math.min((avail * .94) / r.height, (W * .78) / r.width, 2.4); X = W / 2; Y = top + avail / 2; }
    else { const pw = pick.offsetWidth + 22, top = 200, avail = H - 30 - top; s = Math.min(avail / r.height, ((W - pw) * .6) / r.width, 2.2); X = AR ? pw + (W - pw) * .45 : (W - pw) * .55; Y = top + avail / 2; }
    const sl = scroller.scrollLeft;
    scene.style.transform = `translate3d(${(sl + X - cx * s).toFixed(1)}px,${(Y - cy * s).toFixed(1)}px,0) scale(${s.toFixed(3)})`;
  }
  function focus(i) {
    cur = (i + items.length) % items.length; view = 'front'; size = null; qty = 1;
    room.classList.add('zoom'); hangs.forEach((h, k) => { h.classList.toggle('on', k === cur); h.classList.remove('back'); });
    const it = items[cur];
    $('#zn').innerHTML = `<span class="k"><bdi dir="ltr">${String(cur + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}</bdi> · ${esc(cn(it.col))}</span><b>${esc(nm(it.p))}</b>`;
    panel(); zoomTo(cur);
  }
  function unfocus() { cur = -1; room.classList.remove('zoom'); hangs.forEach(h => h.classList.remove('on', 'back')); scene.style.transform = ''; }
  function panel() {
    const it = items[cur], p = it.p, rec = myRec(p.sizeType);
    const n = p.sizes.length;
    $('#pkIn').innerHTML = `<span class="k">${esc(catName(p.cat))}</span><h2>${esc(nm(p))}</h2>
      <div class="pk-pr"><b>${money(p.price)}</b></div><p class="pk-d">${esc(dsc(p))}</p>
      <div class="pk-row"><span>${t('colour')} <b>${esc(cn(it.col))}</b></span><div class="seg pk-v"><button type="button" data-v="front" class="on">${tr('Front', 'قدّام')}</button><button type="button" data-v="back">${tr('Back', 'ورا')}</button></div></div>
      <div class="pk-row"><span>${t('size')}</span><button type="button" class="lnk" data-size="${p.sizeType}">${t('findSize')}</button></div>
      <div class="sizes ${n === 6 ? 'n6' : n > 6 ? 'n8' : ''}">${p.sizes.map(s => `<button type="button" data-s="${s}" ${p.soldOut.includes(s) ? 'disabled' : ''}>${s}${s === rec ? `<em>${t('you')}</em>` : ''}</button>`).join('')}</div>
      <div class="pk-buy"><div class="qty"><button type="button" data-q="-1" aria-label="-">−</button><output>1</output><button type="button" data-q="1" aria-label="+">+</button></div><button type="button" class="btn" id="pkAdd">${tr('Add to bag', 'زيد عالشنطة')}${I.arrow}</button></div>
      <a class="pk-full" href="product/index.html?id=${encodeURIComponent(p.id)}&c=${encodeURIComponent(it.col.name)}">${tr('All details and colours', 'كل التفاصيل والألوان')}</a>`;
    const pin = $('#pkIn');
    $$('.pk-v button', pin).forEach(b => b.onclick = () => { view = b.dataset.v; $$('.pk-v button', pin).forEach(x => x.classList.toggle('on', x === b)); hangs[cur].classList.toggle('back', view === 'back'); });
    $$('.sizes button', pin).forEach(b => b.onclick = () => { size = b.dataset.s; $$('.sizes button', pin).forEach(x => x.classList.toggle('on', x === b)); pin.classList.remove('need'); });
    $$('[data-q]', pin).forEach(b => b.onclick = () => { qty = Math.max(1, Math.min(10, qty + +b.dataset.q)); $('output', pin).textContent = qty; });
    $('#pkAdd').onclick = () => {
      if (!size) { pin.classList.remove('need'); void pin.offsetWidth; pin.classList.add('need'); toast(t('pickSize')); return; }
      SWR.add({ id: p.id, color: it.col.name, size, qty }); toast(`${t('added')} · ${nm(p)} · ${size}`);
      const g = $('.g', hangs[cur]); g.classList.remove('picked'); void g.offsetWidth; g.classList.add('picked');
      UI.fly($('.face.fr', hangs[cur]));
    };
  }
  document.addEventListener('sizepick', e => { if (cur < 0 || e.detail.type !== items[cur].p.sizeType) return; const b = $(`#pkIn .sizes button[data-s="${e.detail.size}"]`); if (b && !b.disabled) b.click(); });
  hangs.forEach((h, i) => h.addEventListener('click', () => (cur === i ? null : focus(i))));
  $('#pkX').onclick = unfocus;
  $('#prevB').onclick = () => focus(cur - 1);
  $('#nextB').onclick = () => focus(cur + 1);
  room.addEventListener('click', e => { if (cur >= 0 && (e.target === room || e.target === scroller || e.target.classList.contains('wall') || e.target.classList.contains('floor'))) unfocus(); });
  addEventListener('keydown', e => { if (cur < 0 || document.querySelector('.modal.on,.drawer.on')) return; if (e.key === 'Escape') unfocus(); if (e.key === 'ArrowRight') focus(cur + 1); if (e.key === 'ArrowLeft') focus(cur - 1); });
  let sx = 0; room.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  room.addEventListener('touchend', e => { if (cur < 0) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60 && !e.target.closest('.pick')) focus(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  let lw = 0, lh = 0;
  function fit() { const w = innerWidth, h = innerHeight; if (w === lw && Math.abs(h - lh) < 160) return; lw = w; lh = h; layout(); if (cur >= 0) zoomTo(cur); }
  addEventListener('resize', fit); fit();
  addEventListener('scroll', () => { if (cur >= 0 && room.getBoundingClientRect().bottom < innerHeight * .45) unfocus(); }, { passive: true });
})();
