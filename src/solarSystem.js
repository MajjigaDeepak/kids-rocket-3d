import * as THREE from 'three';

export const PLANET_DATA = [
  {
    id: 'mercury',
    name: 'Mercury',
    color: '#9ca3af',
    radius: 2.2,
    orbitRadius: 38,
    angle: 0.7,
    realSunKm: 57900000,
    tagline: 'The speedy cratered planet closest to the Sun!',
    dayLength: '59 Earth days',
    moons: '0 moons',
    temp: '430°C / -180°C',
    unique:
      'Mercury zips around the Sun faster than any other planet — one whole year there takes just 88 Earth days! Because it has almost no air, its sunny side is scorching hot while its night side is freezing cold.',
    atmosphere: 'Near-vacuum (no breathable oxygen, trace sodium & helium)',
    landingVoice:
      'Landing on Mercury! There is almost no atmosphere or air pressure here, so keep your spacesuit sealed!',
    discoveries: [
      'Mercury orbits the Sun at 47 km per second — the fastest planet!',
      'Caloris Basin is a giant crater 1,550 km wide from an ancient asteroid impact.',
      'Mercury has a huge iron core that makes up 85% of its radius!',
      'Even near the Sun, deep polar craters hide frozen water ice in permanent shadow.',
      'Gravity on Mercury is only 38% of Earth — a 30 kg kid would feel like 11 kg!'
    ],
    quiz: {
      q: 'How long is one year on Mercury?',
      options: ['88 Earth days', '365 Earth days', '1,000 Earth days'],
      answer: 0
    }
  },
  {
    id: 'venus',
    name: 'Venus',
    color: '#fbbf24',
    radius: 3.1,
    orbitRadius: 60,
    angle: 2.2,
    realSunKm: 108200000,
    tagline: 'The brightest, hottest planet wrapped in thick golden clouds!',
    dayLength: '243 Earth days',
    moons: '0 moons',
    temp: '465°C',
    unique:
      'Venus spins backwards compared to almost every other planet, so the Sun rises in the west and sets in the east! Its thick blanket of clouds traps heat, making Venus even hotter than Mercury.',
    atmosphere: '96.5% Carbon Dioxide + Sulfuric Acid clouds (90x Earth pressure!)',
    landingVoice:
      'Warning on Venus! The air is 96 percent carbon dioxide with dangerous sulfuric acid clouds and crushing pressure!',
    discoveries: [
      'A single day on Venus (243 Earth days) is actually longer than its year (225 Earth days)!',
      'Venus has more volcanoes than any other planet — over 1,600 major volcanoes.',
      'Its thick carbon-dioxide air crushes with 90x Earth’s air pressure, like deep under the ocean.',
      'Venus shines brighter than any star in our night sky right after sunset.',
      'Yellowish clouds on Venus are made of sulfuric acid droplets high in the sky.'
    ],
    quiz: {
      q: 'Which direction does the Sun rise on Venus?',
      options: ['In the East like Earth', 'In the West (backwards!)', 'It never rises'],
      answer: 1
    }
  },
  {
    id: 'earth',
    name: 'Earth',
    color: '#38bdf8',
    radius: 3.6,
    orbitRadius: 86,
    angle: 0.0,
    realSunKm: 149600000,
    tagline: 'Our blue ocean home — the starting launchpad of your adventure!',
    dayLength: '24 hours',
    moons: '1 moon',
    temp: '15°C average',
    unique:
      'Earth is the only known planet in the universe with liquid oceans on the surface, breathable oxygen air, and living plants, animals, and kids building rockets!',
    atmosphere: '78% Nitrogen, 21% Oxygen (101 kPa — safe to breathe!)',
    landingVoice:
      'Welcome back to Earth! Air pressure is 101 kilopascals with 21 percent breathable oxygen.',
    launchFact:
      'Liftoff Science: To escape Earth’s gravity, real rockets must reach 11.2 km/s (40,320 km/h) — that’s 33 times the speed of sound!',
    discoveries: [
      '71% of Earth’s surface is covered in liquid water oceans!',
      'Earth’s magnetic field acts like an invisible shield protecting us from solar radiation.',
      'The atmosphere is 78% nitrogen and 21% oxygen — just right for breathing.',
      'Earth spins at 1,670 km/h at the equator while orbiting the Sun at 107,000 km/h!',
      'Space begins at the Kármán Line, just 100 km straight up above Earth.'
    ],
    quiz: {
      q: 'How fast must a rocket go to escape Earth’s gravity?',
      options: ['100 km/h', '40,320 km/h (11.2 km/s)', '500 km/h'],
      answer: 1
    }
  },
  {
    id: 'moon',
    name: 'The Moon',
    color: '#cbd5e1',
    radius: 1.4,
    orbitRadius: 94,
    angle: 0.14,
    realSunKm: 149984400,
    tagline: 'Earth’s rocky neighbor and the first world astronauts walked on!',
    dayLength: '27.3 Earth days',
    moons: 'Orbits Earth',
    temp: '120°C / -130°C',
    unique:
      'The Moon has footprints from Apollo astronauts that will stay there for millions of years because there is no wind or rain to wash them away! Gravity is 6 times weaker, so you can jump super high!',
    atmosphere: 'No air / vacuum (0 kPa pressure, zero oxygen)',
    landingVoice:
      'Landing on the Moon! There is zero air pressure and no oxygen here—astronauts need spacesuits to breathe.',
    discoveries: [
      'Apollo 11 astronauts Neil Armstrong & Buzz Aldrin landed on the Moon in 1969.',
      'The dark patches on the Moon are ancient cooled lava plains called "maria" (seas).',
      'Because the Moon’s gravity is 1/6th of Earth’s, a 1-meter jump on Earth becomes 6 meters there!',
      'The Moon is slowly drifting away from Earth by about 3.8 centimeters every year.',
      'The Moon’s gravity pulls on Earth’s oceans to create daily high and low tides!'
    ],
    quiz: {
      q: 'Why do astronaut footprints stay on the Moon for millions of years?',
      options: ['The Moon is sticky', 'There is no wind or rain', 'They used glue boots'],
      answer: 1
    }
  },
  {
    id: 'mars',
    name: 'Mars',
    color: '#ef4444',
    radius: 2.9,
    orbitRadius: 120,
    angle: 0.55,
    realSunKm: 227900000,
    tagline: 'The rusty Red Planet with giant volcanoes and robotic rovers!',
    dayLength: '24.6 hours',
    moons: '2 tiny moons',
    temp: '-63°C',
    unique:
      'Mars gets its bright red color from rusty iron dust covering the ground. It is home to Olympus Mons, the tallest volcano in the entire solar system — three times taller than Mount Everest!',
    atmosphere: '95% Carbon Dioxide, 2.6% Nitrogen (<1% Earth pressure — unbreathable!)',
    landingVoice:
      'Landing on Mars! Warning: the air is 95 percent carbon dioxide with dangerous unbreathable gases and almost no oxygen!',
    discoveries: [
      'Olympus Mons on Mars stands 22 km tall — three times taller than Mount Everest!',
      'Valles Marineris is a canyon system 4,000 km long — wide enough to stretch across the USA!',
      'NASA rovers Curiosity and Perseverance drive across Mars searching for ancient water.',
      'Mars has two small potato-shaped moons named Phobos and Deimos.',
      'Sunsets on Mars actually glow cool blue because fine red dust scatters red light!'
    ],
    quiz: {
      q: 'What gives Mars its famous bright red color?',
      options: ['Red ocean water', 'Rusty iron dust on the ground', 'Hot glowing lava'],
      answer: 1
    }
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    color: '#f97316',
    radius: 7.4,
    orbitRadius: 170,
    angle: 3.7,
    realSunKm: 778500000,
    tagline: 'The giant king of the planets with swirling storm stripes!',
    dayLength: '10 hours',
    moons: '95 moons',
    temp: '-110°C',
    unique:
      'Jupiter is so huge that over 1,300 Earths could fit inside it! Its famous Great Red Spot is a giant hurricane storm that has been spinning for hundreds of years.',
    atmosphere: '90% Hydrogen, 10% Helium + ammonia storm clouds',
    landingVoice:
      'Approaching Jupiter! Its giant atmosphere is swirling hydrogen and helium gases with powerful lightning storms!',
    discoveries: [
      'Jupiter has the shortest day of all planets — it spins all the way around in under 10 hours!',
      'Jupiter’s moon Europa hides a giant salty liquid ocean underneath an icy crust.',
      'The Great Red Spot storm is wider than the entire planet Earth!',
      'Jupiter is made mostly of hydrogen and helium gas with no solid ground to stand on.',
      'Io, one of Jupiter’s moons, is the most volcanically active world in the solar system.'
    ],
    quiz: {
      q: 'What is Jupiter’s famous Great Red Spot?',
      options: ['A giant volcano', 'A huge hurricane storm wider than Earth', 'A red desert'],
      answer: 1
    }
  },
  {
    id: 'saturn',
    name: 'Saturn',
    color: '#fde047',
    radius: 6.2,
    orbitRadius: 215,
    angle: 5.2,
    hasRings: true,
    realSunKm: 1434000000,
    tagline: 'The jewel of space wearing dazzling icy rings!',
    dayLength: '10.7 hours',
    moons: '146 moons',
    temp: '-140°C',
    unique:
      'Saturn is famous for its wide, sparkling rings made of billions of pieces of ice and rock. Even though Saturn is gigantic, it is so light and fluffy that it would float if you had a bathtub big enough!',
    atmosphere: '96% Hydrogen, 3% Helium + icy rings',
    landingVoice:
      'Arriving at Saturn! Watch out for supersonic winds and swirling hydrogen and helium gases beneath those icy rings!',
    discoveries: [
      'Saturn’s rings stretch 282,000 km wide, yet in some places they are only 10 meters thick!',
      'Saturn’s moon Titan has thick orange skies and lakes made of liquid methane!',
      'At Saturn’s north pole, clouds form a giant spinning 6-sided hexagon storm!',
      'Saturn’s icy moon Enceladus shoots giant geysers of water ice out into space.',
      'Saturn is less dense than water — the only planet in our solar system that could float!'
    ],
    quiz: {
      q: 'What are Saturn’s sparkling rings mostly made of?',
      options: ['Solid gold', 'Billions of chunks of ice and rock', 'Clouds of smoke'],
      answer: 1
    }
  },
  {
    id: 'uranus',
    name: 'Uranus',
    color: '#22d3ee',
    radius: 4.6,
    orbitRadius: 256,
    angle: 2.85,
    tiltedRing: true,
    realSunKm: 2871000000,
    tagline: 'The icy cyan giant that rolls on its side!',
    dayLength: '17 hours',
    moons: '28 moons',
    temp: '-195°C',
    unique:
      'Unlike other planets that spin upright like tops, Uranus is tipped completely onto its side, so it rolls around the Sun like a giant icy bowling ball!',
    atmosphere: 'Hydrogen, Helium & freezing Methane gas (gives it cyan glow)',
    landingVoice:
      'Arriving at Uranus! Its freezing atmosphere contains hydrogen, helium, and methane gas with temperatures near minus 200 degrees!',
    discoveries: [
      'Uranus is tilted 98 degrees on its side — each pole gets 42 years of sunlight then 42 years of dark!',
      'Methane gas in Uranus’s upper clouds absorbs red sunlight and reflects icy cyan-blue!',
      'Uranus has 13 faint vertical rings spinning around its waist.',
      'It is the coldest planet in our solar system, dipping down to -224°C!',
      'All of Uranus’s moons are named after characters from Shakespeare and Alexander Pope.'
    ],
    quiz: {
      q: 'How is Uranus tilted compared to the other planets?',
      options: ['Completely upright', 'Tipped 98° on its side like a rolling ball', 'Upside down'],
      answer: 1
    }
  },
  {
    id: 'neptune',
    name: 'Neptune',
    color: '#3b82f6',
    radius: 4.5,
    orbitRadius: 298,
    angle: 4.45,
    realSunKm: 4495000000,
    tagline: 'The deep blue windy world at the edge of the solar system!',
    dayLength: '16 hours',
    moons: '16 moons',
    temp: '-200°C',
    unique:
      'Neptune has the fastest, wildest winds in the entire solar system — blowing faster than the speed of sound! Methane gas in its clouds gives Neptune its deep sapphire-blue glow.',
    atmosphere: 'Hydrogen, Helium & Methane gas with supersonic 2,100 km/h winds',
    landingVoice:
      'Arriving at Neptune! Dangerous supersonic winds and freezing methane gases swirl across this deep blue ice giant!',
    discoveries: [
      'Winds on Neptune whip up to 2,100 km/h — the fastest planetary winds known!',
      'One year on Neptune lasts 165 Earth years — it has only completed 1 orbit since discovery in 1846!',
      'Neptune’s biggest moon, Triton, orbits backwards and shoots nitrogen ice geysers!',
      'Neptune was the first planet discovered using math predictions before anyone saw it in a telescope.',
      'Sunlight at Neptune is 900 times dimmer than sunlight on Earth.'
    ],
    quiz: {
      q: 'How long does it take Neptune to orbit the Sun once?',
      options: ['1 Earth year', '165 Earth years', '10 Earth years'],
      answer: 1
    }
  }
];

