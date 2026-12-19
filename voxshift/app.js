import { AudioAPI, Session, voices, capture, sinkSupported } from './engine.js';
import { createScope } from './scope.js';

const $ = (id) => document.getElementById(id);
const input = $('input'),
  output = $('output'),
  devices = $('devices');
const pitch = $('pitch'),
  tone = $('tone'),
  volume = $('volume');
const setScope = createScope($('wave'), document.querySelector('#state i'));
let selected = voices[0],
  original = false,
  session = null,
  timer,
  inputId = '',
  outputId = '',
  lookup = 0;
const defaultVolume = 25;
const buttons = voices.map((voice) => {
  const b = document.createElement('button');
  b.className = 'preset';
  b.title = voice.description;
  b.setAttribute('aria-label', `${voice.name}: ${voice.description}`);
  b.style.setProperty('--shade', voice.shade);
  b.innerHTML = `<img alt="" src="./assets/${voice.id}.webp"><i><svg><use href="./assets/icons.svg#check"/></svg></i>${voice.name}`;
  b.onclick = () => {
    selected = voice;
    original = false;
    resetPreset();
  };
  $('bank').append(b);
  return b;
});
function update() {
  buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(!original && selected === voices[i])));
  $('original').setAttribute('aria-checked', String(original));
  for (const fader of [pitch, tone, volume]) {
    const n = Number(fader.value),
      isVol = fader === volume;
    fader.disabled = original && !isVol;
    fader.style.setProperty('--fill', `${(100 * (n - fader.min)) / (fader.max - fader.min)}%`);
    const text = (n > 0 && !isVol ? '+' : '') + n + (isVol ? '%' : fader === pitch ? ' st' : '');
    $(`${fader.id}Value`).textContent = fader.disabled ? 'Off' : text;
    fader.setAttribute('aria-valuetext', text.replace(' st', ' semitones'));
  }
  session?.adjust(
    original ? {} : selected,
    original ? 0 : +pitch.value,
    original ? 0 : +tone.value,
    +volume.value,
  );
}
function resetPreset() {
  pitch.value = selected.pitch;
  tone.value = selected.tone;
  update();
}
[pitch, tone, volume].forEach((el) => (el.oninput = update));
$('original').onclick = () => {
  original = !original;
  update();
};
$('reset').onclick = () => {
  volume.value = defaultVolume;
  original = false;
  resetPreset();
};
resetPreset();

function display(mode) {
  document.body.dataset.mode = mode;
  const [label, action, icon] = {
    idle: ['Standby', 'Start mic', 'mic'],
    connecting: ['Connecting', 'Cancel', 'x'],
    live: ['Live', 'Stop mic', 'square'],
  }[mode];
  $('status').textContent = label;
  $('action').textContent = action;
  $('actionIcon').setAttribute('href', `./assets/icons.svg#${icon}`);
  $('settings').disabled = mode === 'connecting';
}
function show(id, msg) {
  $(id).hidden = !msg;
  $(id).textContent = msg;
}
function errorText(err) {
  switch (err.name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'Microphone blocked. Open this page directly in Safari or Chrome, allow the microphone in site settings, then try again.';
    case 'NotFoundError':
    case 'OverconstrainedError':
      return 'No matching microphone. Reconnect it or select System default in Audio setup.';
    case 'NotReadableError':
    case 'AbortError':
      return 'Microphone unavailable. Close other audio apps, then try again.';
    default:
      return err.message || 'Audio could not start. Reopen the page in Safari or Chrome.';
  }
}
function stop(message = '') {
  session?.close();
  session = null;
  clearInterval(timer);
  setScope(null);
  $('timer').textContent = '00:00';
  display('idle');
  show('notice', message);
  if (devices.open) {
    show('routeError', message);
    refreshDevices();
  }
}
async function start() {
  show('notice', '');
  if (!AudioAPI || !navigator.mediaDevices?.getUserMedia)
    return stop('Open the HTTPS link directly in a current version of Safari or Chrome to use the mic.');
  display('connecting');
  let current;
  try {
    current = new Session(stop);
    session = current;
    await current.start(inputId, outputId);
    if (session !== current) return;
    update();
    setScope(current.analyzer);
    display('live');
    const since = performance.now();
    timer = setInterval(() => {
      const sec = Math.floor((performance.now() - since) / 1000);
      $('timer').textContent = [Math.floor(sec / 60), sec % 60]
        .map((v) => String(v).padStart(2, '0'))
        .join(':');
    }, 250);
  } catch (err) {
    if (!current || current === session) stop(errorText(err));
  }
}
$('start').onclick = () => (session ? stop() : start());
display('idle');

