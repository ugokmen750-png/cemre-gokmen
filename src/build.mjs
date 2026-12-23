import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { imageSize } from './olcu.mjs';
import * as d from './data.mjs';
const kok = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(kok, 'public');
const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const img = (ad, alt, sizes, ek = 'loading="lazy" decoding="async"') => {
  const [b, k] = [1400, 720].map(w => imageSize(path.join(pub, 'img', `${ad}-${w}.webp`)));
  return `<img src="img/${ad}-720.webp" srcset="img/${ad}-720.webp ${k.w}w${b.w > k.w ? `, img/${ad}-1400.webp ${b.w}w` : ''}" sizes="${sizes}" width="${b.w}" height="${b.h}" alt="${e(alt)}" ${ek}>`;
};
const url = d.site.url.replace(/\/$/, '');
const isaret = fs.readFileSync(path.join(kok, 'src/isaret.svg.txt'), 'utf8');
const logo = (sinif = '') => `<svg class="logo ${sinif}" viewBox="0 0 200 200" aria-hidden="true">${isaret}</svg>`;
const top = `<svg viewBox="126 16 54 54" aria-hidden="true">${isaret.slice(isaret.indexOf('<g class="l-top">'))}</svg>`;
const harfler = s => `<span class="satir" aria-hidden="true">${[...s].map(h => `<span class="harf"><i>${h}</i></span>`).join('')}</span>`;
const kelime = s => s.split(' ').map(k => `<span class="kl"><span>${k}</span></span>`).join(' ');
const h2 = s => `<h2>${kelime(s)}</h2>`;
const gun = t => new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(t + 'Z'));
const setler = (n, c) => `<i class="${c}"></i>`.repeat(n);
const ev = m => m.ev ? 'evinde' : 'deplasmanda';
const mac = m => { const w = m.v > m.r;
  return `<li class="mac${w ? ' kazandi' : ''}"><time datetime="${m.t}+03:00">${gun(m.t)}</time><span class="rakip">${e(m.rakip)}<small>${ev(m)}${w ? ', galibiyet' : ''}</small></span><span class="setler" aria-hidden="true">${setler(m.v, 'al')}${setler(m.r, 'ver')}</span><b>${m.v}–${m.r}</b></li>`; };
