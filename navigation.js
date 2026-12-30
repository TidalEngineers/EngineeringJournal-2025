// Section IDs are shared across seasons so bookmarks and season changes agree.
const bar = document.querySelector('.journal-nav');
const bio = document.body.dataset.season === 'bioglow';
const other = bio ? 'unearthed' : 'bioglow';
const groups = [
  ['Robot Design', 'design', 'mission-sorting', ...(bio ? ['strategy'] : []), 'cad-design', 'motor-setups', 'testing-accuracy',
    'attachments', ...(bio ? [] : ['strategy']), 'workflow', 'mission-runs', ...(bio ? ['reliability'] : []), 'mechanical', 'pid'],
  ['Innovation', 'innovation-project', 'problem', 'research', 'existing-solutions',
    'initial-idea', 'expert-feedback', 'our-solution', 'iteration', 'feedback-round-2', 'impact']
];
const topics = ['mentors-support', 'core-values', 'season-gallery'];
const labels = {
  design: 'Robot Design', 'mission-sorting': 'Mission Analysis', 'cad-design': bio ? 'Robot frame' : 'CAD Design', 'motor-setups': bio ? 'Motors & sensors' : 'Different Motors', reliability: 'Run Reliability',
  'testing-accuracy': 'Testing for Accuracy', attachments: 'Attachments',
  strategy: 'Mission Strategy', workflow: 'Workflow', 'mission-runs': 'Mission Runs',
  mechanical: 'Mechanical & Programming', pid: 'Programming & PID',
  'innovation-project': 'Innovation Project', problem: 'Problem Identification',
  research: 'Research', 'existing-solutions': 'Existing Solutions',
  'expert-feedback': bio ? 'Expert Interviews' : 'Expert Feedback',
  'initial-idea': bio ? 'Our Original Idea' : 'Initial Idea', 'our-solution': 'Improved Lumino Scout', iteration: 'Prototyping',
  'feedback-round-2': 'Testing & Feedback', impact: 'Impact',
  'community-outreach': 'Community Outreach', 'mentors-support': 'Coaches & Mentors',
  'core-values': 'Core Values', 'season-gallery': 'Gallery'
};
const link = id => '<a href="#' + id + '">' + labels[id] + '</a>';
const menu = (name, links) => '<details><summary>' + name + '</summary><div>' + links + '</div></details>';
bar.innerHTML = menu(bio ? 'Bioglow 2026/27' : 'Unearthed 2025/26',
  '<a class="switch" href="../' + other + '/">' + (bio ? 'Unearthed 2025/26' : 'Bioglow 2026/27') +
  '</a><a href="../">Team Homepage</a>') +
  '<button type="button" aria-expanded="false" aria-controls="topics">Menu ☰</button>' +
  '<div id="topics"><a href="#season-' + (bio ? '2026' : '2025') + '">Journal</a>' +
  groups.map(([name, ...ids]) => menu(name, ids.filter(id => document.getElementById(id)).map(link).join(''))).join('') +
  menu('Community Outreach', link('community-outreach') +
    '<a href="../game/">Play Midnight Rescue</a>') +
  topics.map(link).join('') + '</div>';

const toggle = bar.querySelector('button');
function closeMenus(keep) {
  for (const item of bar.querySelectorAll('details')) {
    if (item !== keep) item.open = false;
  }
  if (!keep?.closest('#topics')) toggle.setAttribute('aria-expanded', 'false');
}
document.addEventListener('click', event => {
  if (event.target === toggle) {
    const show = toggle.getAttribute('aria-expanded') === 'false';
    closeMenus();
    toggle.setAttribute('aria-expanded', String(show));
  } else {
    closeMenus(event.target.closest('.journal-nav summary')?.parentElement);
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (toggle.getAttribute('aria-expanded') === 'true') toggle.focus();
  else bar.querySelector('details[open] summary')?.focus();
  closeMenus();
});
bar.addEventListener('focusout', e => {
  if (e.relatedTarget && !bar.contains(e.relatedTarget)) closeMenus();
});

const switcher = bar.querySelector('.switch');
const targets = Array.from(document.querySelectorAll('main [id]')).filter(el => labels[el.id]);
function updateSection() {
  let active = '';
  for (const el of targets) {
    if (el.getBoundingClientRect().top <= 122) active = el.id;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = 'season-gallery';
  // Several cards can share a row, or fit together at the end of the page.
  const anchor = document.getElementById(location.hash.slice(1));
  if (anchor && targets.includes(anchor)) {
    const rect = anchor.getBoundingClientRect();
    if (rect.top >= 60 && rect.top < window.innerHeight) active = anchor.id;
  }
  const same = active === 'reliability' ? 'mission-runs' : ['problem', 'existing-solutions', 'our-solution', 'impact'].includes(active) ? 'innovation-project' : active;
  switcher.hash = same;
  for (const a of bar.querySelectorAll('#topics a')) {
    if (a.hash === '#' + (active || (bio ? 'season-2026' : 'season-2025'))) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateSection, {passive: true});
window.addEventListener('load', updateSection);
window.addEventListener('hashchange', updateSection);
updateSection();
