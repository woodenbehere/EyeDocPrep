/* The install button: adding the app to the home screen, on Android and iPhone */
(function () {
  const btn = $('installBtn');
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const onWeb = location.protocol === 'https:' || location.hostname === 'localhost';
  const isIOS =
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let prompt = null;
  if (standalone || !onWeb) return; // already installed, or opened as a plain file
  btn.hidden = false;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    prompt = e;
  });
  window.addEventListener('appinstalled', () => (btn.hidden = true));
  btn.onclick = () => {
    if (prompt) {
      prompt.prompt();
      prompt = null;
      return;
    }
    const steps = isIOS
      ? ['Tap the Share button in Safari.', 'Scroll down and tap Add to Home Screen.', 'Tap Add.']
      : ['Open the browser’s menu, usually ⋮.', 'Tap Install app or Add to Home screen.', 'Confirm.'];
    openSheet(
      'Put EyeDocPrep on the home screen',
      `<ol class="big-steps">${steps.map(s => `<li>${s}</li>`).join('')}</ol>`
    );
  };
})();