// Device IDs live only in this tab. Do not request permission until the user asks.
const find = document.createElement('button');
find.textContent = 'Find microphones';
find.className = 'find';
$('sourceNote').after(find);
function choices(select, list, active, label) {
  select.replaceChildren(new Option('System default', ''));
  for (const item of list) {
    if (item.deviceId && item.deviceId !== 'default')
      select.add(new Option(item.label || `${label} ${select.length}`, item.deviceId));
  }
  select.value = active;
  if (select.selectedIndex < 0) select.value = '';
}
async function refreshDevices(probe = false, keep = false) {
  const serial = ++lookup;
  let temporary;
  const mic = keep ? input.value : inputId,
    sink = keep ? output.value : outputId;
  find.disabled = true;
  $('apply').disabled = true;
  try {
    if (!navigator.mediaDevices) throw new Error('Open this page over HTTPS in Safari or Chrome.');
    if (probe && !session) temporary = await capture('');
    if (serial !== lookup || !devices.open) return;
    const devicesList = await navigator.mediaDevices.enumerateDevices();
    if (serial !== lookup || !devices.open) return;
    choices(
      input,
      devicesList.filter((d) => d.kind === 'audioinput'),
      mic,
      'Microphone',
    );
    choices(
      output,
      sinkSupported ? devicesList.filter((d) => d.kind === 'audiooutput') : [],
      sink,
      'Speaker',
    );
    output.disabled = output.length === 1;
    $('sourceNote').textContent = session
      ? `In use: ${session.track?.label || 'System microphone'}`
      : input.length > 1
        ? 'Choose your mic, then tap Start mic.'
        : 'Allow mic access to check for connected devices.';
    if (probe && input.length === 1)
      $('sourceNote').textContent =
        'Only the system microphone is available. Connect a mic and try again.';
    $('sinkNote').textContent = output.disabled
      ? 'Your device controls playback. Use its audio output menu.'
      : 'Choose a speaker or use the system audio route.';
  } catch (err) {
    if (serial === lookup) show('routeError', errorText(err));
  } finally {
    temporary?.getTracks().forEach((t) => t.stop());
    if (serial === lookup) {
      find.disabled = false;
      $('apply').disabled = false;
      find.hidden = !!session || input.length > 1;
      routeLabel();
    }
  }
}
function routeLabel() {
  const changed = inputId !== input.value || outputId !== output.value;
  $('apply').textContent = changed ? (session ? 'Apply and restart mic' : 'Apply') : 'Done';
}
input.onchange = output.onchange = routeLabel;
find.onclick = () => {
  show('routeError', '');
  refreshDevices(true);
};
$('settings').onclick = () => {
  show('routeError', '');
  devices.showModal();
  refreshDevices();
};
$('apply').onclick = () => {
  const changed = inputId !== input.value || outputId !== output.value;
  inputId = input.value;
  outputId = output.value;
  devices.close();
  if (changed && session) {
    stop();
    start();
  }
};
$('guide').onclick = () => $('help').showModal();
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.onclick = (e) => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        dialog.close();
    }
  };
}
devices.onclose = () => {
  lookup++;
};
navigator.mediaDevices?.addEventListener?.('devicechange', () => {
  if (devices.open && !find.disabled) refreshDevices(false, true);
});
function leave() {
  lookup++;
  if (devices.open) devices.close();
  if (session) stop('Mic stopped while the page was inactive. Tap Start mic to resume.');
}
window.addEventListener('pagehide', leave);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) leave();
});
