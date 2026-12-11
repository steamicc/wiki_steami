/* global Simulator, Sk, $ */
// Node 22+. Requires the wiki's prebuild sources, a local Vittascience server
// and Chrome with a local DevTools port. Writes a JSON report to stdout.
// STEAMI_URL and CHROME_DEVTOOLS_URL override the local defaults.
// Pass comma-separated page or source path substrings to run matching examples.
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listerBlocs } from './blocs-micropython.mjs';

const pageFilter = process.argv[2] ?? '';
const root = fileURLToPath(new URL('../', import.meta.url));
const docs = join(root, 'docs');
const pages = [];
for (const name of (await readdir(docs, { recursive: true })).sort()) {
  if (!/\.mdx?$/.test(name) || name.startsWith('software/arduino/')) continue;
  const file = join(docs, name);
  pages.push({ chemin: relative(root, file), texte: await readFile(file, 'utf8') });
}

const inventory = await listerBlocs(pages, root);
const extractionErrors = inventory.filter((block) => block.erreur);
if (extractionErrors.length) {
  console.error(JSON.stringify(extractionErrors, null, 2));
  process.exit(1);
}
const examples = inventory.map(({ page, ligne, source, code, bouton, meta, fichiers }) => ({
  page,
  ligne,
  source,
  code,
  candidate: Boolean(source || bouton || /(?:^|\s)run(?:\s|$)/.test(meta)),
  attachments: fichiers,
}));
const devtools = new URL(process.env.CHROME_DEVTOOLS_URL ?? 'http://127.0.0.1:9222');
const simulator = new URL(
  process.env.STEAMI_URL ?? 'http://127.0.0.1:8000/steami/?mode=code&simu=1',
);
for (const url of [devtools, simulator]) {
  if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
    throw new Error('Ce contrôle utilise uniquement des services locaux.');
  }
}
const endpoint = new URL('/json/new', devtools);
endpoint.search = simulator.href;
const response = await fetch(endpoint, { method: 'PUT' });
if (!response.ok) throw new Error(`Chrome DevTools HTTP ${response.status}`);
const tab = await response.json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});

let id = 0;
async function request(method, params, timeout = 30_000) {
  const requestId = ++id;
  return new Promise((resolve, reject) => {
    const finish = (error, value) => {
      clearTimeout(timer);
      ws.removeEventListener('message', onMessage);
      if (error) reject(error);
      else resolve(value);
    };
    const onMessage = (event) => {
      const reply = JSON.parse(event.data);
      if (reply.id !== requestId) return;
      const error = reply.error ?? reply.result?.exceptionDetails;
      finish(
        error && new Error(error.exception?.description ?? error.message ?? error.text),
        reply.result,
      );
    };
    const timer = setTimeout(() => finish(new Error('Délai Chrome dépassé')), timeout);
    ws.addEventListener('message', onMessage);
    ws.send(
      JSON.stringify({
        id: requestId,
        method,
        params,
      }),
    );
  });
}

