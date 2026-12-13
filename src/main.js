import * as THREE from 'three';
import './style.css';
import { createRocketRig, ROCKET_VARIETIES } from './rocketBuilder.js';
import { createSolarSystem, computeMissionMetrics } from './solarSystem.js';
import { createRoverSurface } from './roverMode.js';
import { createVoiceCopilot } from './voiceCopilot.js';
import { EARTH_PLACES, EARTH_ROADS } from './earthAtlas.js';

// Renderer & Scene
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance'
});
// Cap pixel ratio at 1.5: ratio 2 quadruples fragment work for little
// visible gain on this art style and is the #1 cause of frame drops.
let pixelRatioCap = Math.min(window.devicePixelRatio, 1.5);
renderer.setPixelRatio(pixelRatioCap);
renderer.setSize(window.innerWidth, window.innerHeight);

// Only touch the DOM when the text actually changes (per-frame textContent
// writes force style/layout work even for identical values).
const _hudCache = new WeakMap();
function setText(el, value) {
  if (_hudCache.get(el) !== value) {
    _hudCache.set(el, value);
    el.textContent = value;
  }
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x040714);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.2, 2200);

// Lighting
scene.add(new THREE.AmbientLight(0xcbd5e1, 0.9));
const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
keyLight.position.set(35, 65, 45);
scene.add(keyLight);

// Subsystems
const solar = createSolarSystem(scene);
const rocket = createRocketRig();
scene.add(rocket.root);

const roverSurface = createRoverSurface(scene);

// Reused scratch objects: allocating Vector3/Quaternion/arrays every frame
// causes GC pauses that show up as stutter.
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const UP = new THREE.Vector3(0, 1, 0);
const EARTH_PLACE_BY_ID = new Map(EARTH_PLACES.map((p) => [p.id, p]));
const allTargets = [solar.spaceStation, ...solar.planets];


// Bright beacon visible in Solar System Overview lens
const rocketBeacon = new THREE.Mesh(
  new THREE.SphereGeometry(2.6, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xff595e, transparent: true, opacity: 0.9 })
);
rocketBeacon.visible = false;
scene.add(rocketBeacon);

// Explosion fireball group (for Solar Heat blast)
const blastGroup = new THREE.Group();
blastGroup.visible = false;
const blastSphere = new THREE.Mesh(
  new THREE.SphereGeometry(2.5, 20, 16),
  new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.9 })
);
const blastCore = new THREE.Mesh(
  new THREE.SphereGeometry(1.5, 16, 12),
  new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95 })
);
blastGroup.add(blastSphere, blastCore);
scene.add(blastGroup);

// Game State
const earth = solar.planets.find((p) => p.id === 'earth');
const mars = solar.planets.find((p) => p.id === 'mars');
const visitedPlanets = new Set(['earth']);

const state = {
  mode: 'builder', // 'builder' | 'countdown' | 'flight' | 'rover' | 'exploded'
  lens: 'rocket', // 'rocket' | 'captain' | 'solar'
  currentPlanet: earth,
  missionTarget: mars,
  supersonicAutopilot: false,
  dockedAtStation: false,
  nearTarget: null,
  speed: 0,
  countdownTimer: 0,
  blastTimer: 0,
  hitCooldown: 0,
  builderOrbitAngle: 0.45,
  voiceEnabled: true,
  earthLayer: 'atmosphere' // 'atmosphere' | 'stratosphere' | 'ionosphere' | 'space'
};

// DOM Elements
const hudPlanet = document.getElementById('hud-planet');
const hudMission = document.getElementById('hud-mission');
const hudLayer = document.getElementById('hud-layer');
const hudSpeed = document.getElementById('hud-speed');
const hudVisited = document.getElementById('hud-visited');
const hudHeat = document.getElementById('hud-heat');
const btnVoiceToggle = document.getElementById('btn-voice-toggle');
const btnMission = document.getElementById('btn-mission');
const btnCamera = document.getElementById('btn-camera');
const btnRebuild = document.getElementById('btn-rebuild');
const btnRover = document.getElementById('btn-rover');
const btnLaunch = document.getElementById('btn-launch');
const builderPanel = document.getElementById('builder-panel');
const buildStepBanner = document.getElementById('build-step-banner');
const solarPassport = document.getElementById('solar-passport');
const planetListEl = document.getElementById('planet-list');
const btnLand = document.getElementById('btn-land');
const roverPanel = document.getElementById('rover-panel');
const roverPlanetTitle = document.getElementById('rover-planet-title');
const roverSamples = document.getElementById('rover-samples');
const roverTip = document.getElementById('rover-tip');
const earthPlacesListEl = document.getElementById('earth-places-list');
const btnBoardRocket = document.getElementById('btn-board-rocket');
const cockpitOverlay = document.getElementById('cockpit-overlay');
const centerBanner = document.getElementById('center-banner');
const varietyPurpose = document.getElementById('variety-purpose');

const planetModal = document.getElementById('planet-modal');
const modalSwatch = document.getElementById('modal-planet-swatch');
const modalName = document.getElementById('modal-planet-name');
const modalTagline = document.getElementById('modal-planet-tagline');
const modalFacts = document.getElementById('modal-planet-facts');
const modalAtmo = document.getElementById('modal-planet-atmo');
const modalUnique = document.getElementById('modal-planet-unique');
const modalQuizBox = document.getElementById('modal-quiz-box');
const btnSpeakFact = document.getElementById('btn-speak-fact');
const btnDeployRoverModal = document.getElementById('btn-deploy-rover-modal');
const btnHopNext = document.getElementById('btn-hop-next');

const stationModal = document.getElementById('station-modal');
const stationFleetEl = document.getElementById('station-fleet');
const btnStationLaunch = document.getElementById('btn-station-launch');
const btnStationCustom = document.getElementById('btn-station-custom');

const missionModal = document.getElementById('mission-modal');
const missionInput = document.getElementById('mission-text-input');
const btnMissionGo = document.getElementById('btn-mission-go');
const missionGrid = document.getElementById('mission-grid');
const missionBriefTitle = document.getElementById('mission-brief-title');
const missionBriefDetails = document.getElementById('mission-brief-details');
const btnMissionLaunch = document.getElementById('btn-mission-launch');
const btnMissionSupersonic = document.getElementById('btn-mission-supersonic');

