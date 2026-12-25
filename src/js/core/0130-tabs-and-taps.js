/* Tabs and taps: which screen is showing, drawing it, and sending each tap to the feature that handles it */
/* each feature adds its screen to SCREENS and its buttons to ACTIONS; a button names its action in data-act */
const SCREENS = {};
const ACTIONS = {};
let tab = 'home';
function render() {
  $('screen').innerHTML = SCREENS[tab]();
  for (const b of document.querySelectorAll('#tabs button')) {
    if (b.dataset.v === tab) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  }
}
function go(name) {
  tab = name;
  render();
  scrollTo(0, 0);
}
ACTIONS.go = el => {
  closeSheet();
  go(el.dataset.v);
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el && ACTIONS[el.dataset.act]) ACTIONS[el.dataset.act](el, e);
});

/* small drawings shared by the screens */
const bar = (now, goal, cls = '') =>
  `<span class="bar ${cls}" role="img" aria-label="${now} of ${goal}"><i style="width:${goal ? Math.min(100, (now / goal) * 100) : 0}%"></i></span>`;
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const num = n => (Math.round(n * 100) / 100).toLocaleString('en-US');

/* light, dark, or whatever the phone is set to */
const darkPhone = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const dark = state.theme === 'dark' || (state.theme !== 'light' && darkPhone.matches);
  document.documentElement.classList.toggle('dark', dark);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#0b1020' : '#eef2ef';
}
darkPhone.addEventListener('change', applyTheme);
