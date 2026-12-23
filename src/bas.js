// İlk boyamadan önce çalışır: açılış yalnız hareket isteniyorsa ve sayfa başından giriliyorsa oynar
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const k = document.documentElement, geri = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  k.classList.add('hareket');
  if (!location.hash && !geri) { history.scrollRestoration = 'manual'; k.classList.add('acilista'); addEventListener('load', () => setTimeout(() => { history.scrollRestoration = 'auto'; }, 4000)); }
  // Betik yüklenmezse açılış perdesi sayfayı kilitlemesin
  setTimeout(() => { if (!window.gsap) k.classList.remove('acilista', 'hareket'); }, 5000);
}