const hudBottom = document.getElementById('hud-bottom');
const minimapCanvas = document.getElementById('minimap-canvas');
const minimapCtx = minimapCanvas.getContext('2d');
const minimapTitle = document.getElementById('minimap-title');

function narrate(text) {
  if (!state.voiceEnabled || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.98;
  u.pitch = 1.04;
  window.speechSynthesis.speak(u);
}

btnVoiceToggle.addEventListener('click', () => {
  state.voiceEnabled = !state.voiceEnabled;
  btnVoiceToggle.textContent = state.voiceEnabled ? '🔊 Voice: On' : '🔇 Voice: Off';
  if (!state.voiceEnabled && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
});

// Input State
const keys = new Set();

const voiceCopilot = createVoiceCopilot({
  planets: solar.planets,
  spaceStation: solar.spaceStation,
  getCurrentPlanet: () => state.currentPlanet || earth,
  onSelectMission: (p) => selectMissionTarget(p),
  onLaunch: (supersonic) => startLaunchSequence(supersonic),
  onShowPlanetInfo: (p) => openPlanetModal(p),
  onDeployRover: () => {
    if (state.mode !== 'rover') enterRoverMode();
  },
  onSwitchLens: (targetLens) => {
    state.lens = targetLens;
    const labelMap = {
      rocket: 'Lens: Rocket',
      captain: 'Lens: Captain',
      solar: 'Lens: Solar System'
    };
    btnCamera.textContent = labelMap[state.lens];
    updateUIForMode();
  },
  onAimTarget: (dest) => {
    if (state.mode === 'flight') {
      const dir = dest.position.clone().sub(rocket.root.position).normalize();
      rocket.root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    }
  }
});

window.addEventListener('keydown', (e) => {
  if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
    e.preventDefault();
  }
  keys.add(e.code);

  if (e.code === 'KeyC') {
    cycleCameraLens();
  } else if ((e.code === 'KeyL' || e.code === 'Enter') && state.mode === 'flight' && state.nearTarget) {
    landOrDockAt(state.nearTarget);
  } else if (e.code === 'KeyB' && state.mode === 'rover') {
    boardRoverIntoRocket();
  }
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function parkRocketOnCurrentLocation() {
  rocket.root.visible = true;
  rocket.spinGroup.rotation.y = 0;
  rocket.root.rotation.set(0, 0, 0);
  state.supersonicAutopilot = false;

  if (state.dockedAtStation) {
    const st = solar.spaceStation;
    rocket.root.position.set(st.position.x, st.position.y + 4.4, st.position.z);
    setText(hudPlanet, 'Space Station');
    btnLaunch.textContent = 'Undock & Launch!';
    btnRover.classList.add('hidden');
  } else {
    const p = state.currentPlanet;
    solar.placePadOnPlanet(p);
    rocket.root.position.set(p.position.x, p.position.y + p.radius + 2.0, p.position.z);
    setText(hudPlanet, p.name);
    btnLaunch.textContent = `Launch from ${p.name}!`;
    btnRover.classList.remove('hidden');
  }
}

function updateUIForMode() {
  const isBuilder = state.mode === 'builder';
  const isFlight = state.mode === 'flight' || state.mode === 'countdown';
  const isRover = state.mode === 'rover';

  builderPanel.classList.toggle('hidden', !isBuilder);
  solarPassport.classList.toggle('hidden', !isFlight);
  roverPanel.classList.toggle('hidden', !isRover);
  btnRebuild.classList.toggle('hidden', !isBuilder);
  btnLaunch.classList.toggle('hidden', isRover);
  if (!isBuilder || state.dockedAtStation) {
    btnRover.classList.add('hidden');
  } else {
    btnRover.classList.remove('hidden');
  }

  cockpitOverlay.classList.toggle('hidden', !(state.lens === 'captain' && !isBuilder));
  rocketBeacon.visible = state.lens === 'solar' && !isRover;

  solar.planets.forEach((p) => {
    p.label.visible = !(state.mode === 'builder' && p === state.currentPlanet && !state.dockedAtStation);
  });

  if (isFlight) {
    btnLaunch.textContent = 'Return to Hangar';
  } else if (isBuilder) {
    btnLaunch.textContent = state.dockedAtStation
      ? 'Undock & Launch!'
      : `Launch from ${state.currentPlanet.name}!`;
  }

  if (isRover) {
    hudBottom.innerHTML = `
      <div class="key-hint"><kbd>Arrows</kbd> Drive Rover</div>
      <div class="key-hint"><kbd>Space</kbd> Turbo Boost</div>
      <div class="key-hint"><kbd>B</kbd> Bring Rover Into Rocket</div>
      <div class="key-hint"><kbd>C</kbd> Switch View</div>
    `;
  } else {
    hudBottom.innerHTML = `
      <div class="key-hint"><kbd>Arrows</kbd> Dodge Asteroids &amp; Steer</div>
      <div class="key-hint"><kbd>Space</kbd> Supersonic Boost</div>
      <div class="key-hint"><kbd>Q</kbd> / <kbd>E</kbd> / <kbd>Shift</kbd> Spin</div>
      <div class="key-hint"><kbd>L</kbd> Land / Dock</div>
      <div class="key-hint"><kbd>C</kbd> Lens (Rocket / Captain / Solar System)</div>
    `;
  }
}

function cycleCameraLens() {
  if (state.mode === 'rover') {
    state.lens = state.lens === 'rocket' ? 'captain' : 'rocket';
  } else {
    const order = ['rocket', 'captain', 'solar'];
    const idx = (order.indexOf(state.lens) + 1) % order.length;
    state.lens = order[idx];
  }

  const labelMap = {
    rocket: 'Lens: Rocket',
    captain: 'Lens: Captain',
    solar: 'Lens: Solar System'
  };
  btnCamera.textContent = labelMap[state.lens];
  updateUIForMode();
}

function syncVarietyButtons(varietyId) {
  document.querySelectorAll('#variety-row .chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.variety === varietyId);
  });
  const v = ROCKET_VARIETIES[varietyId];
  if (v) {
    varietyPurpose.textContent = v.purpose;
    document.querySelectorAll('.chip-row').forEach((row) => {
      const part = row.dataset.part;
      row.querySelectorAll('.chip').forEach((c) => {
        c.classList.toggle('active', c.dataset.val === v[part]);
      });
    });
    document.querySelectorAll('#color-row .color-dot').forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.color === v.color);
    });
  }
}