async function evaluate(expression) {
  const reply = await request('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  return reply.result?.value;
}

// This function runs inside the local interface, using its own Skulpt modules.
async function prepare(programs) {
  for (let attempt = 0; attempt < 120; attempt++) {
    if (
      typeof Simulator !== 'undefined' &&
      Simulator.Mosaic?.updateSteamiRelease &&
      document.querySelector('#run_simulator')
    )
      break;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  if (!Simulator.isOpen) document.querySelector('#run_simulator').click();
  for (let attempt = 0; attempt < 50; attempt++) {
    if (
      document.querySelector('#wiring-modules') &&
      document.querySelector('#board-viewer')?.contentDocument?.querySelector('#button-a')
    )
      break;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  Simulator.code = programs.join('\n');
  await Simulator.updateModules();
  Simulator.initMosaicSliders();
  Simulator.Mosaic.specific.createSliders();
  await Simulator.loadSkulpt();
  const moduleSources = new Map(
    await Promise.all(
      Object.entries(Simulator.Mosaic.externalLibraries).map(async ([name, url]) => {
        const response = await fetch(url);
        return [name, response.ok ? await response.text() : null];
      }),
    ),
  );
  // MicroPython offre random.getrandbits ; le Skulpt du simulateur ne l'a que dans urandom.
  const randomSource = Simulator.builtinRead('src/lib/random.py');
  if (typeof randomSource === 'string' && !randomSource.includes('getrandbits')) {
    moduleSources.set('src/lib/random.py', randomSource + '\nfrom urandom import getrandbits\n');
  }
  window.runWikiExample = async (
    code,
    revision,
    scenario,
    example,
    csv,
    runLimit,
    climateSensor,
    screenDriver,
    annexes,
  ) => {
    const canvas = document.querySelector('.canvas-steami-screen');
    const context = canvas?.getContext('2d');
    context?.clearRect(0, 0, canvas.width, canvas.height);
    Simulator.Mosaic.updateSteamiRelease(revision);
    Simulator.stop_flag = false;
    Simulator.startTime = Date.now();
    delete Simulator.Mosaic.steamiUsbFile;
    const observedCsv = () => {
      if (!csv) return null;
      const file = Simulator.Mosaic.steamiUsbFile;
      if (file?.name !== csv[0]) return null;
      const [header, firstRow] = file.lines;
      if (header !== csv[1] || !firstRow) return null;
      const delimiter = header.includes(';') ? ';' : ',';
      const cells = firstRow.split(delimiter);
      if (
        cells.length !== header.split(delimiter).length ||
        cells.some((cell) => !cell.trim() || !Number.isFinite(Number(cell)))
      )
        return null;
      return { name: file.name, lines: [header, firstRow] };
    };
    let output = '';
    let currentLine = '';
    let directions = [];
    let simonRound = 0;
    let pressTimer;
    let releaseTimer;
    let pressedSlider;
    const playDirection = (direction) => {
      pressedSlider = $('#steami-' + direction.toLowerCase() + '-button_slider');
      pressTimer = setTimeout(() => {
        pressedSlider.slider('value', 1);
        releaseTimer = setTimeout(() => pressedSlider.slider('value', 0), 90);
      }, 70);
    };
    function observeGame(value) {
      if (!['mcp23009e/reaction-timer', 'mcp23009e/simon'].includes(example)) return;
      const lines = (currentLine + value).split('\n');
      currentLine = lines.pop();
      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (example === 'mcp23009e/reaction-timer' && line === 'GO !') playDirection('UP');
        if (example !== 'mcp23009e/simon') continue;
        if (line === 'Séquence :') directions = [];
        if (['UP', 'DOWN', 'LEFT', 'RIGHT'].includes(line)) directions.push(line);
        if (line === 'À répéter :') {
          const first = directions[0];
          playDirection(simonRound++ === 0 ? first : first === 'UP' ? 'DOWN' : 'UP');
        }
      }
    }
    Sk.configure({
      read: (file) =>
        Object.entries(annexes ?? {}).find(
          ([name]) => file === name || file.endsWith('/' + name),
        )?.[1] ??
        moduleSources.get(file) ??
        Simulator.builtinRead(file),
      __future__: Sk.__future__,
      debugging: false,
      output: (value) => {
        output = (output + value).slice(-2000);
        observeGame(value);
      },
    });
    const changingExamples = [
      'face_gallery.py',
      'ddap_menu.py',
      'gauge_demo.py',
      'sound_level_demo.py',
      'compass_demo.py',
      'rotation.py',
      'invert.py',
      'framebuf_scroll.py',
      'bq27441/charging-monitor',
      'bq27441/tamagotchi',
      'mcp23009e/menu-navigation',
      'vl53l1x/radar-screen',
    ];
    const oledAnimations = [
      'bitmap.py',
      'ssd1327/blink-animation',
      'framebuf_lines.py',
      'framebuf_pixels.py',
      'lookup_table.py',
      'random_pixels.py',
    ];
    const differentFrames =
      changingExamples.includes(example) ||
      (screenDriver === 'ssd1327' && oledAnimations.includes(example));
    const weatherScreen = example === 'steami-board/weather-station' && !csv;
    const requiredFrames =
      example === 'lookup_table.py' ? 5 : weatherScreen ? 3 : differentFrames ? 2 : 1;
    const readingPatterns = {
      'sensor-battery': /\d+ % +[\d.]+ V +-?\d+ mA/,
      'compass-flat': /Calibration terminée[\s\S]*\d+ ° [NSEW]+/,
      'compass-tilt': /à plat : *\d+ ° +compensé : *\d+ °/,
      'sensor-field': /[\d.]+ µT, intensité [\d.]+ µT/,
      'sensor-distance': /\d+ mm \([\d.]+ cm\)/,
      'sensor-environment': /-?[\d.]+ °C +[\d.]+ % +[\d.]+ hPa +-?[\d.]+ m/,
      'sensor-clap': /Claquement 1(?:\n|$)/,
      'sensor-gesture': /(?:^|\n)UP(?:\n|$)/,
      'sensor-rgb': /lumière \d+ +rouge \d+ +vert \d+ +bleu \d+/,
      'sensor-frequency': /(?:^|\n)\d+ Hz(?:\n|$)/,
      'sensor-motion':
        /a = [+-][\d.]+ [+-][\d.]+ [+-][\d.]+ g +rotation = [+-]\d+ [+-]\d+ [+-]\d+ °\/s/,
      'board-usb-name': /Fichier du disque USB : [\w-]+\.[\w-]+/,
      'board-readings':
        /Température : -?[\d.]+ °C +Pression : [\d.]+ hPa +Altitude : -?[\d.]+ m +Distance : \d+ mm/,
      'board-chip-reading': /Température : -?[\d.]+ °C/,
      'external-bme-reading': /-?[\d.]+ °C +[\d.]+ hPa +[\d.]+ %/,
      'apds-gesture': /Gesture=UP/i,
      'apds-light': /AmbientLight=\d+/,
      'apds-proximity': /proximity=\d+/,
      'apds9960/light-theremin': /Lumière : \d+ \| Note : \d+ \| Fréquence : \d+ Hz/,
      'basic_read.py': /A\[g\]=\([+-]?\d+\.\d+,[+-]?\d+\.\d+,[+-]?\d+\.\d+\).*T=-?\d+\.\d+/,
      'static_orientation.py': /Orientation: (?:SCREEN_(?:UP|DOWN)|MOVING|[A-Z_]+_EDGE_DOWN)/,
      'temperature.py': /Temperature sensor: (BME280|WSEN-HIDS)[\s\S]*\d+\.\d+ C/,
      'humidity.py': /Humidity sensor: (BME280|WSEN-HIDS)[\s\S]*\d+\.\d+ %RH/,
      'pressure.py': /Pressure sensor: (BME280|WSEN-PADS)[\s\S]*hPa/,
      'distance.py': /Distance sensor: VL53L1X[\s\S]*\d+ mm/,
      'battery.py': /Battery gauge: BQ27441[\s\S]*%.*V.*mA/,
      'accelerometer.py': /Accelerometer: ISM330DL[\s\S]*strength/,
      'gyroscope.py': /Gyroscope: ISM330DL[\s\S]*dps/,
      'magnetometer.py': /Magnetometer: LIS2MDL[\s\S]*uT, strength/,
      'compass.py': /Compass ready[\s\S]*\d+ deg [NSEW]+/,
      'erase_config.py': /Config zone erased: it is empty now/,
      'advanced-timer': /Appels du callback : (?:[1-9]|1[0-5])(?:\n|$)/,
      'advanced-pin-irq': /Fronts descendants : 1(?:\n|$)/,
      'advanced-schedule': /B pressé à [\d.]+ ms, appui n° 1/,
      'advanced-sleep': /Réveil par le bouton Menu[\s\S]*Durée de la veille : [0-3]\.\d s/,
      'advanced-rtc': /2015-01-01 00:00:\d{2}/,
      'io-wait': /Bouton MENU/,
      'io-presses': /A : 2 appui\(s\), UP : 1 appui\(s\)/,
      'io-taps': /C'est parti:?[\s\S]*A : 1/,
      'io-callback': /UP : callback 1, Buttons 1/,
      'io-rgb': /rouge[\s\S]*vert[\s\S]*bleu[\s\S]*jaune[\s\S]*cyan[\s\S]*magenta[\s\S]*blanc/,
      'io-input': /P1 en l'air[\s\S]*P1 relié à GND/,
      'io-adc': /\d+ +0\.00 V[\s\S]*65519 +3\.30 V/,
      'flash-list': /Fichiers de \/flash :[^\n]*[\s\S]*Taille : \d+ Ko, libre : \d+ Ko/,
      'flash-append': /10 mesures ajoutées à \/flash\/mesures\.csv/,
      'flash-read': /^0;-?\d+\.\d+[\s\S]*\n9;-?\d+\.\d+/,
      'continuous_mode.py': /Humidity: [\d.]+ %RH[\s\S]*Temperature: [\d.]+ °C/,
      'humidity_temperature.py': /Humidity: [\d.]+ %RH[\s\S]*Temperature: [\d.]+ °C/,
      'wsen-hids/humidity-alert': /Attention : humidité trop haute/,
      'comfort_monitor.py': /Comfort: Comfortable/,
      'dew_point.py': /Dew point: [\d.]+ °C/,
      'heater_demo.py': /Before heater:[\s\S]*After heater:[\s\S]*Delta temperature: -?[\d.]+ °C/,
      'low_power_sampling.py': /Humidity:[\s\S]*Temperature:[\s\S]*Measurement: [\d.]+ ms/,
      'basic_reader.py':
        climateSensor === 'bme280'
          ? /Device ID: 0x60[\s\S]*T: [\d.]+ C +P: [\d.]+ hPa +H: [\d.]+ %RH/
          : /Device ID: 0xb3[\s\S]*P: [\d.]+ hPa +T: [\d.]+ °C/,
      'continuous_reader.py': /P: [\d.]+ hPa +T: [\d.]+ °C/,
      'one_shot_reader.py': /P: [\d.]+ hPa +T: [\d.]+ °C/,
      'temp_pressure_display.py': /T: *[\d.]+°C[\s\S]*P: *[\d.]+hPa/,
      'threshold_alert.py': /ALERT: pressure dropped below[\s\S]*INFO: pressure back above/,
      'pressure_trend.py': /Pressure is (?:Falling|Rising)/i,
      'altitude.py': /(?:altitude =|Altitude:) *-?[\d.]+ m/,
      'altitude_calibration.py': /Sea-level pressure: [\d.]+ hPa[\s\S]*Altitude: *[\d.]+ m/,
      'floor_detector.py': /Floor Change: -?1\b/,
      'dew_point_monitor.py': /Td = -?[\d.]+ C/,
      'comfort_zone.py': /Td = -?[\d.]+ C +-> +Comfortable/,
      'tof-distance.py': /range: 500 mm/,
      'vl53l1x/proximity-alert': /Distance : 500 mm[\s\S]*Distance : 180 mm/,
      'vl53l1x/parking-sensor': /Distance : 500 mm[\s\S]*Distance : 180 mm/,
      'object_counter.py':
        /Background: 500 mm[\s\S]*Object detected! Count: 1[\s\S]*Object detected! Count: 2/,
      'gesture_detection.py': /Wave: LED on[\s\S]*Wave: LED off/,
      'mcp23009e/combination-lock': /Saisie : UP-UP-DOWN-LEFT-RIGHT[\s\S]*OUVERT/,
      'mcp23009e/morse-code': /Point -> \.[\s\S]*Lettre : E/,
      'mcp23009e/dpad-piano': /Note : UP - 262 Hz[\s\S]*Bouton MENU appuyé, arrêt du piano/,
      'binary_counter.py': /Value: 1 +Binary: 0001[\s\S]*Value: 2 +Binary: 0010/,
      'daplink-flash/sensor-log': /200 lignes de données lues[\s\S]*Taille du fichier : \d+ octets/,
      'mcp23009e/i2c-scan':
        /0x20 \(décimal : 32\)[\s\S]*Aucun composant trouvé sur le bus externe[\s\S]*Scan terminé !/,
      'mcp23009e/reaction-timer': /Temps de réaction : \d+ ms[\s\S]*Manches valides : 5 \/ 5/,
      'mcp23009e/simon': /Correct ! Score : 1[\s\S]*Mauvaise séquence ![\s\S]*Score final : 1/,
      'sleep_on_button.py': /Going to light sleep[\s\S]*Wake source: UP/,
      'mcp-buttons.py': /Bouton UP APPUYÉ[\s\S]*Bouton UP RELÂCHÉ/,
      'pads.py': /P24 open: LED off[\s\S]*P24 grounded: LED on[\s\S]*P24 open: LED off/,
      'buttons.py': /A pressed[\s\S]*A released/,
      'light.py': /(?:^|\n)light \d+/,
      'color.py': /(?:^|\n)(?:R ?[:=]|red).*\d+/i,
      'gesture.py': /(?:^|\n)(?:[Gg]esture[: ]+)?UP(?:\n|$)/,
      'microphone.py': /\d+\.\d+ dB SPL \(peak/,
      'lis2mdl-basic_read.py': /Magnetic field: X=-?\d+\.\d+ uT/,
      'field_map.py': /\[-?\d+\.\d+, -?\d+\.\d+\]/,
      'low_power_one_shot.py': /One-shot read: X=/,
      'calibrate_2d.py': /Live heading preview[\s\S]*Heading:\s*-?\d+\.\d+ deg/,
      'magnet_compass.py': /Calibration complete[\s\S]*Cap:/,
      'tilt_compensated_heading.py': /Calibration done[\s\S]*Heading=.*Pitch=.*Roll=/,
      'door_sensor.py': /Door opened[\s\S]*Door closed/,
      'lis2mdl/metal-detector': /CALME[\s\S]*ALERTE/,
      'fuel_gauge.py':
        /State of Charge: \d+ %[\s\S]*Battery Voltage: \d+ mV|Battery Voltage: \d+ mV[\s\S]*State of Charge: \d+ %/,
      'bq27441/low-battery-alert': /Charge : 3 % - CRITIQUE/,
      'sound_level.py': /\d+\.\d+ dB SPL/,
      'frequency_meter.py': /440\.0 Hz\s+A4 \+0 cents/,
      'clap_detector.py': /Clap #1/,
      'imp34dt05/voice-activity-detector': /\nVoix\n[\s\S]*Silence \(parole de/,
      'motion_orientation.py': /Motion: [A-Z ]+\s+Speed: \d+\.\d+ dps/,
    };
    let padOutputLow = false;
    const padOutput = () => $('#steami-pad-p28_slider').slider('value');
    const notes = [];
    const outputLevels = [];
    const updateAnimator = Simulator.setAnimator;
    if (['io-output', 'io-pwm'].includes(example)) {
      Simulator.setAnimator = function (module, id, value, ...args) {
        if (id === (example === 'io-pwm' ? 'pwm_P10' : 'write-digital_P0'))
          outputLevels.push(value);
        return updateAnimator.call(this, module, id, value, ...args);
      };
    }
    const startOscillator = window.OscillatorNode?.prototype.start;
    if (['mcp23009e/music-player', 'io-buzzer'].includes(example) && startOscillator) {
      window.OscillatorNode.prototype.start = function (...args) {
        notes.push(this.frequency.value);
        return startOscillator.apply(this, args);
      };
    }
    function readingObserved() {
      if (example === 'mcp23009e/music-player') return notes[0] === 659 && notes[1] === 494;
      if (example === 'io-buzzer')
        return notes.length === 11 && notes[0] === 262 && notes.includes(330);
      if (example === 'io-output') {
        const firstHigh = outputLevels.indexOf(1);
        return firstHigh >= 0 && outputLevels.indexOf(0, firstHigh + 1) >= 0;
      }
      if (example === 'io-pwm') {
        return (
          outputLevels.includes(128) && outputLevels.includes(255) && outputLevels.at(-1) === 0
        );
      }
      return (
        readingPatterns[example]?.test(output) &&
        (example !== 'pads.py' || (padOutputLow && padOutput() === 1))
      );
    }
    const missingOpticsObserved = () =>
      revision === 'V1c' &&
      ['light.py', 'color.py', 'gesture.py'].includes(example) &&
      /not on this board/.test(output);
    function missingClimateObserved(error) {
      const expectedAbsent =
        climateSensor && (climateSensor === 'bme280' ? revision !== 'V1c' : revision === 'V1c');
      if (!expectedAbsent) return false;
      const name = { bme280: 'BME280', 'wsen-hids': 'WSEN-HIDS', 'wsen-pads': 'WSEN-PADS' }[
        climateSensor
      ];
      return (
        String(error).includes(name + ' not found') ||
        (error instanceof Sk.builtin.SystemExit &&
          (output.includes(name + ' not detected') || output.includes(name + ' non détecté')))
      );
    }
    const displayObserved = () =>
      example &&
      frames.length >= requiredFrames &&
      (example !== 'bq27441/charging-monitor' || /Sur batterie[\s\S]*En charge/.test(output)) &&
      (example !== 'apds9960/color-lamp' || /Calibration terminée/.test(output)) &&
      (example !== 'lis2mdl/compass-display' ||
        /Calibration terminée\.[\s\S]*\d+\.\d,[A-Z]+/.test(output));
    const frames = [];
    const drawImage = CanvasRenderingContext2D.prototype.drawImage;
    if (example) {
      CanvasRenderingContext2D.prototype.drawImage = function (...args) {
        const result = drawImage.apply(this, args);
        if (
          !this.canvas.classList.contains('canvas-steami-screen') ||
          frames.length >= Math.max(2, requiredFrames)
        )
          return result;
        const pixels = this.getImageData(0, 0, this.canvas.width, this.canvas.height).data;
        const visible = pixels.some((value, i) => i % 4 !== 3 && value > 0);
        const duplicate = frames.some(
          (previous) =>
            previous.length === pixels.length && previous.every((value, i) => value === pixels[i]),
        );
        if (visible && !duplicate) frames.push(pixels);
        return result;
      };
    }
    const limit =
      runLimit ??
      (example === 'compass_demo.py'
        ? 8500
        : scenario === 'battery'
          ? 8000
          : differentFrames || weatherScreen || csv
            ? 1700
            : 650);
    Sk.execLimit = limit;
    const board = document.querySelector('#board-viewer')?.contentDocument;
    const button = board?.querySelector('#button-a');
    let input;
    let releaseInput;
    let rotateCompass;
    if (weatherScreen) {
      const press = () => {
        for (const type of ['pointerdown', 'pointerup']) {
          button?.dispatchEvent(new PointerEvent(type, { bubbles: true, button: 0 }));
        }
      };
      input = setTimeout(press, 130);
      releaseInput = setTimeout(press, 380);
    }
    const dpadTimers = [];
    if (example === 'buttons.py') {
      const dispatch = (type) =>
        button?.dispatchEvent(new PointerEvent(type, { bubbles: true, button: 0 }));
      for (const delay of [220, 630]) {
        dpadTimers.push(
          setTimeout(() => dispatch('pointerdown'), delay),
          setTimeout(() => dispatch('pointerup'), delay + 120),
        );
      }
    }
    const climateTimers = [];
    if (climateSensor) {
      const humidity = $('#hts221-hum_slider');
      const pressure = $('#steami-pressure_slider');
      $('#hts221-temp_slider').slider('value', 24);
      humidity.slider('value', example === 'wsen-hids/humidity-alert' ? 85 : 58);
      pressure.slider('value', 1002);
      const schedulePressure = (time, value) =>
        climateTimers.push(setTimeout(() => pressure.slider('value', value), time));
      if (example === 'threshold_alert.py') {
        schedulePressure(300, 990);
        schedulePressure(1450, 1002);
      }
      if (example === 'pressure_trend.py') schedulePressure(1200, 995);
      if (example === 'floor_detector.py') schedulePressure(9800, 1001.65);
    }
    const tofSequences = {
      'vl53l1x/proximity-alert': [[200, 180]],
      'vl53l1x/parking-sensor': [[300, 180]],
      'object_counter.py': [
        [1300, 300],
        [1550, 500],
        [1800, 300],
      ],
      'gesture_detection.py': [
        [180, 100],
        [400, 500],
        [580, 100],
        [800, 500],
      ],
      'vl53l1x/radar-screen': [[220, 180]],
    };
    const tofSlider = $('#vl53l1x_slider');
    if (example === 'tof-distance.py' || Object.hasOwn(tofSequences, example)) {
      tofSlider.slider('value', 500);
    }
    const tofTimers = (tofSequences[example] || []).map(([delay, value]) =>
      setTimeout(() => tofSlider.slider('value', value), delay),
    );
    const dpadSequences = {
      'mcp23009e/combination-lock': ['up', 'up', 'down', 'left', 'right'],
      'mcp23009e/morse-code': ['right', 'left'],
      'mcp23009e/dpad-piano': ['up', 'menu'],
      'binary_counter.py': ['up', 'up'],
      'mcp23009e/menu-navigation': ['right', 'left'],
      'mcp23009e/music-player': ['up'],
    };
    const ioButtons = {
      'advanced-pin-irq': [[300, 'a']],
      'advanced-schedule': [[300, 'b']],
      'advanced-sleep': [
        [350, 'menu'],
        [900, 'menu'],
      ],
      'io-wait': [
        [300, 'menu'],
        [790, 'menu'],
      ],
      'io-presses': [
        [160, 'a'],
        [300, 'a'],
        [450, 'up'],
      ],
      'io-taps': [[3450, 'a']],
      'io-callback': [[300, 'up']],
    };
    for (const [delay, name] of ioButtons[example] || []) {
      const slider = $('#steami-' + name + '-button_slider');
      dpadTimers.push(
        setTimeout(() => slider.slider('value', 1), delay),
        setTimeout(() => slider.slider('value', 0), delay + 70),
      );
    }
    if (example === 'io-input' || example === 'io-adc') {
      const digital = example === 'io-input';
      const slider = $(digital ? '#read-digital_P1_slider' : '#read-analog_P2_slider');
      slider.slider('value', digital ? 1 : 0);
      dpadTimers.push(setTimeout(() => slider.slider('value', digital ? 0 : 4095), 290));
    }
    for (const [index, direction] of (dpadSequences[example] || []).entries()) {
      const slider = $('#steami-' + direction + '-button_slider');
      const start = (example === 'mcp23009e/dpad-piano' ? 450 : 180) + index * 190;
      dpadTimers.push(
        setTimeout(() => slider.slider('value', 1), start),
        setTimeout(() => slider.slider('value', 0), start + 80),
      );
    }
    if (['sleep_on_button.py', 'mcp-buttons.py'].includes(example) || scenario === 'expanderIrq') {
      const up = $('#steami-up-button_slider');
      input = setTimeout(() => up.slider('value', 1), 200);
      releaseInput = setTimeout(() => up.slider('value', 0), 400);
    }
    if (example === 'pads.py') {
      const contact = $('#steami-pad-p24_slider');
      contact.slider('value', 1);
      input = setTimeout(() => contact.slider('value', 0), 350);
      releaseInput = setTimeout(() => {
        padOutputLow = padOutput() === 0;
        contact.slider('value', 1);
      }, 660);
    }
    if (['gesture.py', 'sensor-gesture', 'apds-gesture'].includes(example) && revision !== 'V1c') {
      input = setTimeout(
        () => $('#steami-optical-gesture_slider').slider('value', 0).slider('value', 3),
        180,
      );
    }
    if (['erase_config.py', 'populate_demo_config.py'].includes(example)) {
      input = setTimeout(() => {
        for (const type of ['pointerdown', 'pointerup']) {
          button?.dispatchEvent(new PointerEvent(type, { bubbles: true, button: 0 }));
        }
      }, 200);
    }
    if (
      ['clap_detector.py', 'imp34dt05/voice-activity-detector', 'sensor-clap'].includes(example)
    ) {
      const level = $('#steami-microphone-level_slider');
      level.slider('value', 35);
      input = setTimeout(() => level.slider('value', 100), 200);
      releaseInput = setTimeout(
        () => level.slider('value', 35),
        example === 'imp34dt05/voice-activity-detector' ? 550 : 350,
      );
    }
    if (
      ['frequency_meter.py', 'sound_level.py', 'sensor-frequency'].includes(example) ||
      scenario === 'microphone'
    ) {
      $('#steami-microphone-level_slider').slider('value', 70);
      $('#steami-microphone-frequency_slider').slider('value', 440);
    }
    const isBatteryExample = [
      'fuel_gauge.py',
      'bq27441/low-battery-alert',
      'bq27441/charging-monitor',
      'bq27441/battery-logger',
      'bq27441/tamagotchi',
    ].includes(example);
    if (isBatteryExample || scenario === 'battery') {
      $('#steami-battery-percent_slider').slider(
        'value',
        example === 'bq27441/low-battery-alert' ? 3 : 72,
      );
      $('#steami-battery-current_slider').slider('value', -90);
      $('#steami-battery-voltage_slider').slider('value', 3.82);
      $('#steami-battery-capacity_slider').slider('value', 640);
      $('#steami-battery-full-capacity_slider').slider('value', 900);
      if (example === 'bq27441/charging-monitor') {
        input = setTimeout(() => $('#steami-battery-current_slider').slider('value', 180), 350);
      }
    }
    if (example === 'gauge_demo.py') {
      $('#vl53l1x_slider').slider('value', 500);
      input = setTimeout(() => $('#vl53l1x_slider').slider('value', 800), 250);
    }
    if (example === 'sound_level_demo.py') {
      $('#steami-microphone-level_slider').slider('value', 50);
      input = setTimeout(() => $('#steami-microphone-level_slider').slider('value', 95), 250);
    }
    const movingMagnetometer = [
      'compass_demo.py',
      'compass-flat',
      'compass-tilt',
      'calibrate_2d.py',
      'lis2mdl/compass-display',
      'magnet_compass.py',
      'tilt_compensated_heading.py',
    ];
    if (movingMagnetometer.includes(example)) {
      let angle = 0;
      rotateCompass = setInterval(() => {
        angle += Math.PI / 12;
        $('#steami-magnetic-field-x_slider').slider('value', Math.round(40 * Math.sin(angle)));
        $('#steami-magnetic-field-y_slider').slider('value', Math.round(40 * Math.cos(angle)));
        $('#steami-magnetic-field-z_slider').slider('value', Math.round(40 * Math.sin(angle / 2)));
      }, 100);
    }
    if (['door_sensor.py', 'lis2mdl/metal-detector'].includes(example) || scenario === 'lis2mdl') {
      $('#steami-magnetic-field-x_slider').slider('value', 0);
      $('#steami-magnetic-field-z_slider').slider('value', 0);
      const field = $('#steami-magnetic-field-y_slider');
      field.slider('value', 45);
      if (example === 'door_sensor.py') {
        input = setTimeout(() => field.slider('value', 15), 6800);
        releaseInput = setTimeout(() => field.slider('value', 45), 7600);
      }
      if (example === 'lis2mdl/metal-detector') {
        input = setTimeout(() => field.slider('value', 75), 3800);
      }
    }
    if (example === 'ddap_menu.py') {
      const down = board?.querySelector('[data-button="down"]');
      const dispatch = (type) =>
        down?.dispatchEvent(new PointerEvent(type, { bubbles: true, button: 0 }));
      input = setTimeout(() => dispatch('pointerdown'), 120);
      releaseInput = setTimeout(() => dispatch('pointerup'), 250);
    }
    if (scenario === 'distance') {
      $('#vl53l1x_slider').slider('value', 750);
      input = setTimeout(() => {
        for (const type of ['pointerdown', 'pointerup']) {
          button?.dispatchEvent(new PointerEvent(type, { bubbles: true, button: 0 }));
        }
      }, 100);
    }
    if (scenario === 'motion') {
      $('#steami-acceleration-x_slider').slider('value', 1);
      $('#steami-acceleration-z_slider').slider('value', 0);
      $('#steami-rotation-z_slider').slider('value', 45);
    }
    if (scenario === 'wsen' || scenario === 'bme280') {
      $('#hts221-temp_slider').slider('value', 24);
      $('#hts221-hum_slider').slider('value', 58);
      $('#steami-pressure_slider').slider('value', 1002);
    }
    if (scenario === 'geste') {
      $('#steami-optical-gesture_slider').slider('value', 0).slider('value', 3);
    }
    let timer;
    const cancellation = new AbortController();
    try {
      const run = Sk.misceval.asyncToPromise(
        () => Sk.importMainWithBody('<stdin>', false, code, true),
        {
          'Sk.promise': (suspension) =>
            new Promise((resolve, reject) => {
              const signal = cancellation.signal;
              const abort = () => reject(signal.reason);
              if (signal.aborted) {
                abort();
                return;
              }
              signal.addEventListener('abort', abort, { once: true });
              const resume = (field, value) => {
                signal.removeEventListener('abort', abort);
                if (signal.aborted) return;
                try {
                  suspension.data[field] = value;
                  resolve(suspension.resume());
                } catch (error) {
                  reject(error);
                }
              };
              suspension.data.promise.then(
                (value) => resume('result', value),
                (error) => resume('error', error),
              );
            }),
        },
      );
      let status = await Promise.race([
        run.then(() => 'termine'),
        new Promise((resolve) => {
          timer = setTimeout(() => resolve('delai'), limit + 650);
        }),
      ]);
      if (status === 'delai') {
        Simulator.stop_flag = true;
        Sk.execLimit = 0;
        cancellation.abort();
        Simulator.clearCurrentDelay?.(Sk.builtin.none.none$);
        await run.catch(() => {});
      }
      if ((scenario === 'widget' || scenario === 'distance') && status === 'termine') {
        const rendered = document.querySelector('.canvas-steami-screen');
        const pixels = rendered
          ?.getContext('2d')
          .getImageData(0, 0, rendered.width, rendered.height).data;
        if (!pixels?.some((value, index) => index % 4 !== 3 && value > 0)) {
          return { status: 'erreur', output, error: 'L’écran ne contient aucun pixel dessiné.' };
        }
      }
      if (
        screenDriver === 'ssd1327' &&
        revision === 'V1c' &&
        status === 'termine' &&
        frames.length === 0
      ) {
        return { status: 'absence_attendue', output };
      }
      if (displayObserved()) status = 'affichage_verifie';
      const file = observedCsv();
      if (file) return { status: 'fichier_verifie', output, fichier: file };
      if (missingOpticsObserved()) return { status: 'absence_attendue', output };
      if (readingObserved()) return { status: 'mesure_verifiee', output };
      return { status, output, ...(example && { imagesDistinctes: frames.length }) };
    } catch (error) {
      if (
        screenDriver === 'gc9a01' &&
        revision !== 'V1c' &&
        /GC9A01 is only available/.test(String(error))
      ) {
        return { status: 'absence_attendue', output };
      }
      if (example?.startsWith('apds9960/') && revision === 'V1c' && /ENODEV/.test(String(error))) {
        return { status: 'absence_attendue', output, error: String(error) };
      }
      if (missingClimateObserved(error))
        return { status: 'absence_attendue', output, error: String(error) };
      const timedOut = error instanceof Sk.builtin.TimeLimitError;
      if (timedOut && screenDriver === 'ssd1327' && revision === 'V1c' && frames.length === 0) {
        return { status: 'absence_attendue', output };
      }
      if ((timedOut || error instanceof Sk.builtin.SystemExit) && missingOpticsObserved()) {
        return { status: 'absence_attendue', output };
      }
      const file = timedOut && observedCsv();
      if (file) return { status: 'fichier_verifie', output, fichier: file };
      if (timedOut && readingObserved()) return { status: 'mesure_verifiee', output };
      const verified = timedOut && displayObserved();
      return {
        status: verified ? 'affichage_verifie' : timedOut ? 'delai' : 'erreur',
        output,
        ...(example && { imagesDistinctes: frames.length }),
        ...(verified ? {} : { error: String(error) }),
      };
    } finally {
      CanvasRenderingContext2D.prototype.drawImage = drawImage;
      Simulator.setAnimator = updateAnimator;
      Simulator.Mosaic.specific.stopSteamiGpio?.();
      if (['mcp23009e/music-player', 'io-buzzer'].includes(example) && startOscillator) {
        window.OscillatorNode.prototype.start = startOscillator;
        Simulator.Mosaic.specific.stopSteamiTone?.();
      }
      climateTimers.forEach(clearTimeout);
      tofTimers.forEach(clearTimeout);
      dpadTimers.forEach(clearTimeout);
      for (const direction of new Set(dpadSequences[example] || [])) {
        $('#steami-' + direction + '-button_slider').slider('value', 0);
      }
      clearTimeout(pressTimer);
      clearTimeout(releaseTimer);
      pressedSlider?.slider('value', 0);
      clearTimeout(input);
      clearTimeout(releaseInput);
      clearInterval(rotateCompass);
      clearTimeout(timer);
      if (scenario === 'motion') {
        $('#steami-acceleration-x_slider').slider('value', 0);
        $('#steami-acceleration-z_slider').slider('value', -1);
        $('#steami-rotation-z_slider').slider('value', 0);
      }
      Simulator.Mosaic.specific.onStop();
    }
  };
  return true;
}

const scenarios = {
  distance: `from steami import Buttons, Distance, Screen
screen = Screen()
screen.begin()
assert Buttons().wait_for_press() == "A"
distance = Distance().cm()
assert distance == 75
screen.value(distance, unit="cm")
screen.show()
print(distance, "cm")`,
  geste: `from steami import Gesture, Steami
gesture = Gesture().read()
assert gesture == ("NONE" if Steami.release_name() == "V1c" else "UP")
print(gesture)`,
  widget: `from steami import Screen
screen = Screen()
screen.begin()
screen.gauge(75, 0, 100)
screen.show()`,
};

if (pageFilter.includes('wsen')) {
  scenarios.wsen = `from machine import I2C
from steami import Steami
from wsen_hids import WSEN_HIDS
from wsen_pads import WSEN_PADS, WSENPADSDeviceNotFound
from wsen_pads.const import ODR_10_HZ
bus = I2C(1)
if Steami.release_name() == "V1c":
    for driver, missing_error in ((WSEN_HIDS, OSError), (WSEN_PADS, WSENPADSDeviceNotFound)):
        try:
            driver(bus)
        except missing_error:
            pass
        else:
            raise AssertionError("Unexpected WSEN sensor on V1c")
else:
    humidity, temperature = WSEN_HIDS(bus).read_one_shot()
    assert humidity == 58 and temperature == 24
    sensor = WSEN_PADS(bus)
    sensor.set_continuous(odr=ODR_10_HZ)
    pressure, temperature = sensor.read()
    assert pressure == 1002 and temperature == 24
    print(humidity, temperature, pressure)`;
}

if (pageFilter.includes('bme280')) {
  scenarios.bme280 = `from machine import I2C
from steami import Steami
from bme280 import BME280
from bme280.const import STANDBY_62_5_MS
from bme280.exceptions import BME280NotFound
try:
    sensor = BME280(I2C(1))
except BME280NotFound:
    assert Steami.release_name() in ("V1a", "V1b")
else:
    assert Steami.release_name() == "V1c"
    assert sensor.device_id() == 0x60
    sensor.set_continuous(standby=STANDBY_62_5_MS)
    assert sensor.read() == (24, 1002, 58)
    assert sensor.altitude(1002) == 0
    assert sensor.altitude(pressure_hpa=1002) > 0
    print(sensor.read())`;
}

if (pageFilter.includes('daplink')) {
  scenarios.daplink = `from machine import I2C
from steami import UsbFile
from daplink_bridge import DaplinkBridge
from daplink_flash import DaplinkFlash
bridge = DaplinkBridge(I2C(1))
assert bridge.device_id() == 0x4c
bridge.clear_config()
bridge.write_config("test")
file = DaplinkFlash(bridge)
usb = UsbFile()
assert usb.clear()
assert usb.set_name("MESURES", "CSV")
assert usb.write_line("temp;humidite")
assert file.get_filename() == ("MESURES", "CSV")
assert file.write_line("24;58") == 6
assert file.read() == b"temp;humidite\\n24;58\\n"
assert file.read(4) == b"temp"
assert file.read_sector(1) == b"\\xff" * 256
file.clear_flash()
assert file.read() == b""
assert bridge.read_config() == b"test"
print("CSV écrit, relu et effacé. Configuration préservée.")`;
  scenarios.adc = `from machine import ADC, Pin
value = ADC(Pin("P3")).read_u16()
assert 0 < value < 65535
print(value)`;
}

if (pageFilter.includes('ism330dl') || pageFilter.includes('steami-config')) {
  scenarios.motion = `from machine import I2C
from ism330dl import ISM330DL
sensor = ISM330DL(I2C(1))
assert sensor.orientation() == "TOP_EDGE_DOWN"
assert sensor.motion() == ("TURNING RIGHT", 45)
sensor.set_accel_offset(ox=0.25)
assert sensor.acceleration_g()[0] == 0.75
print(sensor.acceleration_g(), sensor.motion())`;
  scenarios.config = `from steami import Steami
config = Steami.config()
config.board_name = "Simulated STeaMi"
config.set_boot_count(5)
config.set_accelerometer_calibration(ox=0.125)
config.save()
reloaded = Steami.config()
assert reloaded.board_name == "Simulated STeaMi"
assert reloaded.get_boot_count() == 5
sensor = Steami.ism330dl()
reloaded.apply_accelerometer_calibration(sensor)
assert sensor.get_accel_offset() == (0.125, 0, 0)
print("Configuration saved, read back and applied")`;
}

if (pageFilter.includes('imp34dt05')) {
  scenarios.microphone = `from array import array
from im34dt05 import IMP34DT05, compute_rms
from steami import Microphone
from time import sleep_ms
mic = IMP34DT05()
assert mic.begin()
mic.set_level_window_ms(20)
sleep_ms(25)
assert mic.level_ready()
assert mic.level_db_spl() == 70
assert not mic.level_ready()
assert mic.dominant_frequency_hz() == 440
samples = array("h", bytes(640))
assert len(samples) == 320
assert mic.readinto(memoryview(samples)[160:], True) == 160
assert samples[0] == 0 and compute_rms(samples[160:]) > 0
assert Microphone().readinto(samples) == 320
assert min(samples) < 0 < max(samples)
print("70 dB SPL, 440 Hz, PCM 16 bits")`;
}

if (pageFilter.includes('bq27441')) {
  scenarios.battery = `from machine import I2C
from bq27441 import BQ27441
from steami import Battery
gauge = BQ27441(I2C(1))
assert gauge.state_of_charge() == 72
assert gauge.voltage_mv() == 3820
assert gauge.current_average() == -90
assert gauge.capacity_remaining() == 640
assert gauge.capacity_full() == 900
assert Battery().full_capacity() == gauge.capacity_full()
print("72 %, 3820 mV, -90 mA, 640 / 900 mAh")`;
}

if (pageFilter.includes('lis2mdl')) {
  scenarios.lis2mdl = `from machine import I2C
from lis2mdl import LIS2MDL
from lis2mdl.device import LIS2MDL as Device
assert LIS2MDL is Device
sensor = LIS2MDL(I2C(1))
assert sensor.magnetic_field() == (0, 300, 0)
assert sensor.magnetic_field_ut() == (0, 45, 0)
assert sensor.magnitude_ut() == 45
assert sensor.heading_flat_only() == 0
assert sensor.heading_with_tilt_compensation(lambda: (0, 0, -1)) == 0
assert abs(sensor.heading_from_vectors_tilt(-240, 0, 180, 0, 0.6, -0.8) - 90) < 0.01
assert sensor.direction_label(90) == "E"
sensor.power_off()
assert sensor.read_one_shot() == (0, 300, 0)
assert sensor.get_mode() == "idle"
print("45 µT, cap Nord et lecture ponctuelle vérifiés")`;
}

if (pageFilter.includes('/ecran.md') || pageFilter.includes('/ecran/')) {
  scenarios.screenText = `from framebuf import FrameBuffer, GS4_HMSB
from steami import Screen
from steami_screen import RED, WHITE
screen = Screen()
assert screen.begin()
assert screen.text_width("Été", 2) == 48
assert screen.text_height(2) == (32 if screen.width == 240 else 16)
screen.text("Été", at=(10, 30), scale=2)
screen.text("Nord", at="N")
screen.title("STeaMi", color=RED)
screen.subtitle("A", "B", color=WHITE)
screen.show()
fb = FrameBuffer(bytearray(32), 8, 8, GS4_HMSB)
fb.ellipse(4, 4, 2, 2, 8, True, 1)
assert fb.pixel(5, 3) == 8
assert fb.pixel(3, 3) == 0
assert fb.pixel(5, 5) == 0
print("Texte, couleurs et quadrant de l'ellipse vérifiés")`;
}

if (pageFilter.includes('/stockage.md') || pageFilter.includes('/stockage/')) {
  scenarios.flashFiles = `import os
path = "/flash/test-fichier.txt"
try:
    open(path).close()
except OSError:
    pass
else:
    raise AssertionError("A new file already exists")
with open(path, "a") as file:
    file.write("premiere ligne\\n")
with open(path, "a") as file:
    file.write("deuxieme ligne\\n")
assert "test-fichier.txt" in os.listdir("/flash")
assert os.statvfs("/flash")[3] < os.statvfs("/flash")[2]
with open(path) as file:
    assert list(file) == ["premiere ligne\\n", "deuxieme ligne\\n"]
with open(path, "w") as file:
    file.write("remplacement\\n")
with open(path) as file:
    assert file.read() == "remplacement\\n"
print("Lecture, ajout et remplacement vérifiés")`;
}

if (pageFilter.includes('sleep_on_button')) {
  scenarios.expanderIrq = `from machine import I2C
from mcp23009e import MCP23009E, MCP23009Pin
from mcp23009e.const import MCP23009_BTN_UP
from time import sleep_ms
pin = MCP23009Pin(MCP23009E(I2C(1)), MCP23009_BTN_UP, MCP23009Pin.IN, MCP23009Pin.PULL_UP)
levels = []
def record(source):
    levels.append(source.irq_level())
pin.irq(record)
sleep_ms(475)
assert levels == [0, 1], levels
pin.irq(None)
print("Falling and rising edges verified")`;
}

if (pageFilter.includes('steami-board')) {
  scenarios.functional = `from machine import I2C
from steami import Accelerometer, Chip, Light, Screen, Status, Steami, Temperature
temperature = Temperature()
assert temperature.chip() == ""
assert temperature.status() == Status.NOT_STARTED
assert temperature.read() == 20
assert temperature.is_available()
is_v1c = Steami.is_v1c()
assert temperature.chip() == (Chip.BME280 if is_v1c else Chip.WSEN_HIDS)
assert Screen().begin()
lamp = Light()
assert lamp.begin() == (not is_v1c)
assert lamp.chip() == ("" if is_v1c else Chip.APDS9960)
assert Steami.claim(Chip.BME280) == (Status.OK if is_v1c else Status.NOT_RESPONDING)
assert (0x76 in I2C(1).scan()) == is_v1c
assert (0x5F in I2C(1).scan()) == (not is_v1c)
assert I2C(3).scan() == []
acceleration = Accelerometer().read()
x, y, z = acceleration
assert (x, y, z) == (acceleration.x, acceleration.y, acceleration.z)
assert len(acceleration) == 3
sensor = Steami.bme280() if is_v1c else Steami.wsen_hids()
assert sensor.temperature() == 20
config = Steami.config()
config.set_temperature_calibration("bme280" if is_v1c else "wsen_hids", gain=1, offset=2)
config.save()
assert Steami.calibrate(temperature.chip())
assert Steami.calibrated(temperature.chip())
assert sensor.temperature() == 22
print(temperature.chip(), acceleration, I2C(1).scan())`;
}

const csvExamples = {
  'lis2mdl/field-logger': ['LIS2MDL.CSV', 'secondes,x_ut,y_ut,z_ut,norme_ut,temperature_c'],
  'bq27441/battery-logger': [
    'BATTERY.CSV',
    'seconds,voltage_mv,charge_percent,current_ma,remaining_mah',
  ],
  'imp34dt05/sound-logger': ['DATA.CSV', 'seconds,leq_db_spl,max_db_spl,peak'],
  'daplink_flash/examples/data_logger.py': ['DATA.CSV', 'seconds,light'],
  'wsen-hids/data-logger': ['DATA.CSV', 'secondes,humidite,temperature'],
  'wsen-pads/weather-station': ['WSTATION.CSV', 'temperature;pression'],
  'bme280/weather-station': ['WEATHER.CSV', 'temperature;pression;humidite;altitude'],
};
const sampleIdOf = (source) =>
  source?.match(/micropython-steami-sample\/examples\/(.+)\/main\.py$/)?.[1];
const csvFor = (source) =>
  csvExamples[sampleIdOf(source) ?? source?.split('/').slice(-3).join('/')];
const results = [];
const checks = [];
try {
  await request('Network.enable', {});
  await request('Network.setBypassServiceWorker', { bypass: true });
  await request('Network.setCacheDisabled', { cacheDisabled: true });
  await request('Page.reload', { ignoreCache: true });
  const programs = examples.filter(
    (block) =>
      block.candidate &&
      (pageFilter === 'journalisation'
        ? csvFor(block.source)
        : pageFilter
            .split(',')
            .some((filter) => block.page.includes(filter) || block.source?.includes(filter))),
  );
  await evaluate(
    `(${prepare})(${JSON.stringify([
      ...programs.map((block) => block.code),
      ...Object.values(scenarios),
    ])})`,
  );
  for (const revision of ['V1a', 'V1b', 'V1c']) {
    console.error(`Simulation ${revision} · ${programs.length} programmes`);
    await evaluate('Simulator.fileStorage = Object.create(null)');
    for (const [index, { page, ligne, source, code, attachments }] of programs.entries()) {
      if (index && index % 50 === 0) console.error(`${revision} · ${index}/${programs.length}`);
      const sampleId = sampleIdOf(source);
      // Marqueurs de code : blocs sans source, ou dont la source est un programme du sample.
      const markable = !source || sampleId;
      const basename = sampleId ?? source?.split('/').at(-1);
      const screenChapter = page.endsWith('/ecran.md') || page.includes('/ecran/');
      const sourceDriver = sampleId
        ? sampleId.split('/')[0]
        : source?.match(/\/([\w-]+)\/examples\/[^/]+$/)?.[1];
      const screenDriver =
        sourceDriver === 'gc9a01'
          ? 'gc9a01'
          : sourceDriver === 'ssd1327' || (screenChapter && /import ssd1327/.test(code))
            ? 'ssd1327'
            : undefined;
      const climateSensor = ['bme280', 'wsen-hids', 'wsen-pads'].includes(sourceDriver)
        ? sourceDriver
        : undefined;
      let csv = csvFor(source);
      let storageExample;
      if ((page.endsWith('/stockage.md') || page.includes('/stockage/')) && markable) {
        if (code.includes('os.statvfs("/flash")')) storageExample = 'flash-list';
        else if (code.includes('open("/flash/mesures.csv", "a")')) storageExample = 'flash-append';
        else if (code.includes('open("/flash/mesures.csv")')) storageExample = 'flash-read';
        else if (code.includes('fichier.set_filename("TEMP", "CSV")'))
          csv = ['TEMP.CSV', 'secondes;temperature'];
      }
      let ioExample;
      if (page.includes('/micropython/io/')) {
        const markers = {
          'MENU pour finir': 'io-wait',
          'Taper plusieurs fois': 'io-presses',
          'Compteur de tapes': 'io-taps',
          appuis_callback: 'io-callback',
          'COULEURS =': 'io-rgb',
          'AIR =': 'io-buzzer',
          'Pin("P0", Pin.OUT)': 'io-output',
          'Pin("P1", Pin.IN': 'io-input',
          'ADC(Pin("P2"))': 'io-adc',
          'PWM(Pin("P10")': 'io-pwm',
        };
        ioExample =
          basename === 'buttons.py'
            ? basename
            : Object.entries(markers).find(([marker]) => code.includes(marker))?.[1];
      }
      let advancedExample;
      if (page.includes('/micropython/avance/')) {
        const markers = {
          'Appels du callback': 'advanced-timer',
          'Fronts descendants': 'advanced-pin-irq',
          'alloc_emergency_exception_buf(100)': 'advanced-schedule',
          'Durée de la veille': 'advanced-sleep',
          'annee, mois, jour, jour_semaine': 'advanced-rtc',
        };
        advancedExample = Object.entries(markers).find(([marker]) => code.includes(marker))?.[1];
      }
      const sourceExamples = {
        'ism330dl/examples/basic_read.py': 'basic_read.py',
        'bq27441/examples/fuel_gauge.py': 'fuel_gauge.py',
        'steami/examples/microphone.py': 'microphone.py',
        'im34dt05/examples/sound_level.py': 'sound_level.py',
        'steami_screen/examples/watch.py': 'watch.py',
        'apds9960/examples/gesture.py': 'apds-gesture',
        'apds9960/examples/ambient_light.py': 'apds-light',
        'apds9960/examples/proximity.py': 'apds-proximity',
      };
      const inlineReadings = [
        ['/capteurs/batterie.md', '.current()', 'sensor-battery'],
        ['/capteurs/boussole.md', 'Calibration terminée. Poser', 'compass-flat'],
        ['/capteurs/boussole.md', 'Calibration terminée. Pencher', 'compass-tilt'],
        ['/capteurs/boussole.md', 'µT, intensité', 'sensor-field'],
        ['/capteurs/distance.md', 'mm ({:.1f} cm)', 'sensor-distance'],
        ['/capteurs/environnement.md', '.altitude()', 'sensor-environment'],
        ['/capteurs/lumiere.md', 'couleur.read()', 'sensor-rgb'],
        ['/capteurs/lumiere.md', 'Passer la main', 'sensor-gesture'],
        ['/capteurs/microphone.md', 'claquements += 1', 'sensor-clap'],
        ['/capteurs/microphone.md', 'ecran.gauge(', 'screen-inline'],
        ['/capteurs/microphone.md', '.frequency()', 'sensor-frequency'],
        ['/capteurs/mouvement.md', 'rotation =', 'sensor-motion'],
        ['/micropython/carte.md', 'Pression :', 'board-readings'],
        ['/micropython/carte.md', 'fichier.get_filename()', 'board-usb-name'],
        ['/micropython/carte.md', 'Chip.', 'board-chip-reading'],
        ['/micropython/communication/i2c.md', 'address=0x77', 'external-bme-reading'],
      ];
      const readingExample = markable
        ? inlineReadings.find(
            ([suffix, marker]) => page.endsWith(suffix) && code.includes(marker),
          )?.[2]
        : sourceExamples[source.split('/').slice(-3).join('/')];
      const screenExample =
        readingExample ??
        advancedExample ??
        ioExample ??
        storageExample ??
        (sampleId && !screenChapter
          ? sampleId
          : source?.includes('/ssd1327/examples/')
            ? basename
            : screenChapter
              ? !markable
                ? basename
                : code.includes('.show()')
                  ? 'screen-inline'
                  : null
              : climateSensor || source?.endsWith('/steami_config/examples/erase_config.py')
                ? basename
                : source?.endsWith('/vl53l1x/examples/distance.py')
                  ? 'tof-distance.py'
                  : source?.includes('/vl53l1x/examples/')
                    ? basename
                    : source?.endsWith('/mcp23009e/examples/buttons.py')
                      ? 'mcp-buttons.py'
                      : source?.endsWith('/mcp23009e/examples/i2c_scan.py')
                        ? 'mcp-i2c_scan.py'
                        : source?.includes('/mcp23009e/examples/')
                          ? basename
                          : source?.endsWith('/lis2mdl/examples/basic_read.py')
                            ? 'lis2mdl-basic_read.py'
                            : [
                                  '/steami-screen.md',
                                  '/gc9a01.md',
                                  '/ism330dl.md',
                                  '/imp34dt05.md',
                                  '/bq27441.md',
                                  '/lis2mdl.md',
                                  '/steami-board.md',
                                ].some((suffix) => page.endsWith(suffix)) ||
                                page.includes('/exemples/steami-board/') ||
                                page.includes('/exemples/steami-config/') ||
                                source?.endsWith('/steami/examples/pads.py')
                              ? basename
                              : null);
      const daplinkExample = sampleId ?? source?.split('/').slice(-2).at(-1);
      const flash = page.endsWith('/daplink-flash.md');
      const observationLimits = {
        'advanced-timer': 4500,
        'advanced-pin-irq': 12000,
        'advanced-schedule': 1250,
        'advanced-sleep': 2500,
        'compass-flat': 14000,
        'compass-tilt': 14000,
        'apds9960/color-lamp': 5000,
        'pads.py': 1150,
        'buttons.py': 1100,
        'io-wait': 1600,
        'io-presses': 1700,
        'io-taps': 4400,
        'io-rgb': 5700,
        'io-buzzer': 6200,
        'io-output': 1600,
        'io-adc': 1500,
        'io-pwm': 4800,
        'lookup_table.py': 5600,
        'ssd1327/blink-animation': 8000,
        'framebuf_scroll.py': 2600,
        'flash-append': 18000,
        'erase_config.py': 2000,
        'wsen-hids/humidity-alert': 1600,
        'threshold_alert.py': 2700,
        'heater_demo.py': 1600,
        'pressure_trend.py': 11500,
        'floor_detector.py': 17100,
        'object_counter.py': 2400,
        'gesture_detection.py': 1300,
        'vl53l1x/parking-sensor': 1500,
        'mcp23009e/reaction-timer': 28500,
        'mcp23009e/simon': 4000,
        'mcp23009e/i2c-scan': 1900,
        'mcp23009e/combination-lock': 1500,
        'mcp23009e/menu-navigation': 1500,
        'mcp23009e/dpad-piano': 1600,
        'mcp23009e/music-player': 1500,
        'calibrate_temperature.py': 3500,
        'calibrate_accelerometer.py': 8500,
        'calibrate_microphone.py': 18000,
        'ism330dl/spirit-level': 6500,
        'rotation.py': 2700,
        'invert.py': 1700,
        'activites/buzzer-self-test': 3000,
        'imp34dt05/voice-activity-detector': 1800,
        'imp34dt05/sound-logger': 13000,
        'bq27441/tamagotchi': 5200,
        'shades.py': 3500,
        'illusion.py': 3500,
        'door_sensor.py': 9000,
        'lis2mdl/metal-detector': 5800,
        'low_power_one_shot.py': 12500,
        'calibrate_2d.py': 13000,
        'lis2mdl/compass-display': 26000,
        'magnet_compass.py': 16000,
        'tilt_compensated_heading.py': 12000,
      };
      const oledLimit =
        screenDriver === 'ssd1327'
          ? revision === 'V1c'
            ? 1300
            : basename === 'invert.py'
              ? 4300
              : null
          : null;
      const runLimit =
        oledLimit ??
        observationLimits[screenExample] ??
        observationLimits[basename] ??
        (flash && ['erase_flash.py', 'daplink-flash/sensor-log'].includes(daplinkExample)
          ? 2500
          : null);
      // Modules copiés à côté du main.py (annexes du bloc) : fournis à la lecture de Skulpt.
      const annexes = Object.fromEntries(
        await Promise.all(
          attachments.map(async (name) => [
            name,
            await readFile(join(root, dirname(source), name), 'utf8'),
          ]),
        ),
      );
      results.push({
        page,
        ligne,
        source,
        exemple: screenExample,
        revision,
        ...(await evaluate(
          `runWikiExample(...${JSON.stringify([code, revision, null, screenExample, csv, runLimit, climateSensor, screenDriver, annexes])})`,
        )),
      });
    }
    for (const [scenario, code] of Object.entries(scenarios)) {
      checks.push({
        revision,
        scenario,
        ...(await evaluate(
          `runWikiExample(${JSON.stringify(code)}, ${JSON.stringify(revision)}, ${JSON.stringify(scenario)})`,
        )),
      });
    }
  }
  console.log(
    JSON.stringify(
      {
        inventaire: examples.map(({ code: _code, ...block }) => block),
        scenarios: checks,
        executions: results,
      },
      null,
      2,
    ),
  );
} finally {
  ws.close();
  await fetch(new URL(`/json/close/${tab.id}`, devtools));
}
