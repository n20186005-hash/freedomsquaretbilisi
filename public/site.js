// სერვის-ვორკერის რეგისტრაცია (PWA / ოფლაინ ქეშირება). ანალიტიკა არ ჩაიტვირთება.
(() => {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:') return;
  if (!['freedomsquaretbilisi.com', 'www.freedomsquaretbilisi.com'].includes(location.hostname)) return;
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
})();