// Builder Controls
document.querySelectorAll('#variety-row .chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    const vid = btn.dataset.variety;
    rocket.applyVariety(vid);
    syncVarietyButtons(vid);
    rocket.startAssemblyAnimation((txt) => {
      buildStepBanner.textContent = txt;
    });
  });
});

document.querySelectorAll('.chip-row').forEach((row) => {
  const partKey = row.dataset.part;
  row.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      row.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      rocket.setPart(partKey, chip.dataset.val);
      buildStepBanner.textContent = `Updated ${partKey.toUpperCase()} -> ${chip.textContent}`;
    });
  });
});

document.querySelectorAll('#color-row .color-dot').forEach((dot) => {
  dot.addEventListener('click', () => {
    document.querySelectorAll('#color-row .color-dot').forEach((d) => d.classList.remove('active'));
    dot.classList.add('active');
    rocket.setPart('color', dot.dataset.color);
    buildStepBanner.textContent = 'Fresh Space Paint Applied!';
  });
});

btnRebuild.addEventListener('click', () => {
  rocket.startAssemblyAnimation((txt) => {
    buildStepBanner.textContent = txt;
  });
});

btnCamera.addEventListener('click', cycleCameraLens);

// Mission Control Modal ("What is your mission?" + real distance & travel time)
function selectMissionTarget(planet) {
  state.missionTarget = planet;
  hudMission.textContent = `Mission ${planet.name}`;
  const origin = state.currentPlanet || earth;
  const metrics = computeMissionMetrics(origin, planet);

  missionBriefTitle.textContent = `Mission ${planet.name} (from ${origin.name})`;
  missionBriefDetails.textContent =
    `Actual transfer distance: ${metrics.kmFormatted}. At regular rocket speed (~40,000 km/h), it takes about ${metrics.regularTime}. Click Supersonic Boost (or hold Spacebar) to dodge asteroids & comets automatically and zip there fast!`;

  missionGrid.querySelectorAll('.mission-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.pid === planet.id);
  });
}

function openMissionModal() {
  missionGrid.innerHTML = '';
  solar.planets.forEach((p) => {
    if (p.id === state.currentPlanet?.id) return;
    const btn = document.createElement('button');
    btn.className = `mission-chip${state.missionTarget?.id === p.id ? ' active' : ''}`;
    btn.dataset.pid = p.id;
    btn.textContent = p.name;
    btn.addEventListener('click', () => selectMissionTarget(p));
    missionGrid.appendChild(btn);
  });

  if (!state.missionTarget || state.missionTarget.id === state.currentPlanet?.id) {
    const fallback = solar.planets.find((p) => p.id !== state.currentPlanet?.id) || mars;
    selectMissionTarget(fallback);
  } else {
    selectMissionTarget(state.missionTarget);
  }
  missionModal.classList.remove('hidden');
}

function parseMissionText() {
  const txt = missionInput.value.trim().toLowerCase();
  if (!txt) return;
  const found = solar.planets.find((p) => txt.includes(p.id) || txt.includes(p.name.toLowerCase()));
  if (found) {
    selectMissionTarget(found);
  } else {
    showBanner('Try "Mission Mars", "Mission Moon", or "Mission Jupiter"!', 1800);
  }
}

btnMissionGo.addEventListener('click', parseMissionText);
missionInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') parseMissionText();
});

btnMission.addEventListener('click', openMissionModal);
btnMissionLaunch.addEventListener('click', () => {
  missionModal.classList.add('hidden');
  startLaunchSequence(false);
});
btnMissionSupersonic.addEventListener('click', () => {
  missionModal.classList.add('hidden');
  startLaunchSequence(true);
});

// Solar Passport List
let _passportSignature = '';
let _passportDistEls = [];
function renderPassport() {
  const allDestinations = allTargets;
  const signature = `${state.missionTarget?.id}|${[...visitedPlanets].sort().join(',')}`;
  if (signature === _passportSignature && _passportDistEls.length === allDestinations.length) {
    // Fast path: rows unchanged, just refresh distances in place.
    allDestinations.forEach((dest, i) => {
      setText(
        _passportDistEls[i],
        `${Math.round(rocket.root.position.distanceTo(dest.position))}m`
      );
    });
    return;
  }
  _passportSignature = signature;
  _passportDistEls = [];
  planetListEl.innerHTML = '';
  allDestinations.forEach((dest) => {
    const row = document.createElement('div');
    const isVisited = dest.id !== 'station' && visitedPlanets.has(dest.id);
    const isMission = state.missionTarget && state.missionTarget.id === dest.id;
    row.className = `planet-row${isVisited ? ' visited' : ''}`;
    const dist = Math.round(rocket.root.position.distanceTo(dest.position));
    row.innerHTML = `
      <div class="planet-row-left">
        <span class="planet-swatch" style="background:${dest.color}"></span>
        <span>${dest.name}${isMission ? ' ★' : isVisited ? ' ✓' : ''}</span>
      </div>
      <span class="planet-dist">${dist}m</span>
    `;
    _passportDistEls.push(row.querySelector('.planet-dist'));
    row.addEventListener('click', () => {
      if (state.mode === 'flight') {
        const dir = dest.position.clone().sub(rocket.root.position).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        rocket.root.quaternion.copy(q);
      }
    });
    planetListEl.appendChild(row);
  });

  hudVisited.textContent = `${visitedPlanets.size} / ${solar.planets.length}`;
}

function showBanner(text, durationMs = 1500) {
  centerBanner.textContent = text;
  centerBanner.classList.remove('hidden');
  if (durationMs > 0) {
    setTimeout(() => {
      if (centerBanner.textContent === text) {
        centerBanner.classList.add('hidden');
      }
    }, durationMs);
  }
}

