// Registration only; does not modify the drawing engine.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
    console.info('WigglyPaint offline cache ready.');
  }).catch(error => console.error('Offline setup failed:', error));
}
