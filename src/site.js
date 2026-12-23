const kokEl = document.documentElement;
let yolTemizle;
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];

// ---- Mevki seçici
const saha = $('.saha3'), oyuncu = $('.oyuncu-yazi');
$$('.mevki-sec button').forEach(b => b.addEventListener('click', () => {
  saha.dataset.m = oyuncu.dataset.m = b.dataset.m;
  $$('.mevki-sec button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
}));
oyuncu.dataset.m = 'orta';

// ---- Sıradaki maç: tarihi geçeni atla (3 saat maç payı)
const kutu = $('#siradaki'), bitti = m => new Date(m.dataset.t + ':00+03:00').getTime() + 3 * 36e5 <= Date.now();
const gelecek = $$('.gelecek'), sira = gelecek.find(m => !bitti(m));
gelecek.filter(bitti).forEach(m => { $('small', m).textContent += ', sonuç girilmedi'; });
if (sira) {
  const r = sira.dataset.rakip;
  $('.s-rakip', kutu).textContent = sira.dataset.ev === '1' ? `Vega Atletik – ${r}` : `${r} – Vega Atletik`;
  $('.s-zaman', kutu).textContent = $('time', sira).textContent.replace(', ', ', saat ');
} else { $('.s-ust', kutu).textContent = 'Sezon'; $('.s-rakip', kutu).textContent = 'Listedeki maçlar tamamlandı'; $('.s-zaman', kutu).textContent = ''; }

// ---- Fotoğraf büyütme
const d = $('.buyut'), im = $('img', d);
$$('[data-buyuk]').forEach(b => b.addEventListener('click', () => { im.src = b.dataset.buyuk; im.alt = $('img', b).alt; d.showModal(); }));
d.addEventListener('click', ev => { if (ev.target !== im) d.close(); });

// ---- Menü: aşağı inerken çekilir, yukarı çıkarken gelir
let sonY = 0; const ust = $('.ust');
addEventListener('scroll', () => { const y = scrollY; ust.classList.toggle('sakli', y > 200 && y > sonY); ust.classList.toggle('dolu', y > 200); sonY = y; }, { passive: true });
ust.addEventListener('focusin', () => ust.classList.remove('sakli'));

if (window.gsap && kokEl.classList.contains('hareket')) animasyon(); else { kokEl.classList.remove('acilista', 'hareket'); yolCiz(); }

function animasyon() {
  gsap.registerPlugin(ScrollTrigger);
  acilis();
  // Başlıklar: kelimeler sırayla yükselir ve genişler
  $$('h2').forEach(h => { const k = $$('.kl > span', h); if (k.length) gsap.from(k, { yPercent: 115, rotate: 5, '--w': 70, duration: 1, stagger: .08, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 84%' } }); });
  // Dekupe figürler: kaydırmayla derinlik
  const kay = (s, v, t) => gsap.fromTo(s, v[0], { ...v[1], ease: 'none', scrollTrigger: { trigger: t || s, start: 'top bottom', end: 'bottom top', scrub: .6 } });
  gsap.to('.kahraman img', { yPercent: 14, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.giris', start: 'top top', end: 'bottom top', scrub: .5 } });
  gsap.to('.giris .satir:nth-child(1)', { xPercent: -9, ease: 'none', scrollTrigger: { trigger: '.giris', start: 'top top', end: 'bottom top', scrub: .5 } });
  gsap.to('.giris .satir:nth-child(2)', { xPercent: 7, ease: 'none', scrollTrigger: { trigger: '.giris', start: 'top top', end: 'bottom top', scrub: .5 } });
  gsap.from('.hoca', { xPercent: -35, rotate: -7, opacity: 0, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: '.antrenor', start: 'top 65%' } });
  gsap.from('.odak', { xPercent: 30, opacity: 0, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: '.oyuncu', start: 'top 65%' } });
  kay('.hoca img', [{ y: 50 }, { y: -50 }], '.hoca'); kay('.odak img', [{ y: 60 }, { y: -40 }], '.odak');
  gsap.fromTo('.diploma figure', { rotate: 9, yPercent: 25 }, { rotate: -5, yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.diploma', start: 'top bottom', end: 'bottom top', scrub: .6 } });
  gsap.from('.sevinc img', { yPercent: 60, duration: 1, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.sevinc', start: 'top 75%' } });
  // Sayılar
  $$('[data-say]').forEach(s => { const n = +s.dataset.say, o = { v: 0 }; gsap.to(o, { v: n, duration: 1.2, ease: 'power2.out', onUpdate: () => { s.textContent = Math.round(o.v); }, scrollTrigger: { trigger: s, start: 'top 88%' } }); });
  // File yukarıdan aşağı örülür
  gsap.from('.file', { clipPath: 'inset(0 0 100% 0)', ease: 'none', scrollTrigger: { trigger: '.ralli', start: 'top 70%', end: 'bottom 60%', scrub: .5 } });
  // Setler top gibi düşer
  $$('.mac').forEach(m => gsap.from($$('.setler i', m), { y: -46, opacity: 0, duration: .7, stagger: .06, ease: 'bounce.out', scrollTrigger: { trigger: m, start: 'top 92%' } }));
  gsap.from('.zemin', { rotateX: 0, scale: .8, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.saha3', start: 'top 85%' } });
  // Galeri: her kare ayrı hızda
  $$('.galeri li').forEach((li, i) => {
    gsap.fromTo(li, { y: [40, 120, 70, 130, 30, 90][i] }, { y: [-40, -110, -30, -90, -60, -20][i], ease: 'none', scrollTrigger: { trigger: '.galeri', start: 'top bottom', end: 'bottom top', scrub: .7 } });
    gsap.from($('button', li), { clipPath: i % 2 ? 'inset(0 100% 0 0)' : 'inset(100% 0 0 0)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: li, start: 'top 90%' } });
  });
  gsap.from('.belgeler li', { xPercent: 12, opacity: 0, duration: .9, stagger: .14, ease: 'power3.out', scrollTrigger: { trigger: '.belgeler', start: 'top 80%' } });
  // Son logo çizilir
  const s = $$('.son-logo path[class^="l-"]'); s.forEach(p => { const L = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.iletisim', start: 'top 75%', end: 'bottom bottom', scrub: .5 } }); });
  // İmleç: kahraman hafifçe karşılık verir
  if (matchMedia('(pointer:fine)').matches) {
    const kx = gsap.quickTo('.kahraman', 'x', { duration: .9, ease: 'power3' }), ax = gsap.quickTo('.giris h1', 'x', { duration: 1.1, ease: 'power3' });
    $('.giris').addEventListener('pointermove', e => { const p = e.clientX / innerWidth - .5; kx(p * 34); ax(p * -20); });
  }
  yolCiz();
  ScrollTrigger.addEventListener('refresh', yolCiz);
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
}

// ---- Açılış: logo çizilir, top düşer, logo menüdeki yerine uçar, isim genişleyerek gelir
function acilis() {
  const harf = $$('.harf i'), a = $('.acilis'), l = $('.acilis .logo');
  const sahne = gsap.timeline({ defaults: { ease: 'power4.out' } });
  const isim = gsap.timeline().from(harf, { yPercent: 118, duration: 1.1, stagger: .045, ease: 'power4.out' }, 0)
    .fromTo('.giris h1', { '--w': 62 }, { '--w': 118, duration: 1.5, ease: 'elastic.out(1,.6)' }, .15)
    .from('.kahraman', { yPercent: 60, rotate: 7, opacity: 0, duration: 1.3, ease: 'power4.out' }, .2)
    .from('.giris-alt > *', { y: 40, opacity: 0, duration: .8, stagger: .12 }, .75)
    .from('.ust nav a', { y: -30, opacity: 0, duration: .5, stagger: .05 }, .6);
  if (!kokEl.classList.contains('acilista')) { sahne.add(isim); return; }
  const c = ['.l-c', '.l-g', '.l-k'].map(s => $(s, l)); c.forEach(p => { const L = p.getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
  const hedef = $('.marka .logo'), marka = $('.marka');
  gsap.set(marka, { autoAlpha: 0 });
  const kutuFark = () => { const h = hedef.getBoundingClientRect(), b = l.getBoundingClientRect(); return { x: h.left - b.left, y: h.top - b.top, s: h.width / b.width }; };
  sahne.to(c[0], { strokeDashoffset: 0, duration: .8, ease: 'power2.inOut' }, .1)
    .to(c[1], { strokeDashoffset: 0, duration: .7, ease: 'power2.inOut' }, .35)
    .to(c[2], { strokeDashoffset: 0, duration: .25, ease: 'power2.out' }, .95)
    .from($('.l-top', l), { y: -innerHeight * .9, rotate: -300, transformOrigin: '50% 50%', duration: 1, ease: 'bounce.out' }, .75)
    .to(l, { scaleY: .94, scaleX: 1.04, duration: .09, yoyo: true, repeat: 1, ease: 'power1.inOut', transformOrigin: '50% 100%' }, 1.1)
    .add(() => { const f = kutuFark(); gsap.to(l, { x: f.x, y: f.y, scale: f.s, transformOrigin: '0 0', duration: .9, ease: 'power3.inOut', onComplete: bitir }); }, 1.95)
    .add(isim, 2.25);
  function bitir() { gsap.set(marka, { autoAlpha: 1 }); kokEl.classList.remove('acilista'); a.remove(); gsap.from('.marka span', { x: -14, opacity: 0, duration: .5 }); }
  const gec = () => sahne.timeScale(4);
  a.addEventListener('pointerdown', gec, { once: true }); addEventListener('keydown', gec, { once: true }); addEventListener('wheel', gec, { once: true, passive: true });
}

// ---- Gezen top: bölümlerdeki duraklardan geçen tek yol, sonda logodaki yerine oturur
function yolCiz() {
  yolTemizle?.();
  const ana = $('main'), svg = $('.iz'), gezen = $('.gezen'), W = ana.clientWidth, H = ana.scrollHeight, y0 = ana.getBoundingClientRect().top + scrollY;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px';
  const boyBuyuk = $('.son-logo .logo').getBoundingClientRect().width;
  const n = $$('.yol').map(p => { let r = p.getBoundingClientRect(), y = r.top + scrollY - y0, x = p.dataset.x ? W * (W < 900 ? p.dataset.m : p.dataset.x) : r.left + r.width / 2; return { x, y, el: p.dataset.ralli !== undefined ? p.parentElement : null }; });
  // Eğri formülle örneklenir: getPointAtLength uzun yolda saniyeler sürüp açılışı kilitliyordu
  let yolD = `M${n[0].x} ${n[0].y}`, L = 0; const tablo = [[n[0].y, n[0].x, 0]];
  for (let i = 1; i < n.length; i++) {
    const a = n[i - 1], b = n[i], k = (b.y - a.y) * .5, ADIM = 48;
    yolD += `C${a.x} ${a.y + k} ${b.x} ${b.y - k} ${b.x} ${b.y}`;
    for (let j = 1; j <= ADIM; j++) {
      const t = j / ADIM, u = 1 - t, p0 = u * u * u, p1 = 3 * u * u * t, p2 = 3 * u * t * t, p3 = t * t * t;
      const x = (p0 + p1) * a.x + (p2 + p3) * b.x, y = p0 * a.y + p1 * (a.y + k) + p2 * (b.y - k) + p3 * b.y, o = tablo.at(-1);
      L += Math.hypot(x - o[1], y - o[0]); tablo.push([y, x, L]);
    }
  }
  const soluk = $('.iz-soluk'), parlak = $('.iz-parlak'); soluk.setAttribute('d', yolD); parlak.setAttribute('d', yolD); parlak.setAttribute('pathLength', L);
  parlak.style.strokeDasharray = L;
  const bul = y => { let lo = 0, hi = tablo.length - 1; if (y <= tablo[0][0]) return tablo[0]; if (y >= tablo[hi][0]) return tablo[hi]; while (hi - lo > 1) { const m = lo + hi >> 1; tablo[m][0] <= y ? lo = m : hi = m; } const [ya, xa, sa] = tablo[lo], [yb, xb, sb] = tablo[hi], t = (y - ya) / (yb - ya || 1); return [y, xa + (xb - xa) * t, sa + (sb - sa) * t]; };
  const hareketli = kokEl.classList.contains('hareket'), son = n.at(-1), ilk = n[0];
  const kucuk = gezen.offsetWidth, buyuk = boyBuyuk * 54 / 200;
  let simdi = null, raf = 0;
  const kare = () => {
    raf = 0; const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight), p = Math.min(1, scrollY / maxS);
    const f0 = ilk.y + y0, f1 = son.y + y0 - maxS, hedefY = hareketli ? scrollY + f0 + (f1 - f0) * p - y0 : son.y;
    simdi = simdi === null || !hareketli ? hedefY : simdi + (hedefY - simdi) * .16;
    const [y, x, s] = bul(simdi), b = Math.max(0, 1 - (son.y - y) / 320), olc = 1 + (buyuk / kucuk - 1) * b * b;
    gezen.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${olc}) rotate(${(s - L) * .32}deg)`;
    parlak.style.strokeDashoffset = L - s;
    n.forEach(k => k.el?.classList.toggle('vuruldu', y >= k.y - 6));
    if (Math.abs(hedefY - simdi) > .4) iste();
  };
  const iste = () => { raf ||= requestAnimationFrame(kare); };
  addEventListener('scroll', iste, { passive: true }); kare();
  let bekle; const boy = () => { clearTimeout(bekle); bekle = setTimeout(yolCiz, 200); }; if (!hareketli) addEventListener('resize', boy);
  yolTemizle = () => { cancelAnimationFrame(raf); removeEventListener('scroll', iste); removeEventListener('resize', boy); };
}