function startLaunchSequence(useSupersonic = false) {
  planetModal.classList.add('hidden');
  stationModal.classList.add('hidden');
  missionModal.classList.add('hidden');
  state.supersonicAutopilot = useSupersonic;
  state.mode = 'countdown';
  state.countdownTimer = 2.0;
  state.dockedAtStation = false;
  state.earthLayer = state.currentPlanet?.id === 'earth' ? 'atmosphere' : 'space';

  // Aim slightly toward chosen mission target upon liftoff
  if (state.missionTarget) {
    const dir = state.missionTarget.position.clone().sub(rocket.root.position).normalize();
    rocket.root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  }
  updateUIForMode();
}

btnLaunch.addEventListener('click', () => {
  if (state.mode === 'builder') {
    openMissionModal();
  } else {
    state.mode = 'builder';
    state.speed = 0;
    parkRocketOnCurrentLocation();
    updateUIForMode();
  }
});

// Planet Discovery Modal
function openPlanetModal(planet) {
  modalSwatch.style.background = planet.color;
  modalName.textContent = `Welcome to ${planet.name}!`;
  modalTagline.textContent = planet.tagline;
  modalFacts.innerHTML = `
    <div class="fact-box"><span>Day Length</span><strong>${planet.dayLength}</strong></div>
    <div class="fact-box"><span>Moons</span><strong>${planet.moons}</strong></div>
    <div class="fact-box"><span>Temperature</span><strong>${planet.temp}</strong></div>
  `;
  modalAtmo.textContent = `Atmosphere & Gases: ${planet.atmosphere || 'Space vacuum'}`;
  modalUnique.textContent = planet.unique;

  // Automatically voice over planet specialty & dangerous gases on landing!
  if (planet.landingVoice) {
    narrate(`${planet.landingVoice} ${planet.unique}`);
  }

  // Render interactive Space Knowledge Quiz
  if (planet.quiz) {
    modalQuizBox.classList.remove('hidden');
    modalQuizBox.innerHTML = `<strong>Space Quiz: ${planet.quiz.q}</strong><div class="quiz-options"></div>`;
    const optsEl = modalQuizBox.querySelector('.quiz-options');
    planet.quiz.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        if (idx === planet.quiz.answer) {
          btn.classList.add('correct');
          btn.textContent = `★ Correct! ${optText}`;
        } else {
          btn.classList.add('wrong');
        }
      });
      optsEl.appendChild(btn);
    });
  } else {
    modalQuizBox.classList.add('hidden');
  }

  planetModal.classList.remove('hidden');
}

btnSpeakFact.addEventListener('click', () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(
      `${modalName.textContent}. ${modalTagline.textContent}. ${modalUnique.textContent}`
    );
    msg.rate = 0.96;
    window.speechSynthesis.speak(msg);
  }
});

btnDeployRoverModal.addEventListener('click', () => {
  planetModal.classList.add('hidden');
  enterRoverMode();
});

btnRover.addEventListener('click', () => {
  enterRoverMode();
});

btnHopNext.addEventListener('click', () => {
  planetModal.classList.add('hidden');
  openMissionModal();
});

// Space Station Hangar Modal
function openStationModal() {
  stationFleetEl.innerHTML = '';
  Object.values(ROCKET_VARIETIES).forEach((v) => {
    const btn = document.createElement('button');
    btn.className = `fleet-card${rocket.config.variety === v.id ? ' active' : ''}`;
    btn.innerHTML = `<strong>${v.name}</strong><span>${v.purpose}</span>`;
    btn.addEventListener('click', () => {
      rocket.applyVariety(v.id);
      syncVarietyButtons(v.id);
      openStationModal();
    });
    stationFleetEl.appendChild(btn);
  });
  stationModal.classList.remove('hidden');
}

btnStationLaunch.addEventListener('click', () => {
  stationModal.classList.add('hidden');
  openMissionModal();
});
btnStationCustom.addEventListener('click', () => {
  stationModal.classList.add('hidden');
  state.mode = 'builder';
  updateUIForMode();
});

function landOrDockAt(target) {
  state.speed = 0;
  state.nearTarget = null;
  state.supersonicAutopilot = false;
  btnLand.classList.add('hidden');

  if (target.id === 'station') {
    state.dockedAtStation = true;
    state.mode = 'builder';
    parkRocketOnCurrentLocation();
    updateUIForMode();
    openStationModal();
  } else {
    state.dockedAtStation = false;
    state.currentPlanet = target;
    visitedPlanets.add(target.id);
    state.mode = 'builder';
    parkRocketOnCurrentLocation();
    renderPassport();
    updateUIForMode();
    openPlanetModal(target);
  }
}

btnLand.addEventListener('click', () => {
  if (state.nearTarget) landOrDockAt(state.nearTarget);
});

// Rover Surface Mode
function enterRoverMode() {
  state.mode = 'rover';
  if (state.lens === 'solar') {
    state.lens = 'rocket';
    btnCamera.textContent = 'Lens: Rocket';
  }
  solar.systemGroup.visible = false;
  roverSurface.surfaceGroup.visible = true;
  roverSurface.setupForPlanet(state.currentPlanet);

  rocket.root.position.set(0, 1.95, 0);
  rocket.root.rotation.set(0, 0, 0);
  rocket.spinGroup.rotation.y = 0;

  scene.background = new THREE.Color(state.currentPlanet.color).multiplyScalar(0.18);
  const isEarth = state.currentPlanet.id === 'earth';
  if (isEarth) {
    roverPlanetTitle.textContent = 'Earth World & India Explorer';
    roverSamples.textContent = 'Drive roadways: India → Japan → US → Africa!';
    roverTip.textContent = 'Steer with Arrows or tap a country/state below to learn what makes each place special!';
    earthPlacesListEl.classList.remove('hidden');
    renderEarthPlacesList();
  } else {
    roverPlanetTitle.textContent = `${state.currentPlanet.name} Rover Explorer`;
    roverSamples.textContent = 'Samples Collected: 0 / 5';
    roverTip.textContent =
      'Drive around with Arrows and Space turbo! Drive back into the glowing blue ring by your rocket to dock!';
    earthPlacesListEl.classList.add('hidden');
  }
  updateUIForMode();
}