const kal = m => `<li class="gelecek" data-t="${m.t}" data-rakip="${e(m.rakip)}" data-ev="${m.ev ? 1 : 0}"><time datetime="${m.t}+03:00">${gun(m.t)}, ${m.t.slice(11)}</time><span class="rakip">${e(m.rakip)}<small>${ev(m)}</small></span></li>`;
const oynanan = d.maclar.filter(m => m.v !== undefined), kalan = d.maclar.filter(m => m.v === undefined), ilk = kalan[0];
const ig = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/></svg>`;
const aciklama = 'Voleybol antrenörü ve oyuncu Cemre Gökmen: Vega Atletik koordinatörü, U18 ve U15 başantrenörü, Kadınlar 2. Lig takımının 21 numarası. Ankara.';
// İçerik değişince adres de değişsin, tarayıcı eski dosyayı göstermesin
const surum = f => `${f}?v=${createHash('md5').update(fs.readFileSync(path.join(kok, 'src', f))).digest('hex').slice(0, 8)}`;
const ogGorsel = `${url ? url + '/' : ''}img/og.jpg?v=${createHash('md5').update(fs.readFileSync(path.join(pub, 'img/og.jpg'))).digest('hex').slice(0, 8)}`;
const yol = (x, m, stil = '') => `<span class="yol" data-x="${x}" data-m="${m}"${stil ? ` style="${stil}"` : ''}></span>`; // x: masaüstü, m: mobil (genişlik oranı)

const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cemre Gökmen, voleybol antrenörü ve oyuncu</title>
<meta name="description" content="${aciklama}">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; base-uri 'none'; form-action 'none'; object-src 'none'">
<meta name="theme-color" content="#4420a0">
<meta property="og:title" content="Cemre Gökmen, voleybol antrenörü ve oyuncu">
<meta property="og:description" content="${aciklama}">
<meta property="og:type" content="profile"><meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Cemre Gökmen">
${url ? `<meta property="og:url" content="${url}/">` : ''}
<meta property="og:image" content="${ogGorsel}">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Cemre Gökmen logosu ve sarı 21 numaralı formasıyla topa uzanan Cemre Gökmen">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${ogGorsel}">
${url ? `<link rel="canonical" href="${url}/">` : ''}
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/archivo-latin-standard-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${surum('site.css')}">
<script src="${surum('bas.js')}"></script>
<script src="gsap.min.js" defer></script><script src="ScrollTrigger.min.js" defer></script><script src="${surum('site.js')}" defer></script>
</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>
<div class="acilis" aria-hidden="true">${logo()}</div>
<header class="ust">
  <a class="marka" href="#bas" aria-label="Cemre Gökmen, sayfa başı">${logo()}<span>Cemre<br>Gökmen</span></a>
  <nav aria-label="Bölümler"><a href="#antrenor">Antrenör</a><a href="#kariyer">Kariyer</a><a href="#oyuncu">Oyuncu</a><a href="#sezon">Sezon</a><a href="#iletisim">İletişim</a></nav>
</header>
<main id="icerik">
<svg class="iz" aria-hidden="true"><path class="iz-soluk"/><path class="iz-parlak"/></svg>
<div class="gezen" aria-hidden="true">${top}</div>

<section class="giris" id="bas">
  <h1 aria-label="Cemre Gökmen">${harfler('Cemre')}${harfler('Gökmen')}</h1>
  <figure class="kahraman">${img('d-smac', 'Cemre Gökmen 21 numaralı sarı Vega Atletik formasıyla topa uzanıyor', '(min-width:900px) 52vh, 80vw', 'fetchpriority="high"')}</figure>
  <div class="giris-alt"><p>Vega Atletik altyapısında başantrenör, A&nbsp;takımda 21&nbsp;numara.</p><a class="dugme" href="#iletisim">İletişime geç</a></div>
  ${yol(.52, .8, 'bottom:14%')}
</section>

<section class="antrenor kap" id="antrenor">
  <figure class="hoca">${img('d-hoca', 'Cemre Gökmen kırmızı kapüşonlusuyla antrenmanı izliyor', '(min-width:900px) 44vw, 90vw')}</figure>
  <div class="antrenor-yazi">
    ${h2('Sekiz sezondur antrenör')}
    <p>Antrenörlüğe 2019’da Üçpas’ın altyapısında yardımcı olarak başladı. Hacettepe Üniversitesi’nin erkek takımını iki yıl başantrenör olarak çalıştırdı. Şimdi Vega Atletik’in koordinatörü ve iki altyapı takımının başantrenörü.</p>
    <dl class="takimlar"><div><dt>U<span data-say="18">18</span></dt><dd>Vega Atletik,<br>2023’ten beri</dd></div><div><dt>U<span data-say="15">15</span></dt><dd>Vega Atletik Midi,<br>2024’ten beri</dd></div></dl>
  </div>
  ${yol(.4, .955, 'top:24%')}${yol(.85, .955, 'bottom:12%')}
  <div class="diploma"><figure>${img('mezuniyet', 'Cemre Gökmen Hacettepe Üniversitesi Spor Bilimleri Fakültesi önünde kepini havaya atıyor', '(min-width:900px) 22vw, 50vw')}</figure><p><strong>İşin okulunu da okudu.</strong> Hacettepe Üniversitesi’nde Beden Eğitimi ve Spor Öğretmenliği bölümünü 2024 yazında bitirdi.</p></div>
  <div class="belgeler"><h3>Uluslararası ve ulusal antrenörlük belgeleri</h3><ul>${d.belgeler.map(b => `<li><strong>${e(b.ad)}</strong><span>${e(b.yer)}</span></li>`).join('')}</ul><p>Maç analizinde DataVolley kullanıyor.</p></div>
</section>

<section class="kap" id="kariyer">
  ${h2('Aynı filenin iki tarafı')}
  <div class="ralli">
    <div class="file" aria-hidden="true"></div>
    <p class="taraf sol">Antrenör</p><p class="taraf sag">Oyuncu</p>
    <ol>${d.ralli.map(r => `<li class="vurus ${r.k === 'a' ? 'sol' : 'sag'}"><span class="yol" data-ralli></span><span class="yil">${r.y}</span><strong>${e(r.yer)}</strong><span>${e(r.rol)}<span class="gizli">, ${r.k === 'a' ? 'antrenör' : 'oyuncu'} tarafı</span></span></li>`).join('')}</ol>
  </div>
</section>

<section class="oyuncu kap" id="oyuncu">
  <div class="oyuncu-yazi">
    ${h2('Çaprazdan ortaya geçti')}
    <p>Vega’daki ilk iki sezonunu pasör çaprazında oynadı. Bu sezon, Çankırı yıllarındaki mevkisine, orta oyunculuğa döndü. Boyu 178&nbsp;cm.</p>
    <div class="mevki-sec" role="group" aria-label="Mevki seç"><button type="button" aria-pressed="true" data-m="orta">Orta oyuncu</button><button type="button" aria-pressed="false" data-m="capraz">Pasör çaprazı</button></div>
    <div class="saha3" data-m="orta" role="img" aria-label="Voleybol sahasında seçilen mevkinin ön hattaki yeri">
      <div class="zemin"><span class="ucmetre"></span><i style="--x:17%;--y:17%"></i><i style="--x:50%;--y:17%" class="es-orta"></i><i style="--x:83%;--y:17%" class="es-capraz"></i><i style="--x:17%;--y:66%"></i><i style="--x:50%;--y:80%"></i><i style="--x:83%;--y:66%"></i><span class="golge"></span></div>
      <span class="ag"></span><b class="no">21</b>
    </div>
    <p class="m-orta">Filenin ortasında durur. Rakibin her hücumunda bloğa koşar, hücumda pasörden kısa ve hızlı top alır.</p>
    <p class="m-capraz">Dizilişte pasörün tam karşısında yer alır. Ağırlıkla sahanın sağından hücum eder, rakip smaçörün karşısında blok kurar.</p>
  </div>
  <figure class="odak">${img('d-odak', 'Cemre Gökmen sarı 21 numaralı formasıyla, elleri belinde maça odaklanmış', '(min-width:900px) 46vw, 90vw')}</figure>
  ${yol(.58, .955, 'top:30%')}${yol(.6, .955, 'bottom:6%')}
</section>

<section class="kap" id="sezon">
  <div class="siradaki" id="siradaki"><p class="s-ust">Sıradaki maç</p><h2 class="s-rakip">Vega Atletik – ${e(ilk.rakip)}</h2><p class="s-zaman">${gun(ilk.t)}, saat ${ilk.t.slice(11)}</p></div>
  ${yol(.88, .955, 'top:9rem')}
  <div class="sezon-ic">${yol(.567, .97, 'top:42%')}${yol(.567, .97, 'top:96%')}
    <div class="oynanan"><h3>2. Lig’de bu sezon</h3><p>Uzman Posta Kadınlar 2. Ligi, 11. Grup. Dolu toplar Vega’nın, boşlar rakibin aldığı setler.</p><ul>${oynanan.map(mac).join('')}</ul></div>
    <div class="kalan"><figure class="sevinc">${img('d-sevinc', 'Cemre Gökmen kazanılan sayıya bağırarak seviniyor', '(min-width:900px) 30vw, 60vw')}</figure><h3>Kalan maçlar</h3><ul>${kalan.map(kal).join('')}</ul><p class="kaynak">Fikstür ve skorlar: Volleybox, ${d.macTarihi}.</p></div>
  </div>
</section>

<section class="kap" id="galeri">
  ${h2('Maç gününden kareler')}
  <ul class="galeri">${d.galeri.map(x => `<li><button type="button" data-buyuk="img/${x.g}-1400.webp" aria-label="Büyüt: ${e(x.alt)}">${img(x.g, x.alt, '(min-width:900px) 40vw, 60vw')}</button></li>`).join('')}</ul>
  ${yol(.94, .955, 'top:3rem')}${yol(.72, .955, 'bottom:0')}
</section>

<section class="iletisim kap" id="iletisim">
  <div>
    ${h2('Voleybola başlamak isteyen var mı?')}
    <p>Vega Atletik 6–17 yaş için voleybol kursu açıyor. Antrenmanlar İncek’te, Ufuk Üniversitesi Dr. Orhan Girgin Spor Merkezi’nde.</p>
    <a class="dugme" href="tel:${d.kulup.telHref}">Kulübü ara: ${d.kulup.tel}</a>
    <ul class="sosyal"><li><a href="${d.instagram}" rel="noopener" target="_blank">${ig}<span>@cemregokmenn</span></a></li><li><a href="${d.kulup.instagram}" rel="noopener" target="_blank">${ig}<span>@vegasporkulubu</span></a></li></ul>
  </div>
  <div class="son-logo">${logo('buyuk')}<span class="yol" data-son></span></div>
</section>
</main>
<footer class="kap"><p>Cemre Gökmen, Ankara</p><p>Kariyer bilgileri özgeçmişinden, mevki ve fikstür Volleybox’tan, fotoğraflar kendi Instagram hesabından.</p></footer>
<dialog class="buyut" aria-label="Fotoğraf"><button type="button" class="kapat">Kapat</button><img alt=""></dialog>
</body></html>`;
fs.writeFileSync(path.join(pub, 'index.html'), html);
for (const f of ['site.css', 'site.js', 'bas.js']) fs.copyFileSync(path.join(kok, 'src', f), path.join(pub, f));
fs.writeFileSync(path.join(pub, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="44" fill="#4420a0"/><g transform="translate(22 22) scale(.78)" color="#fff">${isaret.replaceAll('var(--sari)', '#ffc81f').replaceAll('var(--mor)', '#4420a0')}</g></svg>`);
fs.writeFileSync(path.join(pub, 'robots.txt'), 'User-agent: *\nAllow: /\n');
fs.writeFileSync(path.join(pub, '404.html'), `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Sayfa bulunamadı</title>${url ? `<base href="${url}/">` : ''}<link rel="stylesheet" href="site.css"><body class="kap dort">${logo()}<h1>Top dışarıda</h1><p>Aradığın sayfa burada yok.</p><a class="dugme" href="./">Ana sayfaya dön</a></body></html>`);
console.log('tamam', (html.length / 1024).toFixed(1) + ' KB');
