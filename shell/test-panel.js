// Test controls. You do not need to edit this file.
// Real MindAR runs here. It reads a prepared picture of the card instead of a camera.
(() => {
  const $ = selector => document.querySelector(selector);
  const scene = $('#ar-scene'), anchor = $('#card-anchor'), message = $('#message');
  const start = $('#start'), showCard = $('#show-card'), log = $('#log');
  const events = [];
  let visible = false, ready = false, tick = 0, waiting;

  $('#path').textContent = AFRAME.utils.styleParser.parse(scene.getAttribute('mindar-image')).imageTargetSrc;
  const record = name => { events.push(name); log.textContent = events.join(' → '); };

  scene.addEventListener('arReady', () => {
    clearTimeout(waiting); ready = true; record('arReady');
    message.textContent = visible ? 'Ready. Looking for the card.' : 'Ready. Press Show card.';
    showCard.disabled = visible;
  });
  scene.addEventListener('arError', () => { clearTimeout(waiting); record('arError'); message.textContent = 'The camera could not start.'; });
  anchor.addEventListener('targetFound', () => { record('targetFound'); message.textContent = 'Card found.'; });
  anchor.addEventListener('targetLost', () => { record('targetLost'); message.textContent = 'Card lost.'; });

  const picture = document.createElement('canvas'); picture.width = 640; picture.height = 480;
  const pen = picture.getContext('2d'), card = new Image();
  function paint() {
    tick = 1 - tick;
    pen.fillStyle = '#d2d9dd'; pen.fillRect(0, 0, 640, 480);
    if (visible) { const h = 420 * card.height / card.width; pen.drawImage(card, 110, (480 - h) / 2, 420, h); }
    pen.fillStyle = tick ? '#d2d9dd' : '#d3dade'; pen.fillRect(0, 0, 2, 2);
  }

  start.addEventListener('click', () => {
    start.disabled = true; showCard.disabled = false;
    message.textContent = 'Starting.';
    waiting = setTimeout(() => { message.textContent = 'Still starting after 15 seconds. MindAR has not reported ready.'; }, 15000);
    paint(); setInterval(paint, 66);
    const stream = picture.captureStream(15);
    navigator.mediaDevices.getUserMedia = () => Promise.resolve(stream);
    scene.systems['mindar-image-system'].start();
  });
  showCard.addEventListener('click', () => { visible = true; showCard.disabled = true; if (ready) message.textContent = 'Ready. Looking for the card.'; });

  if (location.protocol === 'file:' || !navigator.mediaDevices) { message.textContent = 'Open this page through a local server. The address should start with http://localhost'; return; }
  card.onload = () => {
    const go = () => { start.disabled = false; };
    if (scene.hasLoaded) go(); else scene.addEventListener('loaded', go, { once: true });
  };
  card.src = document.body.dataset.card;
})();