function renderEarthPlacesList() {
  earthPlacesListEl.innerHTML = '';
  EARTH_PLACES.forEach((place) => {
    const btn = document.createElement('button');
    btn.className = `earth-place-btn${roverSurface.roverState.activePlaceId === place.id ? ' active' : ''}`;
    btn.textContent = place.name;
    btn.addEventListener('click', () => {
      roverSurface.driveToPlace(place);
      roverSamples.textContent = `Driving to ${place.name}...`;
    });
    earthPlacesListEl.appendChild(btn);
  });
}

function boardRoverIntoRocket() {
  roverSurface.startBoarding();
  showBanner('Loading Land Rover into Rocket...', 900);
}

btnBoardRocket.addEventListener('click', boardRoverIntoRocket);

function finishRoverBoarding() {
  roverSurface.surfaceGroup.visible = false;
  solar.systemGroup.visible = true;
  scene.background = new THREE.Color(0x040714);
  state.mode = 'builder';
  parkRocketOnCurrentLocation();
  updateUIForMode();
  showBanner('Rover Docked! Ready to Hop Planets!', 1400);
}

function triggerSolarExplosion() {
  state.mode = 'exploded';
  state.speed = 0;
  state.supersonicAutopilot = false;
  state.blastTimer = 2.2;
  rocket.root.visible = false;
  blastGroup.position.copy(rocket.root.position);
  blastGroup.scale.setScalar(0.5);
  blastGroup.visible = true;
  showBanner('SOLAR BLAST! Too close to the Sun!', 2000);
}

// Initialize
parkRocketOnCurrentLocation();
selectMissionTarget(mars);
renderPassport();
updateUIForMode();
rocket.startAssemblyAnimation((txt) => {
  buildStepBanner.textContent = txt;
});

let lastTime = performance.now();
let passportTimer = 0;
let minimapTimer = 1; // draw on first frame, then throttle to ~20fps
let fpsAccum = 0;
let fpsFrames = 0;


