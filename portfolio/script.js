/* script.js - theme switch, copy button, command box and portrait. */

/* ---------- Things you may want to change ---------- */
const EMAIL = 'metiallen027@gmail.com';              // copied by the [copy] button
const SECTIONS = ['about', 'projects', 'contact', 'top'];  // words the command box can jump to
const THEME_KEY = 'ryo-theme';                       // name used to remember the theme

/* ---------- Helpers ---------- */
const root = document.documentElement;
const $ = (id) => document.getElementById(id);

/* ---------- Portrait (data comes from portrait.js) ---------- */
if (window.PORTRAIT) {
  $('portrait').innerHTML = window.PORTRAIT.ink + window.PORTRAIT.paper;
}

/* ---------- Theme: ink (dark) / paper (light), remembered between visits ---------- */
try {
  if (localStorage.getItem(THEME_KEY) === 'light') root.dataset.theme = 'light';
} catch (e) { /* storage blocked: fine, just start dark */ }

function flipTheme() {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem(THEME_KEY, root.dataset.theme); } catch (e) {}
}
$('theme').onclick = flipTheme;

/* ---------- Command box: type a section name, "theme" or "help" ---------- */
$('term').onsubmit = (e) => {
  e.preventDefault();
  const input = $('cmdline');
  const out = $('out');
  const cmd = input.value.trim().toLowerCase();
  input.value = '';

  if (SECTIONS.includes(cmd)) {
    $(cmd).scrollIntoView();
    out.textContent = '→ ' + cmd;
  } else if (cmd === 'theme') {
    flipTheme();
    out.textContent = 'theme switched';
  } else if (cmd === 'help') {
    out.textContent = 'commands: ' + SECTIONS.join(', ') + ', theme';
  } else {
    out.textContent = 'command not found. try help';
  }
};

/* ---------- [copy] button next to the email ---------- */
$('copy').onclick = function () {
  const btn = this;
  const fallback = () => { btn.textContent = '[select to copy]'; };
  try {
    navigator.clipboard.writeText(EMAIL).then(() => { btn.textContent = '[copied]'; }, fallback);
  } catch (e) { fallback(); }
};
