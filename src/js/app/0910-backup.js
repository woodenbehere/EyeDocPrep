/* Backup: saving everything to a file, and bringing it back */
ACTIONS.backup = () => {
  state.backupAt = today();
  save();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ app: 'EyeDocPrep', saved: today(), data: state }, null, 1)], {
      type: 'application/json',
    })
  );
  a.download = `EyeDocPrep-backup-${today()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  toast('Backup saved. Keep a copy off this device.');
  if (!$('sheet').open) render();
};
ACTIONS.restore = () => $('restoreFile').click();
$('restoreFile').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = ''; // so choosing the same file again still counts as a change
  if (!f) return;
  let d;
  try {
    d = JSON.parse(await f.text());
  } catch (err) {}
  if (!d || d.app !== 'EyeDocPrep' || !d.data) return toast('That file is not an EyeDocPrep backup');
  const s = normalise(d.data);
  ask(
    `Replace what is on this device with the backup from ${fmtDate(d.saved)}? It has ${s.courses.length === 1 ? '1 class' : s.courses.length + ' classes'}, ${num(sumHours(s.hours))} hours and ${plural(Object.keys(s.cards).length, 'card')}.`,
    'Replace',
    () => {
      state = s;
      save();
      applyTheme();
      closeSheet();
      render();
      toast('Backup restored');
    }
  );
};