function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (solar.systemGroup.visible) solar.update(dt);

  // Adaptive resolution: if sustained fps is low, step pixel ratio down
  // (min 1.0) so motion stays smooth on weaker GPUs.
  fpsAccum += dt;
  fpsFrames += 1;
  if (fpsAccum >= 2) {
    const fps = fpsFrames / fpsAccum;
    if (fps < 40 && pixelRatioCap > 1) {
      pixelRatioCap = Math.max(1, pixelRatioCap - 0.25);
      renderer.setPixelRatio(pixelRatioCap);
    }
    fpsAccum = 0;
    fpsFrames = 0;
  }

  const isSupersonic =
    state.mode === 'flight' && (keys.has('Space') || state.supersonicAutopilot);

  rocket.update(dt, {
    thrusting: state.mode === 'flight',
    boosting: isSupersonic
  });

  if (state.mode === 'exploded') {
    state.blastTimer -= dt;
    const grow = 1 + (2.2 - state.blastTimer) * 4.5;
    blastGroup.scale.setScalar(grow);
    blastSphere.material.opacity = Math.max(0, state.blastTimer / 2.2);
    if (state.blastTimer <= 0) {
      blastGroup.visible = false;
      state.mode = 'builder';
      state.currentPlanet = earth;
      parkRocketOnCurrentLocation();
      updateUIForMode();
      showBanner('Respawned Safely on Earth!', 1400);
    }
    renderer.render(scene, camera);
    return;
  }

  if (state.mode === 'builder') {
    state.builderOrbitAngle += dt * 0.35;
    setText(hudSpeed, '0');
    setText(hudHeat, 'Safe');
    hudHeat.classList.remove('heat-danger');
    setText(hudLayer, state.dockedAtStation
      ? 'Orbit Vacuum (0 kPa)'
      : state.currentPlanet?.id === 'earth'
        ? 'Atmosphere (101 kPa)'
        : `${state.currentPlanet?.name || 'Planet'} Surface`);
  } else if (state.mode === 'countdown') {
    state.countdownTimer -= dt;
    const sec = Math.ceil(state.countdownTimer);
    if (state.countdownTimer > 0.4) {
      showBanner(`LIFTOFF IN ${sec}...`, 0);
    } else {
      const originFact =
        state.currentPlanet && state.currentPlanet.launchFact
          ? state.currentPlanet.launchFact
          : isSupersonic
            ? 'SUPERSONIC LAUNCH!'
            : 'BLAST OFF!';
      showBanner(originFact, 3200);
    }
    if (state.countdownTimer <= 0) {
      state.mode = 'flight';
      state.speed = 24;
      updateUIForMode();
      if (state.currentPlanet?.id === 'earth') {
        narrate(
          'You are now climbing through Earths lower atmosphere! Air pressure is 101 kilopascals with breathable oxygen.'
        );
      }
    }
  } else if (state.mode === 'flight') {
    const vStats = rocket.getStats();
    if (state.hitCooldown > 0) state.hitCooldown -= dt;

    // Arrow key steering (manual dodge left/right/up/down)
    const turnSpeed = 2.0 * vStats.turnMult * dt;
    if (keys.has('ArrowLeft')) rocket.root.rotateZ(turnSpeed);
    if (keys.has('ArrowRight')) rocket.root.rotateZ(-turnSpeed);
    if (keys.has('ArrowUp')) rocket.root.rotateX(-turnSpeed);
    if (keys.has('ArrowDown')) rocket.root.rotateX(turnSpeed);

    // Rocket Spin (Q / E / Shift)
    if (keys.has('KeyQ')) rocket.spinGroup.rotation.y += dt * 7.5;
    if (keys.has('KeyE') || keys.has('ShiftLeft') || keys.has('ShiftRight')) {
      rocket.spinGroup.rotation.y -= dt * 7.5;
    }

    // Supersonic Boost & Automatic Obstacle Avoidance toward Mission Target!
    if (isSupersonic && state.missionTarget) {
      const desiredDir = _v1
        .copy(state.missionTarget.position)
        .sub(rocket.root.position)
        .normalize();

      // Avoid Sun hazard
      const distSun = rocket.root.position.length();
      if (distSun < 36) {
        desiredDir.addScaledVector(_v2.copy(rocket.root.position).normalize(), 2.2).normalize();
      }

      // Auto-evade asteroids & comets along the path!
      const avoidSum = _v3.set(0, 0, 0);
      const evade = (pos, r) => {
        const d = rocket.root.position.distanceTo(pos);
        if (d < r + 12 && d > 0.01) {
          avoidSum.addScaledVector(
            _v2.copy(rocket.root.position).sub(pos).normalize(),
            (r + 12 - d) * 0.35
          );
        }
      };
      for (const a of solar.asteroids) evade(a.mesh.position, a.radius + 5.5);
      for (const c of solar.comets) evade(c.group.position, c.radius + 7.0);
      if (avoidSum.lengthSq() > 0) {
        desiredDir.add(avoidSum).normalize();
      }

      _q1.setFromUnitVectors(UP, desiredDir);
      rocket.root.quaternion.slerp(_q1, Math.min(1, dt * 4.5));
    }

    const targetSpeed = isSupersonic ? 88 * vStats.boostMult : 26 * vStats.speedMult;
    state.speed = THREE.MathUtils.lerp(state.speed, targetSpeed, Math.min(1, dt * 4.5));

    const forward = _v1.copy(UP).applyQuaternion(rocket.root.quaternion);
    rocket.root.position.addScaledVector(forward, state.speed * dt);

    if (rocket.root.position.length() > 380) {
      rocket.root.position.setLength(380);
    }

    setText(hudSpeed, isSupersonic
      ? `${Math.round(state.speed)} SUPERSONIC!`
      : `${Math.round(state.speed)}`);
    setText(hudPlanet, 'Deep Space');

    // Earth Atmospheric Layer & Pressure Voice-Over Transitions
    const distFromEarth = rocket.root.position.distanceTo(earth.position) - earth.radius;
    if (distFromEarth < 5.5) {
      setText(hudLayer, 'Atmosphere (101 kPa, O₂ OK)');
      state.earthLayer = 'atmosphere';
    } else if (distFromEarth < 11.5) {
      setText(hudLayer, 'Stratosphere (4 kPa, No O₂!)');
      if (state.earthLayer !== 'stratosphere') {
        state.earthLayer = 'stratosphere';
        const msg =
          'Stratosphere! Pressure dropped to 4 kilopascals—across this layer you will not get oxygen!';
        showBanner(msg, 2600);
        narrate(msg);
      }
    } else if (distFromEarth < 18.0) {
      setText(hudLayer, 'Ionosphere (0.01 kPa)');
      if (state.earthLayer !== 'ionosphere') {
        state.earthLayer = 'ionosphere';
        const msg = 'Ionosphere! Air pressure is nearly zero—entering the edge of space!';
        showBanner(msg, 2600);
        narrate(msg);
      }
    } else {
      setText(hudLayer, 'Outer Space (0 kPa)');
      if (state.earthLayer === 'ionosphere' || state.earthLayer === 'stratosphere') {
        state.earthLayer = 'space';
        const msg = 'You crossed the Ionosphere! Welcome to Outer Space!';
        showBanner(msg, 2400);
        narrate(msg);
      }
    }

    // Solar Heat Proximity Check -> Blast near Sun!
    const distToSun = rocket.root.position.length();
    if (distToSun < 20.5) {
      triggerSolarExplosion();
      renderer.render(scene, camera);
      return;
    } else if (distToSun < 33) {
      setText(hudHeat, 'CRITICAL HOT!');
      hudHeat.classList.add('heat-danger');
      showBanner('WARNING: TOO CLOSE TO THE SUN!', 600);
    } else if (distToSun < 46) {
      setText(hudHeat, 'Warm');
      hudHeat.classList.remove('heat-danger');
    } else {
      setText(hudHeat, 'Safe');
      hudHeat.classList.remove('heat-danger');
    }

    // Manual collision check against asteroids & comets (when NOT in Supersonic Auto-Avoidance)
    if (!isSupersonic && state.hitCooldown <= 0) {
      let hitName = null;
      let hitPos = null;
      for (const a of solar.asteroids) {
        if (rocket.root.position.distanceTo(a.mesh.position) < a.radius + 1.5) {
          hitName = 'Asteroid';
          hitPos = a.mesh.position;
          break;
        }
      }
      if (!hitName) {
        for (const c of solar.comets) {
          if (rocket.root.position.distanceTo(c.group.position) < c.radius + 1.8) {
            hitName = 'Comet';
            hitPos = c.group.position;
            break;
          }
        }
      }
      if (hitName) {
        state.hitCooldown = 1.2;
        state.speed = 6;
        _v1.copy(rocket.root.position).sub(hitPos).normalize();
        rocket.root.position.addScaledVector(_v1, 4.5);
        showBanner(`${hitName} Hit! Steer Left/Right to Dodge!`, 1200);
      }
    }

    // Check proximity to Planets & Space Station
    let closest = null;
    let closestDist = Infinity;
    allTargets.forEach((t) => {
      const d = rocket.root.position.distanceTo(t.position) - t.radius;
      if (d < closestDist) {
        closestDist = d;
        closest = t;
      }
    });

    if (closest) {
      if (closestDist < 10) {
        state.nearTarget = closest;
        // Auto-land cleanly if Supersonic Autopilot reaches the chosen mission planet!
        if (state.supersonicAutopilot && state.missionTarget && closest.id === state.missionTarget.id) {
          landOrDockAt(closest);
          renderer.render(scene, camera);
          return;
        }
        btnLand.textContent =
          closest.id === 'station'
            ? 'Dock at Space Station (L / Enter)'
            : `Land on ${closest.name} (L / Enter)`;
        btnLand.classList.remove('hidden');
      } else {
        state.nearTarget = null;
        btnLand.classList.add('hidden');
      }
    }

    passportTimer += dt;
    if (passportTimer > 0.25) {
      passportTimer = 0;
      renderPassport();
    }
  } else if (state.mode === 'rover') {
    roverSurface.update(
      dt,
      keys,
      (got, total) => {
        roverSamples.textContent = `Samples Collected: ${got} / ${total}`;
        const factList = state.currentPlanet.discoveries || [];
        const fact = factList[got - 1];
        if (fact) {
          roverTip.textContent = `Discovery ${got}/${total}: ${fact}`;
          showBanner(fact, 3200);
          narrate(fact);
        } else if (got === total) {
          showBanner('All Samples Collected! Drive to your Rocket!', 2000);
        }
      },
      finishRoverBoarding,
      (place) => {
        roverSamples.textContent = `${place.name} (${place.region})`;
        const statesStr = place.states ? ` States/Highlights: ${place.states.join(', ')}.` : '';
        roverTip.textContent = `${place.specialty}${statesStr}`;
        showBanner(`${place.name}: ${place.specialty}`, 3600);
        narrate(place.voice);
        renderEarthPlacesList();
      }
    );

    setText(hudSpeed, `${Math.round(Math.abs(roverSurface.roverState.speed))}`);
    setText(hudPlanet, `${state.currentPlanet.name} Surface`);
    setText(hudHeat, 'Safe');
    hudHeat.classList.remove('heat-danger');

    if (roverSurface.isNearRocket() && roverSurface.roverState.collected > 0 && !roverSurface.roverState.boarding) {
      btnBoardRocket.textContent = 'Dock Rover Now! (Press B)';
    } else {
      btnBoardRocket.textContent = 'Bring Rover Into Rocket (B)';
    }
  }

  rocketBeacon.position.copy(rocket.root.position);
  rocketBeacon.scale.setScalar(1 + Math.sin(now * 0.008) * 0.25);

  updateCamera(dt);
  minimapTimer += dt;
  if (minimapTimer >= 0.05) {
    minimapTimer = 0;
    drawMinimap();
  }
  renderer.render(scene, camera);
}