/** Computes realistic average distance (km) and regular rocket travel time (~40,000 km/h). */
export function computeMissionMetrics(fromPlanet, toPlanet) {
  let km;
  if (
    (fromPlanet.id === 'earth' && toPlanet.id === 'moon') ||
    (fromPlanet.id === 'moon' && toPlanet.id === 'earth')
  ) {
    km = 384400;
  } else {
    km = Math.abs(toPlanet.realSunKm - fromPlanet.realSunKm);
    if (km < 384400) km = 384400;
  }

  // Real-world rocket cruise ~40,000 km/h (with curved transfer factor ~1.35 for interplanetary)
  const transferKm = km > 1000000 ? Math.round(km * 1.45) : km;
  const hours = transferKm / 40000;
  let regularTime;
  if (hours < 48) {
    regularTime = `${Math.round(hours)} hours`;
  } else if (hours < 24 * 365) {
    regularTime = `${Math.round(hours / 24)} days`;
  } else {
    regularTime = `${(hours / (24 * 365)).toFixed(1)} years`;
  }

  return {
    km: transferKm,
    kmFormatted: `${transferKm.toLocaleString()} km`,
    regularTime
  };
}

function makeProceduralPlanetTexture(id) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  if (id === 'sun') {
    const g = ctx.createLinearGradient(0, 0, 512, 256);
    g.addColorStop(0, '#f97316');
    g.addColorStop(0.5, '#facc15');
    g.addColorStop(1, '#ea580c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 240; i++) {
      ctx.fillStyle = i % 3 === 0 ? 'rgba(254, 240, 138, 0.45)' : 'rgba(194, 65, 12, 0.35)';
      ctx.beginPath();
      ctx.arc(Math.random() * 512, Math.random() * 256, 4 + Math.random() * 14, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (id === 'earth') {
    // Realistic Earth globe look
    ctx.fillStyle = '#0369a1';
    ctx.fillRect(0, 0, 512, 256);
    const continents = [
      [110, 90, 55, 36],
      [145, 155, 38, 48],
      [255, 76, 68, 38],
      [262, 135, 44, 52],
      [355, 86, 82, 46],
      [410, 175, 42, 28]
    ];
    continents.forEach(([x, y, rx, ry]) => {
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#a16207';
      ctx.beginPath();
      ctx.ellipse(x + 8, y + 4, rx * 0.45, ry * 0.35, 0.2, 0, Math.PI * 2);
      ctx.fill();
    });
    // Polar ice caps & cloud swirls
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 18);
    ctx.fillRect(0, 238, 512, 18);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 26; i++) {
      ctx.beginPath();
      ctx.ellipse(Math.random() * 512, 30 + Math.random() * 196, 18 + Math.random() * 34, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (id === 'mars') {
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(239, 68, 68, 0.45)' : 'rgba(127, 29, 29, 0.5)';
      ctx.beginPath();
      ctx.arc(Math.random() * 512, 24 + Math.random() * 208, 6 + Math.random() * 22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 14);
    ctx.fillRect(0, 242, 512, 14);
  } else if (id === 'jupiter') {
    const bands = ['#d97706', '#fef3c7', '#b45309', '#fed7aa', '#92400e', '#fde68a', '#c2410c'];
    const bh = 256 / bands.length;
    bands.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, i * bh, 512, bh + 1);
    });
    // Great Red Spot
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.ellipse(310, 152, 34, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'saturn') {
    const bands = ['#eab308', '#fef08a', '#ca8a04', '#fef9c3', '#d97706', '#fde047'];
    const bh = 256 / bands.length;
    bands.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, i * bh, 512, bh + 1);
    });
  } else if (id === 'venus') {
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
      ctx.fillRect(0, Math.random() * 256, 512, 6 + Math.random() * 14);
    }
  } else if (id === 'uranus' || id === 'neptune') {
    ctx.fillStyle = id === 'uranus' ? '#06b6d4' : '#1d4ed8';
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = id === 'uranus' ? 'rgba(165, 243, 252, 0.25)' : 'rgba(96, 165, 250, 0.28)';
      ctx.fillRect(0, Math.random() * 256, 512, 4 + Math.random() * 10);
    }
  } else {
    // Mercury / Moon cratered texture
    ctx.fillStyle = id === 'moon' ? '#94a3b8' : '#78716c';
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 110; i++) {
      const cx = Math.random() * 512;
      const cy = Math.random() * 256;
      const r = 3 + Math.random() * 14;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.35)';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(241, 245, 249, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createPlanetLabel(text, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(24, 18, 464, 92, 44);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 46px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 65);

  const tex = new THREE.CanvasTexture(canvas);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(13, 3.25, 1);
  return sprite;
}

