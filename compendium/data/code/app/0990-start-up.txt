/* Start-up: the first drawing, the settings button, and working offline */
$('settingsBtn').onclick = () => ACTIONS.settings();
applyTheme();
render();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost'))
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
/* ask the browser to keep the saved data even when the phone runs low on storage */
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