function drawMinimap() {
  const w = minimapCanvas.width;
  const h = minimapCanvas.height;
  const cx = w / 2;
  const cy = h / 2;
  minimapCtx.clearRect(0, 0, w, h);

  if (state.mode === 'rover') {
    if (roverSurface.roverState.isEarth) {
      minimapTitle.textContent = 'EARTH WORLD MAP';
      const scale = 1.1;

      // Ocean background inside minimap
      minimapCtx.fillStyle = '#0369a1';
      minimapCtx.beginPath();
      minimapCtx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      minimapCtx.fill();

      // Roadways linking countries & states
      minimapCtx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
      minimapCtx.lineWidth = 1.4;
      EARTH_ROADS.forEach(([aId, bId]) => {
        const a = EARTH_PLACE_BY_ID.get(aId);
        const b = EARTH_PLACE_BY_ID.get(bId);
        if (!a || !b) return;
        minimapCtx.beginPath();
        minimapCtx.moveTo(cx + a.x * scale, cy + a.z * scale);
        minimapCtx.lineTo(cx + b.x * scale, cy + b.z * scale);
        minimapCtx.stroke();
      });

      // Country & State nodes
      EARTH_PLACES.forEach((p) => {
        const px = cx + p.x * scale;
        const pz = cy + p.z * scale;
        minimapCtx.fillStyle = p.color;
        minimapCtx.beginPath();
        minimapCtx.arc(px, pz, roverSurface.roverState.activePlaceId === p.id ? 5.5 : 3.5, 0, Math.PI * 2);
        minimapCtx.fill();
      });

      // Rover car heading arrow
      const rx = cx + roverSurface.roverState.x * scale;
      const rz = cy + roverSurface.roverState.z * scale;
      minimapCtx.save();
      minimapCtx.translate(rx, rz);
      minimapCtx.rotate(-roverSurface.roverState.heading + Math.PI);
      minimapCtx.fillStyle = '#ffffff';
      minimapCtx.beginPath();
      minimapCtx.moveTo(0, -6);
      minimapCtx.lineTo(4.5, 5);
      minimapCtx.lineTo(-4.5, 5);
      minimapCtx.closePath();
      minimapCtx.fill();
      minimapCtx.restore();
      return;
    }

    minimapTitle.textContent = `${state.currentPlanet.name.toUpperCase()} RADAR`;
    const scale = 0.95;

    // Boundary ring
    minimapCtx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
    minimapCtx.lineWidth = 1;
    minimapCtx.beginPath();
    minimapCtx.arc(cx, cy, 82 * scale, 0, Math.PI * 2);
    minimapCtx.stroke();

    // Parked Rocket at center
    minimapCtx.fillStyle = '#38bdf8';
    minimapCtx.beginPath();
    minimapCtx.arc(cx, cy, 5, 0, Math.PI * 2);
    minimapCtx.fill();

    // Science crystals
    roverSurface.crystals.forEach((c) => {
      if (!c.collected) {
        const px = cx + c.mesh.position.x * scale;
        const pz = cy + c.mesh.position.z * scale;
        minimapCtx.fillStyle = '#22d3ee';
        minimapCtx.fillRect(px - 2.5, pz - 2.5, 5, 5);
      }
    });

    // Rover arrow
    const rx = cx + roverSurface.roverState.x * scale;
    const rz = cy + roverSurface.roverState.z * scale;
    minimapCtx.save();
    minimapCtx.translate(rx, rz);
    minimapCtx.rotate(-roverSurface.roverState.heading + Math.PI);
    minimapCtx.fillStyle = '#facc15';
    minimapCtx.beginPath();
    minimapCtx.moveTo(0, -6);
    minimapCtx.lineTo(4.5, 5);
    minimapCtx.lineTo(-4.5, 5);
    minimapCtx.closePath();
    minimapCtx.fill();
    minimapCtx.restore();
    return;
  }

  minimapTitle.textContent = 'SOLAR SYSTEM MAP';
  const maxWorldR = 320;
  const mapR = w * 0.45;
  const toMap = (x, z) => ({
    mx: cx + (x / maxWorldR) * mapR,
    my: cy + (z / maxWorldR) * mapR
  });

  // Sun danger zone & Sun core
  minimapCtx.strokeStyle = 'rgba(239, 68, 68, 0.45)';
  minimapCtx.lineWidth = 1;
  minimapCtx.beginPath();
  minimapCtx.arc(cx, cy, (22 / maxWorldR) * mapR, 0, Math.PI * 2);
  minimapCtx.stroke();

  minimapCtx.fillStyle = '#fde047';
  minimapCtx.beginPath();
  minimapCtx.arc(cx, cy, 5, 0, Math.PI * 2);
  minimapCtx.fill();

  // Planet orbits & planets
  solar.planets.forEach((p) => {
    if (p.id !== 'moon') {
      minimapCtx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      minimapCtx.lineWidth = 1;
      minimapCtx.beginPath();
      minimapCtx.arc(cx, cy, (p.orbitRadius / maxWorldR) * mapR, 0, Math.PI * 2);
      minimapCtx.stroke();
    }
    const { mx, my } = toMap(p.position.x, p.position.z);
    minimapCtx.fillStyle = p.color;
    minimapCtx.beginPath();
    minimapCtx.arc(mx, my, Math.max(2.3, p.radius * 0.42), 0, Math.PI * 2);
    minimapCtx.fill();

    // Pulsing mission target ring
    if (state.missionTarget && state.missionTarget.id === p.id) {
      minimapCtx.strokeStyle = '#ffca3a';
      minimapCtx.lineWidth = 1.6;
      minimapCtx.beginPath();
      minimapCtx.arc(mx, my, 6.5, 0, Math.PI * 2);
      minimapCtx.stroke();
    }
  });

  // Space Station square
  const st = toMap(solar.spaceStation.position.x, solar.spaceStation.position.z);
  minimapCtx.fillStyle = '#38bdf8';
  minimapCtx.fillRect(st.mx - 3, st.my - 3, 6, 6);

  // Asteroid Belt & Asteroids (gray dots)
  minimapCtx.fillStyle = 'rgba(168, 162, 158, 0.72)';
  solar.asteroids.forEach((a) => {
    const { mx, my } = toMap(a.mesh.position.x, a.mesh.position.z);
    minimapCtx.fillRect(mx - 1, my - 1, 2, 2);
  });

  // Comets (cyan glowing blips)
  minimapCtx.fillStyle = '#67e8f9';
  solar.comets.forEach((c) => {
    const { mx, my } = toMap(c.group.position.x, c.group.position.z);
    minimapCtx.beginPath();
    minimapCtx.arc(mx, my, 2.2, 0, Math.PI * 2);
    minimapCtx.fill();
  });

  // Rocket position & live heading vector!
  const rp = toMap(rocket.root.position.x, rocket.root.position.z);
  const fwd = _v1.copy(UP).applyQuaternion(rocket.root.quaternion);
  const headingAngle = Math.atan2(fwd.x, -fwd.z);

  // Dashed trajectory ray showing where you're heading
  minimapCtx.strokeStyle = 'rgba(255, 89, 94, 0.65)';
  minimapCtx.lineWidth = 1.2;
  minimapCtx.setLineDash([3, 3]);
  minimapCtx.beginPath();
  minimapCtx.moveTo(rp.mx, rp.my);
  minimapCtx.lineTo(rp.mx + Math.sin(headingAngle) * 26, rp.my - Math.cos(headingAngle) * 26);
  minimapCtx.stroke();
  minimapCtx.setLineDash([]);

  minimapCtx.save();
  minimapCtx.translate(rp.mx, rp.my);
  minimapCtx.rotate(headingAngle);
  minimapCtx.fillStyle = '#ff595e';
  minimapCtx.strokeStyle = '#ffffff';
  minimapCtx.lineWidth = 1;
  minimapCtx.beginPath();
  minimapCtx.moveTo(0, -6.5);
  minimapCtx.lineTo(4.5, 5);
  minimapCtx.lineTo(-4.5, 5);
  minimapCtx.closePath();
  minimapCtx.fill();
  minimapCtx.stroke();
  minimapCtx.restore();
}

