(() => {
  const links = [...document.querySelectorAll('.day151-scenes a')];
  const dialog = document.createElement('dialog');
  if (!links.length || !dialog.showModal) return;

  dialog.className = 'day151-viewer';
  dialog.setAttribute('aria-label', '查看大图，左右方向键切换，按 Esc 或点击关闭');
  const image = new Image();
  const caption = document.createElement('div');
  caption.setAttribute('aria-live', 'polite');
  dialog.append(image, caption);
  document.body.append(dialog);

  let current = 0;
  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = image.alt + '　' + (current + 1) + ' / ' + links.length;
    if (!dialog.open) dialog.showModal();
  }
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
  }));
  dialog.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
