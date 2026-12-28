(() => {
  const gallery = document.querySelector('#season-gallery');
  const filters = gallery.querySelector('.photo-filters');
  const photos = [...gallery.querySelectorAll('[data-group]')];
  const viewer = gallery.querySelector('dialog');
  const image = viewer.querySelector('img');
  const count = viewer.querySelector('span');
  const [previous, next, close] = viewer.querySelectorAll('button');
  let visible = photos;
  let index = 0;

  filters.hidden = false;
  for (const button of filters.children) {
    button.onclick = () => {
      const group = button.dataset.filter;
      for (const option of filters.children) {
        option.setAttribute('aria-pressed', String(button === option));
      }
      for (const photo of photos) {
        photo.hidden = group !== 'all' && photo.dataset.group !== group;
      }
      visible = photos.filter(photo => !photo.hidden);
    };
  }

  if (!viewer.showModal) return;
  function show(position) {
    index = (position + visible.length) % visible.length;
    image.src = visible[index].href;
    image.alt = visible[index].querySelector('img').alt;
    count.textContent = (index + 1) + ' / ' + visible.length;
  }

  for (const photo of photos) {
    photo.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(visible.indexOf(photo));
      viewer.showModal();
    };
  }
  previous.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  close.onclick = () => viewer.close();
  viewer.onclick = event => {
    if (event.target === viewer) viewer.close();
  };
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  };
})();