function updateCamera(dt) {
  if (state.lens === 'solar' && state.mode !== 'rover') {
    const targetPos = _v1.set(0, 320, 270);
    camera.up.set(0, 1, 0);
    camera.position.lerp(targetPos, Math.min(1, dt * 4));
    camera.lookAt(0, 0, 0);
    return;
  }

  if (state.mode === 'rover') {
    const r = roverSurface.rover;
    camera.up.set(0, 1, 0);
    if (state.lens === 'captain') {
      const driverEye = _v1.set(0, 1.85, 0.3).applyEuler(r.rotation).add(r.position);
      const lookTarget = _v2.set(0, 1.6, 12).applyEuler(r.rotation).add(r.position);
      camera.position.lerp(driverEye, Math.min(1, dt * 10));
      camera.lookAt(lookTarget);
    } else {
      const chaseOffset = _v1.set(0, 4.8, -8.5).applyEuler(r.rotation).add(r.position);
      camera.position.lerp(chaseOffset, Math.min(1, dt * 6));
      camera.lookAt(r.position.x, r.position.y + 1.2, r.position.z);
    }
    return;
  }

  if (state.mode === 'builder' || state.mode === 'countdown') {
    const rPos = rocket.root.position;
    camera.up.set(0, 1, 0);
    if (state.lens === 'captain') {
      const eye = _v1.set(0, 2.5, 0.4).add(rPos);
      camera.position.copy(eye);
      camera.lookAt(rPos.x, rPos.y + 18, rPos.z - 25);
    } else {
      const radius = 8.5;
      const desired = _v1.set(
        rPos.x + Math.sin(state.builderOrbitAngle) * radius,
        rPos.y + 2.4,
        rPos.z + Math.cos(state.builderOrbitAngle) * radius
      );
      camera.position.lerp(desired, Math.min(1, dt * 5));
      camera.lookAt(rPos.x, rPos.y + 0.7, rPos.z);
    }
    return;
  }

  // Flight Mode Cameras
  if (state.lens === 'captain') {
    const worldEye = _v1;
    rocket.cockpitAnchor.getWorldPosition(worldEye);
    const forward = _v2.copy(UP).applyQuaternion(rocket.root.quaternion);
    camera.position.copy(worldEye);
    camera.up.copy(_v3.set(0, 0, -1).applyQuaternion(rocket.root.quaternion));
    camera.lookAt(_v3.copy(worldEye).addScaledVector(forward, 40));
  } else {
    // Rocket 3rd-person chase cam: cleanly behind the tail & slightly above world-Y
    const forward = _v1.copy(UP).applyQuaternion(rocket.root.quaternion);
    const desiredPos = _v2
      .copy(rocket.root.position)
      .addScaledVector(forward, -10.5);
    desiredPos.y += 4.2;
    camera.up.set(0, 1, 0);
    camera.position.lerp(desiredPos, Math.min(1, dt * 7));
    camera.lookAt(_v3.copy(rocket.root.position).addScaledVector(forward, 8));
  }
}

requestAnimationFrame(animate);
