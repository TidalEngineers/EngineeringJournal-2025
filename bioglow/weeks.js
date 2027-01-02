(() => {
  const reader = document.querySelector('#weekly-reader');
  if (!reader.showModal) return;
  const pages = document.querySelector('#week-pages');
  const entries = [...pages.children];
  const reading = reader.querySelector('.week-reading');
  const months = reader.querySelector('.week-months');
  const picker = reader.querySelector('select');
  const [close, previous, next] = reader.querySelectorAll('button');
  const count = reader.querySelector('.week-foot span');
  const opener = document.querySelector('#open-weeks');
  const monthOf = entry => entry.querySelector('time').textContent.replace('Week of ', '').slice(0, 3);
  let current = 0;
  let returnURL = location.href;

  entries.forEach((entry, index) => {
    const month = monthOf(entry);
    if (!index || month !== monthOf(entries[index - 1])) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = month;
      button.onclick = () => show(index);
      months.append(button);
    }
    const title = entry.querySelector('h3').textContent;
    picker.add(new Option('Week ' + (index + 1) + ' · ' + title, index));
    entry.hidden = true;
  });
  reading.append(pages);
  opener.setAttribute('aria-haspopup', 'dialog');

  function show(index) {
    if (!reader.open) {
      returnURL = location.hash.startsWith('#journal-entry-') ? location.href.split('#')[0] : location.href;
      reader.showModal();
    }
    entries[current].hidden = true;
    current = index;
    const entry = entries[index];
    entry.hidden = false;
    picker.selectedIndex = index;
    for (const month of months.children) {
      month.setAttribute('aria-pressed', String(month.textContent === monthOf(entry)));
    }
    previous.disabled = index === 0;
    next.disabled = index === entries.length - 1;
    count.textContent = (index + 1) + ' / ' + entries.length;
    reading.scrollTop = 0;
    history.replaceState(history.state, '', '#' + entry.id);
  }

  function fromBookmark() {
    const index = entries.findIndex(entry => '#' + entry.id === location.hash);
    if (index >= 0) show(index);
    else if (reader.open) reader.close();
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (reader.contains(link)) {
      reader.close();
      return;
    }
    const index = entries.findIndex(entry => '#' + entry.id === link.hash);
    if (index >= 0 || link.matches('.journal-nav a[href="#season-2026"]')) {
      event.preventDefault();
      show(index >= 0 ? index : current);
    }
  });
  picker.onchange = () => show(picker.selectedIndex);
  previous.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  close.onclick = () => reader.close();
  reader.addEventListener('close', () => {
    if (!reader.open && location.hash.startsWith('#journal-entry-')) {
      history.replaceState(history.state, '', returnURL);
    }
  });
  window.addEventListener('hashchange', fromBookmark);
  fromBookmark();
})();
