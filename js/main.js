{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------------- NAV ---------------- */
const nav = $('.nav');
let lastY = scrollY;
const onNav = () => {
  const y = scrollY;
  nav.classList.toggle('solid', y > 40);
  nav.classList.toggle('hide', y > lastY && y > 400 && !document.body.classList.contains('menu-open'));
  lastY = y;
};
addEventListener('scroll', onNav, {passive: true}); onNav();
const page = document.body.dataset.page;
$$('.links a[data-p]').forEach(a => a.classList.toggle('on', a.dataset.p === page));
$('.burger')?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  $('.burger').setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
$$('.links a').forEach(a => a.addEventListener('click', () => {
  document.body.classList.remove('menu-open'); document.body.style.overflow = '';
}));
$$('.year').forEach(e => e.textContent = new Date().getFullYear());
$('.totop')?.addEventListener('click', () => scrollTo({top: 0, behavior: reduce ? 'auto' : 'smooth'}));

/* ---------------- SPLIT HEADINGS ---------------- */
const wrapWords = node => {
  [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(w => {
        if (!w) return;
        if (!w.trim()) { frag.append(' '); return; }
        const o = document.createElement('span'); o.className = 'w';
        const i = document.createElement('span'); i.textContent = w; o.append(i); frag.append(o);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && n.tagName !== 'BR') wrapWords(n);
  });
};
$$('.split').forEach(el => {
  wrapWords(el);
  $$('.w>span', el).forEach((s, i) => s.style.transitionDelay = (i * 0.06) + 's');
});

/* ---------------- REVEAL ON SCROLL ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), {threshold: 0.15, rootMargin: '0px 0px -8% 0px'});
const watch = () => $$('.rv:not(.in),.split:not(.in),.portrait:not(.in)').forEach(el => io.observe(el));
watch();

/* ---------------- CURSOR GLOW ---------------- */
const glow = $('.glow');
if (glow && matchMedia('(hover:hover)').matches) {
  addEventListener('pointermove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }, {passive: true});
}

/* ---------------- PROJECTS ---------------- */
const P = [
  {t:'Aniket weds Saee', img:'img/aniket-saee.jpg', url:'https://youtu.be/_9-_Vht9yRQ', c:'Wedding Film', y:'2023', g:'A', s:'w12 wide', bg:'none',
   d:'A wedding film capturing Aniket and Saee\'s celebration, from the rituals to the quiet moments in between.', r:'Cinematographer & editor'},
  {t:'Mata Anusaya Production', img:'img/mata-collage.jpg', c:'Brand Identity', y:'2025', g:'M', s:'w12 brand', bg:'none',
   d:'A complete brand identity for Mata Anusaya Production: logo design, Instagram and Facebook profile design, a certificate template and T-shirt merchandise mockups, all designed in Canva.', r:'Logo & brand designer', tools:'Canva'},
  {t:'Anulee Organics', img:'img/anulee-collage.jpg', c:'Graphic Design', y:'2025', g:'A', s:'w12 brand', bg:'none',
   d:'A set of Marathi product flyers for Anulee Organics, a wood-pressed oil brand: coconut, mustard and white sesame oil, plus an information sheet explaining wood-pressed versus refined oil.', r:'Graphic designer', tools:'Canva'},
  {t:'Paulkhuna Maharashtrachya', img:'img/reel1.jpg', url:'https://www.instagram.com/reel/DD58vktzMTs/', c:'Dance Reel', y:'2024', g:'P', s:'w4 reel', bg:'none',
   d:'A dance reel for Nandi Dance Academy, Dapoli, celebrating the footprints of Maharashtra\'s culture.', r:'Cinematographer & editor'},
  {t:'Raha Ajun Dis Chaar', img:'img/reel2.jpg', url:'https://www.instagram.com/reel/Ddp0SpnNB1a/', c:'Festival Reel', y:'2026', g:'R', s:'w4 reel', bg:'none',
   d:'A Ganeshotsav reel capturing the colour, the crowd and the devotion of the festival days.', r:'Cinematographer & editor'},
  {t:'Pudhchya Varshi Lavkar Ya', img:'img/reel3.jpg', url:'https://www.instagram.com/reel/Ddnmuj_OXwz/', c:'Festival Reel', y:'2026', g:'G', s:'w4 reel', bg:'none',
   d:'A farewell reel for Ganpati Bappa: the visarjan procession, and the promise to wait for next year.', r:'Cinematographer & editor'},
  {t:'Ember & Oak', img:'frames/frame_210.jpg', c:'Brand Film', y:'2023', g:'E', s:'w7', bg:'radial-gradient(circle at 30% 30%,#d9925a,#6b3418 45%,#1a0e08 85%)',
   d:'A 90-second brand film for a handcrafted furniture label — shot in warm practical light to let the grain of the wood do the talking.', r:'Cinematography, edit', tools:'Sony FX3, Premiere Pro'},
  {t:'Noir Portraits', img:'frames/frame_001.jpg', c:'Photography', y:'2026', g:'N', s:'w5 tall', bg:'radial-gradient(circle at 70% 20%,#8a5a3c,#2c1a12 50%,#0a0706 90%)',
   d:'A low-key portrait series exploring single-source light and deep shadow, built for a personal brand relaunch.', r:'Photography, retouching', tools:'Lightroom, Photoshop'},
  {t:'Living Rooms', img:'frames/frame_060.jpg', c:'Social Campaign', y:'2025', g:'L', s:'w5', bg:'linear-gradient(160deg,#e7c4a0,#a8693f 45%,#2a1810)',
   d:'A 30-day Instagram campaign of reels and carousels that turned room styling tips into a weekly series.', r:'Strategy, content, reels', tools:'Premiere Pro, Canva, Meta Business Suite'},
  {t:'Midnight Market', img:'frames/frame_125.jpg', c:'Video', y:'2025', g:'M', s:'w7', bg:'radial-gradient(circle at 60% 70%,#c86a3c,#4a1f14 45%,#0d0807 85%)',
   d:'A night-time street food reel, cut to rhythm, with handheld motion and neon-warm grading.', r:'Shoot, edit, colour grade', tools:'Premiere Pro'},
  {t:'Studio Atelier', img:'frames/frame_030.jpg', c:'Web Design', y:'2025', g:'S', s:'w4', bg:'linear-gradient(135deg,#3b2a20,#c99063 60%,#f0d5b5)',
   d:'An editorial website for an interior studio — large imagery, slow motion and a calm, magazine-like reading flow.', r:'Visual design, build', tools:'HTML/CSS/JS'},
  {t:'Form Follows', img:'frames/frame_160.jpg', c:'Photography', y:'2024', g:'F', s:'w4', bg:'radial-gradient(circle at 40% 60%,#b3784e,#3a2216 55%,#0b0807)',
   d:'Product stills for a furniture collection — shapes, shadows and texture photographed like sculpture.', r:'Art direction, photography', tools:'Capture One'},
  {t:'Slow Sundays', img:'frames/frame_238.jpg', c:'Social Campaign', y:'2024', g:'S', s:'w4', bg:'linear-gradient(200deg,#f2d2b0,#b5764b 50%,#3d2316)',
   d:'A cosy weekend content series built around rituals: coffee, light and quiet corners of the home.', r:'Concept, content, captions', tools:'Lightroom, CapCut'},
  {t:'Origin Story', img:'frames/frame_095.jpg', c:'Brand Film', y:'2024', g:'O', s:'w12 wide', bg:'radial-gradient(circle at 20% 80%,#9a5b34,#2b160d 55%,#080605)',
   d:'A founder documentary short told through archival photos, interviews and the workshop floor.', r:'Interview, direction, edit', tools:'Premiere Pro'},
];
const grid = $('#projects');
if (grid) {
  const lim = +grid.dataset.limit || P.length;
  grid.innerHTML = P.slice(0, lim).map((p, i) => `
    <article class="pj ${p.s} rv d${i % 3}" data-i="${i}" data-c="${esc(p.c)}" tabindex="0" role="button" aria-label="Open project ${esc(p.t)}">
      <div class="img"><div class="art"><img src="${esc(p.img)}" alt="" loading="lazy"><div class="tint" style="background:${p.bg}"></div></div><div class="view">${p.url ? 'Play' : 'View'}</div>${p.url ? '<span class="play" aria-hidden="true"></span>' : ''}</div>
      <div class="meta"><div><h3>${esc(p.t)}</h3><p>${esc(p.c)}</p></div><span>${esc(p.y)}</span></div>
    </article>`).join('');
  watch();
  const modal = $('#modal');
  const open = i => {
    const p = P[i];
    $('.mart', modal).innerHTML = /reel|brand/.test(p.s)
      ? `<img src="${esc(p.img)}" alt="" style="position:absolute;inset:-10%;width:120%;height:120%;object-fit:cover;filter:blur(28px) brightness(.55)"><img src="${esc(p.img)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain">`
      : `<img src="${esc(p.img)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%"><div style="position:absolute;inset:0;background:${p.bg};mix-blend-mode:soft-light;opacity:.7"></div>`;
    $('.mbody', modal).innerHTML = `<div><span class="label">${esc(p.c)}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div>
      <dl><dt>Role</dt><dd>${esc(p.r)}</dd>${p.tools ? `<dt>Tools</dt><dd>${esc(p.tools)}</dd>` : ''}<dt>Year</dt><dd>${esc(p.y)}</dd></dl>`;
    if (p.url) $('.mbody > div', modal).insertAdjacentHTML('beforeend', `<a class="btn solid watch" href="${esc(p.url)}" target="_blank" rel="noopener">${p.url.includes('instagram') ? 'Watch the reel on Instagram' : 'Watch the film on YouTube'} <span class="arr">→</span></a>`);
    modal.classList.add('open'); document.body.style.overflow = 'hidden'; $('.x', modal).focus();
  };
  const close = () => { modal.classList.remove('open'); document.body.style.overflow = ''; };
  grid.addEventListener('click', e => { const c = e.target.closest('.pj'); if (c) open(+c.dataset.i); });
  grid.addEventListener('keydown', e => { const c = e.target.closest('.pj'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+c.dataset.i); } });
  $('.x', modal).addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  const fl = $('.filters');
  if (fl) {
    const cats = ['All', ...new Set(P.map(p => p.c))];
    fl.innerHTML = cats.map((c, i) => `<button class="${i ? '' : 'on'}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
    fl.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', fl).forEach(x => x.classList.toggle('on', x === b));
      $$('.pj', grid).forEach(card => card.classList.toggle('off', b.dataset.c !== 'All' && card.dataset.c !== b.dataset.c));
    });
  }
}

/* ---------------- TESTIMONIAL RAIL ---------------- */
const rail = $('.rail');
if (rail) {
  const step = d => rail.scrollBy({left: d * (rail.firstElementChild.offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth'});
  $('.prev')?.addEventListener('click', () => step(-1));
  $('.next')?.addEventListener('click', () => step(1));
  rail.tabIndex = 0;
  rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
}

/* ---------------- CONTACT FORM ---------------- */
const form = $('#cform');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', form).forEach(inp => {
      const f = inp.closest('.f');
      const bad = !inp.value.trim() || (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value));
      f.classList.toggle('bad', bad); if (bad) ok = false;
    });
    if (!ok) { $('.f.bad input, .f.bad textarea', form)?.focus(); return; }
    const name = $('#name', form).value.trim().split(' ')[0];
    $('.sent b', form).textContent = `Thank you, ${name}.`;
    $('.sent', form).classList.add('show');
    form.querySelectorAll('input:not([type=radio]),textarea').forEach(i => i.value = '');
  });
  $$('input,textarea', form).forEach(i => i.addEventListener('input', () => i.closest('.f')?.classList.remove('bad')));
}

/* ---------------- HERO SCROLL FILM ---------------- */
const cv = $('#film');
if (!cv) { document.body.classList.add('ready'); }
else {
  const N = 238, frames = new Array(N), ctx = cv.getContext('2d');
  const src = i => `frames/frame_${String(i + 1).padStart(3, '0')}.jpg`;
  const hero = $('.hero'), bar = $('.loader .bar i'), pc = $('.loader .pc');
  let loaded = 0, cur = 0, target = 0, drawn = -1;

  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr);
    drawn = -1; render();
  };
  // nearest loaded frame, so scrolling never shows a blank
  const pick = i => { for (let d = 0; d < N; d++) { if (frames[i - d]?.ok) return frames[i - d]; if (frames[i + d]?.ok) return frames[i + d]; } return null; };
  const draw = i => {
    const img = pick(i); if (!img) return;
    const W = cv.width, H = cv.height, s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const w = img.naturalWidth * s, h = img.naturalHeight * s;
    ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
  };
  const tag = $('.h-tag'), nm = $('.h-name'), side = $('.h-side'), end = $('.h-end'), prog = $('.progress i'), cue = $('.cue');
  const fade = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
  const progress = () => {
    const r = hero.getBoundingClientRect();
    return Math.min(1, Math.max(0, -r.top / (hero.offsetHeight - innerHeight)));
  };
  function render() {
    const p = progress();
    target = p * (N - 1);
    cur += (target - cur) * (reduce ? 1 : 0.18);
    if (Math.abs(target - cur) < 0.05) cur = target;
    const f = Math.round(cur);
    if (f !== drawn) { draw(f); drawn = f; }
    // overlay text choreography
    const out = 1 - fade(p, 0.42, 0.62);
    nm.style.opacity = out; nm.style.transform = `translateY(${(1 - out) * -60}px)`;
    tag.style.opacity = 1 - fade(p, 0.25, 0.45);
    side.style.opacity = 1 - fade(p, 0.2, 0.4);
    if (cue) cue.style.opacity = 1 - fade(p, 0, 0.06);
    const e = fade(p, 0.68, 0.84) * (1 - fade(p, 0.96, 1));
    end.style.opacity = e; end.style.transform = `translate(-50%,calc(-50% + ${(1 - e) * 40}px))`;
    prog.style.width = (p * 100) + '%';
  }
  const loop = () => { render(); requestAnimationFrame(loop); };

  const finish = () => {
    $('.loader').classList.add('done');
    setTimeout(() => document.body.classList.add('ready'), 250);
  };
  // load first frame first so something shows immediately, then the rest in order
  const load = i => new Promise(res => {
    const img = new Image(); img.decoding = 'async';
    img.onload = () => { img.ok = true; frames[i] = img; res(); };
    img.onerror = () => res();
    img.src = src(i);
  }).then(() => {
    loaded++;
    const pct = Math.round(loaded / N * 100);
    bar.style.width = pct + '%'; pc.textContent = pct + '%';
    if (i === 0) size();
  });
  (async () => {
    await load(0);
    const queue = [...Array(N).keys()].slice(1);
    const workers = Array.from({length: 6}, async () => { while (queue.length) await load(queue.shift()); });
    await Promise.all(workers);
    finish();
  })();
  // never trap visitors behind the loader on a slow connection
  setTimeout(finish, 12000);
  addEventListener('resize', size);
  size(); loop();
}
}
