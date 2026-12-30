(() => {
  const board = document.querySelector('#mission-sorting');
  const tabs = board.querySelector('.run-tabs');
  const grid = board.querySelector('.mission-groups');
  const popup = board.querySelector('dialog');
  const list = board.querySelector('.mission-list');
  const missions = [...list.querySelectorAll('details')].map(item => {
    const [id, name, score] = [...item.querySelector('summary').children].map(el => el.textContent);
    return {id, name, score, item, tags: item.dataset.actions.split(' ')};
  });
  const groups = {
    actions: [
      ['push', 'Push or turn', 'red'], ['lift', 'Lift', 'green'],
      ['carry', 'Collect or deliver', 'gold'], ['protect', 'Protect', 'blue']
    ],
    runs: [
      ['run1', 'Run 1 · Peek under the leaves', 'blue'],
      ['run2', 'Run 2 · Tree and leaf pickup', 'gold'],
      ['run3', 'Run 3 · Cross the field', 'green'],
      ['run4', 'Run 4 · Opposite home', 'purple'],
      ['run5', 'Run 5 · Upper forest', 'orange'],
      ['run6', 'Run 6 · Seed station', 'sky']
    ],
    points: [
      ['20', '20 points', 'blue', [5,10,11]],
      ['30', '30 points', 'green', [1,3,4,8,9,12,13]],
      ['40', '40 points', 'purple', [7,15]],
      ['each', 'Per item', 'gold', [2,6,14]]
    ]
  };

  function showMission(m) {
    popup.querySelector('h4').textContent = m.id + ' · ' + m.name;
    popup.querySelector(':scope > strong').textContent = m.score;
    popup.querySelector('div').replaceChildren(...[...m.item.querySelectorAll('p')].map(p => p.cloneNode(true)));
    popup.showModal();
  }

  function render(view, selectedRun) {
    grid.replaceChildren();
    tabs.querySelectorAll('button').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.view === view);
      tab.setAttribute('aria-pressed', String(tab.dataset.view === view));
    });
    for (const [key, title, color, numbers] of groups[view]) {
      if (selectedRun && selectedRun !== key) continue;
      const card = document.createElement('div');
      card.className = 'mission-group ' + color;
      const heading = document.createElement('h4');
      heading.textContent = title;
      card.append(heading);
      for (const m of missions) {
        if (numbers ? !numbers.includes(Number(m.id.slice(1))) : !m.tags.includes(key)) continue;
        const badge = document.createElement('button');
        badge.textContent = m.id;
        badge.title = m.name + ' · ' + m.score;
        badge.setAttribute('aria-label', m.id + ' ' + m.name + ', ' + m.score);
        badge.setAttribute('aria-haspopup', 'dialog');
        badge.onclick = () => showMission(m);
        if (key === 'each' || selectedRun) badge.append(' · ' + m.score);
        card.append(badge);
      }
      grid.append(card);
    }
    const hint = selectedRun ? 'Choose “By Run” to see all six runs.' :
      view === 'points' ? 'Maximums include bonuses. M07 depends on the other team.' :
      view === 'runs' ? 'We visit M04 twice. It scores once.' :
      'Some missions use more than one action.';
    board.querySelector('.board-hint').textContent = 'Select a mission for scoring and practice notes. ' + hint;
  }

  tabs.querySelectorAll('button').forEach(tab => tab.onclick = () => render(tab.dataset.view));
  document.querySelectorAll('#strategy [data-run]').forEach(link => {
    link.addEventListener('click', () => render('runs', link.dataset.run));
  });
  render('actions');
  tabs.hidden = false;
  list.hidden = true;
})();
