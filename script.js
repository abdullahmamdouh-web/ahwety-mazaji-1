/* =====================================================
   قهوتي مزاجي — السلوك (JavaScript نقي)
   ===================================================== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => `${n.toLocaleString('ar-EG')} ${CONFIG.currency}`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* تجاهل */ } }
  };

  /* ---------- الصور: مع صورة احتياطية لو الرابط فشل ---------- */
  const src = key => (IMG[key] || key);
  // تُستدعى من onerror: أول مرة تجرب صورة القسم، ولو فشلت كمان تخفي الصورة وتبان خلفية بديلة
  window.imgFail = (el, cat) => {
    if (!el.dataset.fb && FALLBACK_BY_CAT[cat] && IMG[FALLBACK_BY_CAT[cat]] !== el.src) {
      el.dataset.fb = 1; el.src = IMG[FALLBACK_BY_CAT[cat]];
    } else { el.onerror = null; el.style.visibility = 'hidden'; el.parentElement.classList.add('noimg'); }
  };
  const img = (key, alt, cat = '', extra = '') =>
    `<img src="${esc(src(key))}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra} onerror="imgFail(this,'${cat}')">`;

  /* ---------- بيانات البراند ---------- */
  const wa = (text = '') => `https://wa.me/${CONFIG.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}`;
  $('#since').textContent = CONFIG.brand.since;
  $('#tagline').textContent = CONFIG.brand.tagline + ' — قهوة مختصة، حلويات طازة، وجو يستاهل تقعد فيه.';
  $('#waFloat').href = wa('أهلاً قهوتي مزاجي 👋');
  $('#phoneLink').textContent = CONFIG.phoneDisplay; $('#phoneLink').href = 'tel:' + CONFIG.phoneDisplay;
  $('#hoursTxt').textContent = CONFIG.hours;
  $('#ig').href = CONFIG.social.instagram; $('#fb').href = CONFIG.social.facebook; $('#tt').href = CONFIG.social.tiktok;
  $('#year').textContent = new Date().getFullYear();
  const heroImg = $('#heroImg'); heroImg.src = src('hero'); heroImg.onerror = () => imgFail(heroImg, 'hot');
  const storyImg = $('#storyImg'); storyImg.src = src('story'); storyImg.onerror = () => imgFail(storyImg, 'hot');

  /* ---------- الثيم ---------- */
  const setTheme = t => { document.documentElement.dataset.theme = t; store.set('theme', t); };
  setTheme(store.get('theme', 'dark'));
  $('#themeBtn').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

  /* ---------- الهيدر والموبايل ---------- */
  const nav = $('#nav');
  addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', scrollY > 30);
    heroImg.style.transform = `translateY(${Math.min(scrollY, 800) * -0.06}px)`; // Parallax
  }, { passive: true });
  $('#burger').onclick = () => $('#links').classList.toggle('open');
  $$('#links a').forEach(a => a.onclick = () => $('#links').classList.remove('open'));

  /* ---------- مؤشر الماوس ---------- */
  const cur = $('#cursor');
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    addEventListener('mousemove', e => { cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.card-img,.slide,.chip,.tab')));
  }

  /* ---------- المنيو ---------- */
  const state = { cat: 'all', q: '', tags: new Set() };
  const priceOf = it => it.sizes ? it.sizes[0] : it.price;
  const tagLabel = { veg: 'Vegan', sf: 'Sugar-Free', top: 'الأكثر طلباً', new: 'جديد' };

  $('#tabs').innerHTML = CATEGORIES.map(c => `<button class="tab ${c.id === 'all' ? 'on' : ''}" data-cat="${c.id}" role="tab">${c.name}</button>`).join('');
  $('#tabs').onclick = e => {
    const b = e.target.closest('.tab'); if (!b) return;
    state.cat = b.dataset.cat; $$('.tab').forEach(t => t.classList.toggle('on', t === b)); renderMenu();
  };
  $('#search').oninput = e => { state.q = e.target.value.trim().toLowerCase(); renderMenu(); };
  $$('.filters .chip').forEach(c => c.onclick = () => {
    const t = c.dataset.tag; state.tags.has(t) ? state.tags.delete(t) : state.tags.add(t);
    c.classList.toggle('on'); renderMenu();
  });

  function renderMenu() {
    const list = MENU.filter(it =>
      (state.cat === 'all' || it.cat === state.cat) &&
      (!state.q || (it.ar + ' ' + it.en + ' ' + it.desc + ' ' + it.ing).toLowerCase().includes(state.q)) &&
      [...state.tags].every(t => it.tags.includes(t)));
    $('#menuGrid').innerHTML = list.map(it => `
      <article class="card">
        <div class="card-img" data-open="${it.id}">
          ${img(it.img, it.ar + ' - ' + it.en, it.cat)}
          <div class="tags">${it.tags.map(t => `<span class="tag ${t}">${tagLabel[t]}</span>`).join('')}</div>
        </div>
        <div class="card-body">
          <h3>${esc(it.ar)}</h3><span class="en">${esc(it.en)}</span>
          <p class="desc">${esc(it.desc)}</p>
          <div class="card-foot">
            <span class="price">${it.sizes ? '<small>من</small> ' : ''}${fmt(priceOf(it))}</span>
            <button class="add" data-open="${it.id}">أضف للسلة</button>
          </div>
        </div>
      </article>`).join('');
    $('#empty').hidden = list.length > 0;
  }
  $('#menuGrid').onclick = e => { const o = e.target.closest('[data-open]'); if (o) openItem(+o.dataset.open); };
  renderMenu();

  /* ---------- الأكثر طلباً (سلايدر) ---------- */
  $('#slider').innerHTML = MENU.filter(i => i.tags.includes('top')).map(it => `
    <div class="slide" data-open="${it.id}">${img(it.img, it.ar, it.cat)}
      <div><b>${esc(it.ar)}</b><span>${fmt(priceOf(it))}</span></div></div>`).join('');
  $('#slider').onclick = e => { const o = e.target.closest('[data-open]'); if (o) openItem(+o.dataset.open); };

  /* ---------- نافذة الصنف ---------- */
  const modal = $('#modal');
  let cur_ = null; // الاختيار الحالي
  function openItem(id) {
    const it = MENU.find(i => i.id === id); if (!it) return;
    cur_ = { it, size: 0, addons: new Set(), qty: 1 };
    $('#mImg').src = src(it.img); $('#mImg').alt = it.ar; $('#mImg').onerror = e => imgFail(e.target, it.cat);
    const addons = it.addon ? ADDONS[it.addon] : [];
    $('#mBody').innerHTML = `
      <div><h3>${esc(it.ar)}</h3><span class="en">${esc(it.en)}</span></div>
      <p class="desc">${esc(it.desc)}</p>
      <p class="m-meta"><b>المكونات:</b> ${esc(it.ing)} &nbsp;·&nbsp; <b>السعرات:</b> ${it.cal} كالوري</p>
      ${it.tags.length ? `<div class="tags" style="position:static">${it.tags.map(t => `<span class="tag ${t}">${tagLabel[t]}</span>`).join('')}</div>` : ''}
      ${it.sizes ? `<div class="opt-group"><span>الحجم</span><div class="sizes">
        ${['S', 'M', 'L'].map((s, i) => `<button class="size ${i === 0 ? 'on' : ''}" data-size="${i}"><b>${s}</b><small>${fmt(it.sizes[i])}</small></button>`).join('')}</div></div>` : ''}
      ${addons.length ? `<div class="opt-group"><span>إضافات</span>${addons.map(a => `
        <label class="addon"><span><input type="checkbox" data-addon="${a.id}"> ${esc(a.name)}</span><small>+${fmt(a.price)}</small></label>`).join('')}</div>` : ''}
      <div class="qty"><button data-q="-1" aria-label="أقل">−</button><b id="qv">1</b><button data-q="1" aria-label="أكتر">+</button></div>
      <button class="btn btn-primary" id="addToCart">أضف للسلة — <span id="mTotal"></span></button>`;
    modal.hidden = false; document.body.style.overflow = 'hidden'; calc();
  }
  const unit = () => {
    const { it, size, addons } = cur_;
    const base = it.sizes ? it.sizes[size] : it.price;
    const ex = (it.addon ? ADDONS[it.addon] : []).filter(a => addons.has(a.id)).reduce((s, a) => s + a.price, 0);
    return base + ex;
  };
  const calc = () => { $('#mTotal').textContent = fmt(unit() * cur_.qty); $('#qv').textContent = cur_.qty; };
  $('#mBody').addEventListener('click', e => {
    const s = e.target.closest('[data-size]'), q = e.target.closest('[data-q]');
    if (s) { cur_.size = +s.dataset.size; $$('.size').forEach(x => x.classList.toggle('on', x === s)); calc(); }
    if (q) { cur_.qty = Math.max(1, Math.min(20, cur_.qty + +q.dataset.q)); calc(); }
    if (e.target.id === 'addToCart' || e.target.closest('#addToCart')) { addToCart(); closeModal(); }
  });
  $('#mBody').addEventListener('change', e => {
    const a = e.target.dataset.addon; if (!a) return;
    e.target.checked ? cur_.addons.add(a) : cur_.addons.delete(a); calc();
  });
  const closeModal = () => { modal.hidden = true; document.body.style.overflow = ''; };
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeCart(); } });

  /* ---------- السلة ---------- */
  let cart = store.get('cart', []);
  function addToCart() {
    const { it, size, addons, qty } = cur_;
    const ad = (it.addon ? ADDONS[it.addon] : []).filter(a => addons.has(a.id));
    const key = [it.id, size, ad.map(a => a.id).join('+')].join('|');
    const found = cart.find(c => c.key === key);
    if (found) found.qty += qty;
    else cart.push({ key, id: it.id, name: it.ar, img: it.img, cat: it.cat, size: it.sizes ? 'SML'[size] : '', addons: ad.map(a => a.name), unit: unit(), qty });
    saveCart(); openCart();
  }
  function saveCart() { store.set('cart', cart); renderCart(); }
  function renderCart() {
    $('#cartCount').textContent = cart.reduce((s, c) => s + c.qty, 0);
    $('#cartTotal').textContent = fmt(cart.reduce((s, c) => s + c.unit * c.qty, 0));
    $('#cartItems').innerHTML = cart.length ? cart.map((c, i) => `
      <div class="c-item">${img(c.img, c.name, c.cat)}
        <div><b>${esc(c.name)} ${c.size ? `(${c.size})` : ''}</b>
          <small>${c.addons.map(esc).join('، ') || 'بدون إضافات'}</small>
          <small>${fmt(c.unit)} × ${c.qty}</small></div>
        <div class="qty"><button data-ci="${i}" data-d="1">+</button><button data-ci="${i}" data-d="-1">−</button></div>
      </div>`).join('') : '<p class="c-empty">السلة فاضية.. اختار مزاجك من المنيو</p>';
  }
  $('#cartItems').onclick = e => {
    const b = e.target.closest('[data-ci]'); if (!b) return;
    const c = cart[+b.dataset.ci]; c.qty += +b.dataset.d;
    if (c.qty <= 0) cart.splice(+b.dataset.ci, 1); saveCart();
  };
  const openCart = () => { $('#drawer').classList.add('open'); $('#overlay').hidden = false; };
  const closeCart = () => { $('#drawer').classList.remove('open'); $('#overlay').hidden = true; };
  $('#cartBtn').onclick = openCart; $('#overlay').onclick = closeCart;
  $('[data-close-cart]').onclick = closeCart;
  $('#clearCart').onclick = () => { cart = []; saveCart(); };
  $('#checkout').onclick = () => {
    if (!cart.length) return;
    const name = $('#cName').value.trim(), addr = $('#cAddr').value.trim();
    if (!name || !addr) { alert('من فضلك اكتب الاسم والعنوان أو رقم الطاولة'); return; }
    const lines = cart.map((c, i) => `${i + 1}) ${c.name}${c.size ? ' (' + c.size + ')' : ''} × ${c.qty}` +
      (c.addons.length ? `\n   إضافات: ${c.addons.join('، ')}` : '') + `\n   ${fmt(c.unit * c.qty)}`);
    const total = cart.reduce((s, c) => s + c.unit * c.qty, 0);
    const msg = `🛒 طلب جديد — ${CONFIG.brand.ar}\n\n${lines.join('\n')}\n\n💰 الإجمالي: ${fmt(total)}\n👤 الاسم: ${name}\n📍 العنوان/الطاولة: ${addr}`;
    window.open(wa(msg), '_blank', 'noopener');
  };
  renderCart();

  /* ---------- الحبوب ---------- */
  const roastPos = { 'فاتح': 12, 'وسط': 50, 'غامق': 88 };
  $('#beansGrid').innerHTML = BEANS.map(b => `
    <article class="bean">${img(b.img, b.name, 'filter')}
      <div><h3>${esc(b.name)}</h3>
        <dl><dt>البلد</dt><dd>${esc(b.origin)}</dd>
            <dt>التحميص</dt><dd>${esc(b.roast)} <span class="roast"><i style="inset-inline-start:${roastPos[b.roast] ?? 50}%"></i></span></dd>
            <dt>النكهات</dt><dd>${esc(b.notes)}</dd></dl>
        <span class="price">${fmt(b.price)} <small>/ كيلو</small></span>
        <a class="btn btn-ghost" target="_blank" rel="noopener" href="${wa('عايز أطلب بن: ' + b.name)}">اطلب الكيلو</a></div>
    </article>`).join('');

  /* ---------- المعرض / العروض / الآراء ---------- */
  $('#mosaic').innerHTML = GALLERY.map(g => `<figure class="${g.cls}">${img(g.img, g.alt, 'hot')}</figure>`).join('');
  $('#offersGrid').innerHTML = OFFERS.map(o => `
    <div class="offer"><span class="badge">${esc(o.badge)}</span><h3>${esc(o.title)}</h3><p>${esc(o.desc)}</p>
      <span class="now">${fmt(o.price)}</span><span class="old">${fmt(o.old)}</span><br><br>
      <a class="btn btn-primary" target="_blank" rel="noopener" href="${wa('عايز أطلب عرض: ' + o.title)}">اطلب العرض</a></div>`).join('');
  $('#revGrid').innerHTML = TESTIMONIALS.map(t => `
    <div class="rev"><div class="stars">${'★'.repeat(t.rate)}</div><p>${esc(t.text)}</p><b>${esc(t.name)}</b></div>`).join('');

  /* ---------- الفروع والخريطة ---------- */
  const mapFor = q => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
  $('#branchList').innerHTML = CONFIG.branches.map((b, i) => `
    <button class="b-item ${i ? '' : 'on'}" data-b="${i}"><h3>${esc(b.name)}</h3><p>${esc(b.address)}</p><p>${esc(b.hours)} · ${esc(b.phone)}</p></button>`).join('');
  $('#mapFrame').src = mapFor(CONFIG.branches[0].mapQuery);
  $('#branchList').onclick = e => {
    const b = e.target.closest('[data-b]'); if (!b) return;
    $$('.b-item').forEach(x => x.classList.toggle('on', x === b));
    $('#mapFrame').src = mapFor(CONFIG.branches[+b.dataset.b].mapQuery);
  };
  $('#branchSel').innerHTML = CONFIG.branches.map(b => `<option>${esc(b.name)}</option>`).join('');

  /* ---------- الحجز ---------- */
  const form = $('#bookForm');
  form.guests.innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1} ${i ? 'أفراد' : 'فرد'}</option>`).join('');
  form.date.min = new Date().toISOString().split('T')[0];
  form.onsubmit = e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const msg = $('#formMsg'); msg.className = 'form-msg';
    if (!f.name.trim() || !/^[0-9+\s-]{8,15}$/.test(f.phone.trim()) || !f.date || !f.time) {
      msg.textContent = 'راجع الاسم ورقم الموبايل والتاريخ والوقت'; msg.classList.add('err'); return;
    }
    const text = `📅 حجز طاولة — ${CONFIG.brand.ar}\n👤 ${f.name}\n📞 ${f.phone}\n🗓 ${f.date} الساعة ${f.time}\n👥 ${f.guests} أفراد\n📍 ${f.branch}\n📝 ${f.note || '-'}`;
    window.open(wa(text), '_blank', 'noopener');
    msg.textContent = 'تمام! اتفتح الواتساب — اضغط إرسال علشان يوصلنا الحجز.';
  };

  /* ---------- ظهور العناصر عند السكرول ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal, .sec-head, .card, .bean, .offer, .rev, .b-item').forEach(el => { el.classList.add('reveal'); io.observe(el); });
})();
