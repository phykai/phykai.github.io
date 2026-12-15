// Keep the scroll position visible even on systems that hide native scrollbars.
(() => {
  if (!window.ResizeObserver || !window.PointerEvent) return;
  const list = document.querySelector('.news-list');
  const bar = document.querySelector('.news-scrollbar');
  const thumb = bar.firstElementChild;
  let travel = 0;
  let grabOffset = 0;

  function updatePosition() {
    const range = list.scrollHeight - list.clientHeight;
    const progress = range ? Math.max(0, Math.min(1, list.scrollTop / range)) : 0;
    thumb.style.transform = 'translateY(' + travel * progress + 'px)';
  }

  function sync() {
    bar.hidden = list.scrollHeight <= list.clientHeight;
    if (bar.hidden) return;
    const height = Math.max(24, bar.clientHeight * list.clientHeight / list.scrollHeight);
    travel = bar.clientHeight - height;
    thumb.style.height = height + 'px';
    updatePosition();
  }

  function seek(event) {
    if (travel <= 0) return;
    const offset = event.clientY - bar.getBoundingClientRect().top - grabOffset;
    list.scrollTop = offset / travel * (list.scrollHeight - list.clientHeight);
  }

  bar.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    const rect = thumb.getBoundingClientRect();
    grabOffset = event.target === thumb ? event.clientY - rect.top : rect.height / 2;
    bar.setPointerCapture(event.pointerId);
    seek(event);
  });
  bar.addEventListener('pointermove', event => {
    if (bar.hasPointerCapture(event.pointerId)) seek(event);
  });

  const observer = new ResizeObserver(sync);
  observer.observe(list);
  observer.observe(bar);
  for (const item of list.children) observer.observe(item);
  list.addEventListener('scroll', updatePosition, { passive: true });
  sync();
})();
