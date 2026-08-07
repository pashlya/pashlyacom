// Minimal lightbox for .shots galleries. Progressive enhancement:
// without JS the links open the full image in a new tab.
(() => {
  const links = [...document.querySelectorAll('.shots__track a')];
  if (!links.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML =
    '<button class="lightbox__close" aria-label="Close">×</button>' +
    '<button class="lightbox__prev" aria-label="Previous">←</button>' +
    '<img alt="">' +
    '<button class="lightbox__next" aria-label="Next">→</button>';
  document.body.appendChild(box);

  const img = box.querySelector('img');
  let i = 0;

  const show = (n) => {
    i = (n + links.length) % links.length;
    img.src = links[i].href;
    img.alt = links[i].querySelector('img').alt;
  };
  const open = (n) => { show(n); box.classList.add('is-open'); document.body.style.overflow = 'hidden'; };
  const close = () => { box.classList.remove('is-open'); document.body.style.overflow = ''; };

  links.forEach((a, n) => a.addEventListener('click', (e) => { e.preventDefault(); open(n); }));
  box.querySelector('.lightbox__close').addEventListener('click', close);
  box.querySelector('.lightbox__prev').addEventListener('click', () => show(i - 1));
  box.querySelector('.lightbox__next').addEventListener('click', () => show(i + 1));
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  document.addEventListener('keydown', (e) => {
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