export function createSolarSystem(scene) {
  const systemGroup = new THREE.Group();
  scene.add(systemGroup);

  // Multi-colored vibrant starfield + nebula dust
  const starGeo = new THREE.BufferGeometry();
  const starCount = 2800;
  const starPos = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const palette = [
    new THREE.Color(0xf8fafc),
    new THREE.Color(0x93c5fd),
    new THREE.Color(0xfde68a),
    new THREE.Color(0xc4b5fd),
    new THREE.Color(0x67e8f9)
  ];
  for (let i = 0; i < starCount; i++) {
    const r = 460 + Math.random() * 640;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const col = palette[i % palette.length];
    starColors[i * 3] = col.r;
    starColors[i * 3 + 1] = col.g;
    starColors[i * 3 + 2] = col.b;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  systemGroup.add(
    new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ size: 2.0, vertexColors: true, sizeAttenuation: true })
    )
  );

  // Subtle cosmic nebula glow clouds in deep space
  const nebulaColors = [0x3b82f6, 0x8b5cf6, 0x06b6d4, 0xec4899];
  nebulaColors.forEach((hex, idx) => {
    const a = (idx / nebulaColors.length) * Math.PI * 2 + 0.5;
    const neb = new THREE.Mesh(
      new THREE.SphereGeometry(95, 12, 8),
      new THREE.MeshBasicMaterial({
        color: hex,
        transparent: true,
        opacity: 0.045,
        depthWrite: false,
        side: THREE.BackSide
      })
    );
    neb.position.set(Math.cos(a) * 380, (idx % 2 === 0 ? 1 : -1) * 70, Math.sin(a) * 380);
    systemGroup.add(neb);
  });

  // Realistic Textured Sun + Solar Corona + Heat Hazard Boundary
  const sunTex = makeProceduralPlanetTexture('sun');
  const sunMesh = new THREE.Mesh(
    new THREE.SphereGeometry(14, 28, 20),
    new THREE.MeshBasicMaterial({ map: sunTex })
  );
  const sunHalo = new THREE.Mesh(
    new THREE.SphereGeometry(18.5, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.25, depthWrite: false })
  );
  const sunDangerRing = new THREE.Mesh(
    new THREE.RingGeometry(21.5, 22.2, 64),
    new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
  );
  sunDangerRing.rotation.x = Math.PI / 2;
  const sunLabel = createPlanetLabel('SUN (DANGER HOT!)', '#ef4444');
  sunLabel.position.set(0, 22, 0);
  systemGroup.add(sunMesh, sunHalo, sunDangerRing, sunLabel);

  const sunLight = new THREE.PointLight(0xfffbeb, 3.0, 950, 0.3);
  sunLight.position.set(0, 0, 0);
  systemGroup.add(sunLight);

  // Build Planets + Realistic Textures
  const planets = PLANET_DATA.map((data) => {
    const px = Math.cos(data.angle) * data.orbitRadius;
    const pz = Math.sin(data.angle) * data.orbitRadius;

    if (data.id !== 'moon') {
      const orbitPts = [];
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        orbitPts.push(new THREE.Vector3(Math.cos(a) * data.orbitRadius, 0, Math.sin(a) * data.orbitRadius));
      }
      const orbitLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(orbitPts),
        new THREE.LineBasicMaterial({ color: data.color, transparent: true, opacity: 0.28 })
      );
      systemGroup.add(orbitLine);
    }

    const group = new THREE.Group();
    group.position.set(px, 0, pz);

    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(data.radius, 28, 20),
      new THREE.MeshStandardMaterial({
        map: makeProceduralPlanetTexture(data.id),
        roughness: 0.65,
        metalness: 0.08
      })
    );
    group.add(mesh);

    // Atmospheric rim glow for planets
    if (data.id !== 'mercury' && data.id !== 'moon') {
      const atmo = new THREE.Mesh(
        new THREE.SphereGeometry(data.radius * 1.07, 20, 14),
        new THREE.MeshBasicMaterial({
          color: data.color,
          transparent: true,
          opacity: 0.16,
          depthWrite: false,
          side: THREE.BackSide
        })
      );
      group.add(atmo);
    }

    // Launchpad gantry tower on padGroup added later; Earth gets extra cloud layer
    if (data.id === 'earth') {
      const cloudCanvas = document.createElement('canvas');
      cloudCanvas.width = 256;
      cloudCanvas.height = 128;
      const cctx = cloudCanvas.getContext('2d');
      cctx.fillStyle = 'rgba(255,255,255,0)';
      cctx.fillRect(0, 0, 256, 128);
      cctx.fillStyle = 'rgba(255,255,255,0.45)';
      for (let i = 0; i < 36; i++) {
        cctx.beginPath();
        cctx.ellipse(
          Math.random() * 256,
          16 + Math.random() * 96,
          10 + Math.random() * 24,
          4 + Math.random() * 5,
          0,
          0,
          Math.PI * 2
        );
        cctx.fill();
      }
      const clouds = new THREE.Mesh(
        new THREE.SphereGeometry(data.radius * 1.025, 20, 14),
        new THREE.MeshStandardMaterial({
          map: new THREE.CanvasTexture(cloudCanvas),
          transparent: true,
          opacity: 0.7
        })
      );
      group.add(clouds);

      // 3 Visual Earth Environment Layers: Atmosphere, Stratosphere, Ionosphere
      const earthLayers = [
        { scale: 1.55, color: 0x38bdf8, opacity: 0.14 }, // Troposphere / Atmosphere
        { scale: 2.35, color: 0x6366f1, opacity: 0.10 }, // Stratosphere
        { scale: 3.35, color: 0xa855f7, opacity: 0.08 }  // Ionosphere
      ];
      earthLayers.forEach((layer) => {
        const shell = new THREE.Mesh(
          new THREE.SphereGeometry(data.radius * layer.scale, 20, 14),
          new THREE.MeshBasicMaterial({
            color: layer.color,
            transparent: true,
            opacity: layer.opacity,
            depthWrite: false,
            side: THREE.BackSide
          })
        );
        group.add(shell);
      });
    }

    if (data.hasRings) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(data.radius * 1.35, data.radius * 2.25, 48),
        new THREE.MeshBasicMaterial({
          color: 0xfef08a,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.75
        })
      );
      ring.rotation.x = Math.PI / 2.3;
      group.add(ring);
    }

    if (data.tiltedRing) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(data.radius * 1.3, data.radius * 1.65, 36),
        new THREE.MeshBasicMaterial({
          color: 0xa5f3fc,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.6
        })
      );
      ring.rotation.y = Math.PI / 4;
      group.add(ring);
    }

    const label = createPlanetLabel(data.name, data.color);
    label.position.set(0, data.radius + 4.2, 0);
    group.add(label);

    systemGroup.add(group);

    return {
      ...data,
      group,
      mesh,
      label,
      position: group.position
    };
  });

  // Realistic Asteroids (Asteroid belt + scattered obstacles along space lanes)
  const asteroids = [];
  const asteroidMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.92, metalness: 0.1 });
  const asteroidGeo = new THREE.DodecahedronGeometry(1, 0); // shared, scaled per rock
  for (let i = 0; i < 95; i++) {
    const isBelt = i < 60;
    const r = isBelt ? 136 + Math.random() * 20 : 50 + Math.random() * 220;
    const ang = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * 26;
    const size = 0.7 + Math.random() * 1.6;
    const rock = new THREE.Mesh(asteroidGeo, asteroidMat);
    rock.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
    rock.scale.set(size, size * (0.75 + Math.random() * 0.5), size * (0.8 + Math.random() * 0.5));
    systemGroup.add(rock);
    asteroids.push({
      mesh: rock,
      radius: size,
      rotSpeed: (Math.random() - 0.5) * 1.8,
      orbitAngle: ang,
      orbitDist: r,
      orbitSpeed: (isBelt ? 0.015 : 0.008) * (Math.random() > 0.5 ? 1 : -1)
    });
  }

  // Realistic Comets with glowing icy tails moving across space
  const comets = [];
  for (let i = 0; i < 12; i++) {
    const cometGroup = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.1, 0),
      new THREE.MeshStandardMaterial({ color: 0xbae6fd, emissive: 0x38bdf8, emissiveIntensity: 0.55 })
    );
    const tail = new THREE.Mesh(
      new THREE.ConeGeometry(0.95, 9.5, 12),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.45 })
    );
    tail.rotation.x = Math.PI / 2;
    tail.position.z = -5.2;
    cometGroup.add(core, tail);

    const ang = (i / 12) * Math.PI * 2;
    const dist = 70 + (i % 4) * 52;
    cometGroup.position.set(Math.cos(ang) * dist, ((i % 3) - 1) * 10, Math.sin(ang) * dist);
    systemGroup.add(cometGroup);

    const vel = new THREE.Vector3(-Math.sin(ang), 0, Math.cos(ang)).multiplyScalar(12 + (i % 3) * 4);
    cometGroup.lookAt(cometGroup.position.clone().add(vel));

    comets.push({
      group: cometGroup,
      radius: 1.5,
      vel,
      orbitDist: dist,
      angle: ang
    });
  }

  // Launchpad platform
  const padGroup = new THREE.Group();
  const padDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.6, 0.35, 24),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 })
  );
  const padGlow = new THREE.Mesh(
    new THREE.TorusGeometry(2.8, 0.12, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  padGlow.rotation.x = Math.PI / 2;
  padGlow.position.y = 0.2;

  // Colorful Red/White Space Launch Gantry Tower beside the rocket
  const gantryMat = new THREE.MeshStandardMaterial({ color: 0xff595e, roughness: 0.4, metalness: 0.5 });
  const gantry = new THREE.Mesh(new THREE.BoxGeometry(0.45, 5.0, 0.45), gantryMat);
  gantry.position.set(-2.3, 2.5, 0);
  const gantryArm = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.22, 0.3), gantryMat);
  gantryArm.position.set(-1.5, 4.1, 0);
  padGroup.add(padDisc, padGlow, gantry, gantryArm);
  systemGroup.add(padGroup);

  // Orbital Space Station
  const stationGroup = new THREE.Group();
  stationGroup.position.set(98, 9, 32);
  systemGroup.add(stationGroup);

  const stationMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.65 });
  const stationAccent = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.55
  });
  const solarMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.2, metalness: 0.7 });

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 4.2, 20), stationMat);
  const ringWheel = new THREE.Mesh(new THREE.TorusGeometry(6.5, 0.75, 14, 36), stationMat);
  ringWheel.rotation.x = Math.PI / 2;
  const dockBeacon = new THREE.Mesh(new THREE.TorusGeometry(4.0, 0.18, 10, 32), stationAccent);
  dockBeacon.rotation.x = Math.PI / 2;
  dockBeacon.position.y = 2.6;

  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 12.6, 10), stationMat);
    spoke.rotation.z = Math.PI / 2;
    spoke.rotation.y = (i / 4) * Math.PI;
    stationGroup.add(spoke);
  }
  [-9.8, 9.8].forEach((sx) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.15, 2.6), solarMat);
    wing.position.set(sx, 0, 0);
    stationGroup.add(wing);
  });

  const stationLabel = createPlanetLabel('Space Station', '#38bdf8');
  stationLabel.position.set(0, 8.2, 0);
  stationGroup.add(hub, ringWheel, dockBeacon, stationLabel);

  const spaceStation = {
    id: 'station',
    name: 'Orbital Space Station',
    color: '#38bdf8',
    radius: 7.2,
    position: stationGroup.position,
    group: stationGroup
  };

  function placePadOnPlanet(planet) {
    padGroup.position.set(planet.position.x, planet.position.y + planet.radius + 0.15, planet.position.z);
  }

  const _tangent = new THREE.Vector3();
  const _lookTarget = new THREE.Vector3();

  function update(dt) {
    sunMesh.rotation.y += dt * 0.12;
    sunHalo.scale.setScalar(1 + Math.sin(performance.now() * 0.0025) * 0.04);
    ringWheel.rotation.z += dt * 0.25;
    dockBeacon.scale.setScalar(1 + Math.sin(performance.now() * 0.004) * 0.06);

    planets.forEach((p, idx) => {
      p.mesh.rotation.y += dt * (0.22 + idx * 0.03);
    });

    asteroids.forEach((a) => {
      a.mesh.rotation.x += dt * a.rotSpeed;
      a.mesh.rotation.y += dt * a.rotSpeed * 0.8;
      a.orbitAngle += dt * a.orbitSpeed;
      a.mesh.position.x = Math.cos(a.orbitAngle) * a.orbitDist;
      a.mesh.position.z = Math.sin(a.orbitAngle) * a.orbitDist;
    });

    comets.forEach((c) => {
      c.angle += dt * 0.08;
      const nx = Math.cos(c.angle) * c.orbitDist;
      const nz = Math.sin(c.angle) * c.orbitDist;
      _tangent.set(nx - c.group.position.x, 0, nz - c.group.position.z);
      c.group.position.x = nx;
      c.group.position.z = nz;
      if (_tangent.lengthSq() > 0.0001) {
        c.group.lookAt(_lookTarget.copy(c.group.position).add(_tangent));
      }
    });
  }

  return {
    systemGroup,
    planets,
    asteroids,
    comets,
    spaceStation,
    padGroup,
    placePadOnPlanet,
    update
  };
}
