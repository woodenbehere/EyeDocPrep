/* Pop-ups: the sheet every form opens in, the yes-or-no question, and the short message at the bottom */
let sheetDone = null; // what to do when the open sheet's form is sent
let sheetFrom = null; // the button that opened it, to give focus back to
/* `onSave(values, form)` runs when the form is sent; returning false keeps the sheet open */
function openSheet(title, html, onSave) {
  sheetFrom = sheetFrom || document.activeElement;
  sheetDone = onSave || null;
  $('sheetTitle').textContent = title;
  $('sheetBody').innerHTML = html;
  if (!$('sheet').open) $('sheet').showModal();
  $('sheetBody').scrollTop = 0;
}
function closeSheet() {
  if ($('sheet').open) $('sheet').close();
}
$('sheet').addEventListener('close', () => {
  $('sheetBody').innerHTML = '';
  if (sheetFrom && sheetFrom.isConnected) sheetFrom.focus({ preventScroll: true });
  sheetFrom = sheetDone = null;
});
$('sheetClose').onclick = closeSheet;
$('sheetForm').addEventListener('submit', e => {
  e.preventDefault();
  if (sheetDone && sheetDone(Object.fromEntries(new FormData($('sheetForm'))), $('sheetForm')) === false) return;
  closeSheet();
});

/* asks before anything that can't be undone; `yes` is what the button says */
function ask(text, yes, onYes) {
  $('askText').textContent = text;
  $('askYes').textContent = yes;
  $('askYes').onclick = () => {
    $('askBox').close();
    onYes();
  };
  $('askBox').showModal();
}
$('askNo').onclick = () => $('askBox').close();

const toastQueue = [];
let toastOn = false;
function toast(text, gold) {
  toastQueue.push([text, gold]);
  if (!toastOn) nextToast();
}
function nextToast() {
  const t = toastQueue.shift();
  toastOn = !!t;
  const el = $('toast');
  if (!t) return el.classList.remove('on');
  el.textContent = t[0];
  el.className = 'toast on' + (t[1] ? ' gold' : '');
  /* a toast must sit above an open sheet, and only another popover can */
  if (el.showPopover) {
    if (el.matches(':popover-open')) el.hidePopover();
    el.showPopover();
  }
  setTimeout(nextToast, t[1] ? 3200 : 2400);
}

/* form pieces, so every form looks the same */
const field = (label, input, hint) =>
  `<label class="field"><span>${label}</span>${input}${hint ? `<small>${hint}</small>` : ''}</label>`;
const input = (name, value, attrs = '') => `<input name="${name}" value="${esc(value)}" ${attrs}>`;
const select = (name, options, value, attrs = '') =>
  `<select name="${name}" ${attrs}>${options
    .map(([v, t]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${esc(t)}</option>`)
    .join('')}</select>`;
const check = (name, label, on) =>
  `<label class="check"><input type="checkbox" name="${name}"${on ? ' checked' : ''}><span>${label}</span></label>`;
const formButtons = (label, delAct, id) =>
  `<div class="row end">${id ? `<button type="button" class="btn quiet bad" data-act="${delAct}" data-v="${id}">Delete</button>` : ''}<button class="btn main">${label}</button></div>`;
