import * as THREE from 'three';

/**
 * Educational World & State Atlas for Earth Land Rover Exploration.
 * Coordinates map onto the 3D Earth surface arena (-75..+75 in X/Z).
 */
export const EARTH_PLACES = [
  {
    id: 'usa',
    name: 'United States',
    region: 'North America',
    color: '#3b82f6',
    x: -46,
    z: -16,
    states: ['Florida (NASA Kennedy Space Center)', 'California (Redwoods & Tech)', 'New York (Statue of Liberty)'],
    specialty:
      'The United States is famous for NASA space exploration, the Grand Canyon, national parks, and diverse innovation from coast to coast!',
    voice:
      'Welcome to the United States! Famous for NASA rocket launchpads in Florida, giant redwood trees in California, and the Grand Canyon!'
  },
  {
    id: 'europe',
    name: 'Europe',
    region: 'Europe',
    color: '#8b5cf6',
    x: -4,
    z: -28,
    states: ['France (Eiffel Tower)', 'Italy (Ancient Rome)', 'Switzerland (Alps)'],
    specialty:
      'Europe blends medieval castles, Renaissance art, snow-capped Alps, and the European Space Agency!',
    voice:
      'Welcome to Europe! Explore historic castles, Renaissance art, high-speed trains, and the snowy Alps!'
  },
  {
    id: 'africa',
    name: 'Africa',
    region: 'Africa',
    color: '#eab308',
    x: -2,
    z: 10,
    states: ['Egypt (Pyramids)', 'Kenya (Safari Wildlife)', 'South Africa (Gold & Fossils)'],
    specialty:
      'Africa is rich in gold and minerals, home to the ancient Pyramids of Egypt, savanna wildlife like lions and giraffes, and incredible dinosaur fossils!',
    voice:
      'Welcome to Africa! Here you will find rich gold deposits, ancient Egyptian pyramids, amazing safari wildlife, and famous dinosaur fossils!'
  },
  {
    id: 'india',
    name: 'India',
    region: 'Asia',
    color: '#f97316',
    x: 24,
    z: 4,
    states: [
      'Delhi & Agra (Taj Mahal & Heritage)',
      'Karnataka (Bengaluru ISRO Space Hub)',
      'Rajasthan (Golden Forts & Folk Tradition)',
      'Maharashtra (Mumbai & Ajanta Caves)'
    ],
    specialty:
      'India shines with ancient traditions, festivals like Diwali, classical dance and music, yoga, spices, and ISRO rockets exploring the Moon and Mars!',
    voice:
      'Welcome to India! Known for rich traditions, festivals like Diwali, classical music, ancient architecture, and ISRO space missions to the Moon and Mars!'
  },
  {
    id: 'india-north',
    name: 'Rajasthan & North India',
    region: 'India State',
    color: '#fb923c',
    x: 20,
    z: -10,
    states: ['Jaipur (Pink City)', 'Agra (Taj Mahal)'],
    specialty:
      'North India features colorful palaces, traditional folk art, Himalayan peaks, and the marble wonder of the Taj Mahal!',
    voice:
      'Driving through North India and Rajasthan! Famous for desert forts, colorful traditions, and the Taj Mahal!'
  },
  {
    id: 'india-south',
    name: 'Karnataka & South India',
    region: 'India State',
    color: '#ea580c',
    x: 26,
    z: 18,
    states: ['Bengaluru (ISRO Headquarters)', 'Tamil Nadu (Ancient Temples)', 'Kerala (Backwaters)'],
    specialty:
      'South India is home to ISRO rocket scientists in Bengaluru, centuries-old carved stone temples, and classical Carnatic music!',
    voice:
      'Arriving in South India and Karnataka! Home to ISRO space headquarters in Bengaluru, classical temples, and lush green coasts!'
  },
  {
    id: 'japan',
    name: 'Japan',
    region: 'Asia',
    color: '#ec4899',
    x: 52,
    z: -14,
    states: ['Tokyo (Robotics & Bullet Trains)', 'Kyoto (Ancient Shrines)', 'Mount Fuji'],
    specialty:
      'Japan is the Land of the Rising Sun — blending cherry blossoms and ancient temples with super-fast bullet trains and space robotics!',
    voice:
      'Welcome to Japan! Famous for Mount Fuji, cherry blossoms, bullet trains, origami art, and advanced robotics!'
  },
  {
    id: 'australia',
    name: 'Australia',
    region: 'Oceania',
    color: '#22c55e',
    x: 50,
    z: 34,
    states: ['Queensland (Great Barrier Reef)', 'New South Wales (Sydney)'],
    specialty:
      'Australia is home to the Great Barrier Reef, kangaroos, koalas, and deep-space tracking antennas!',
    voice:
      'Welcome to Australia! Discover the Great Barrier Reef, unique wildlife like kangaroos and koalas, and starry Outback skies!'
  }
];

// Roadway connections linking countries and states so the rover can drive across the world!
export const EARTH_ROADS = [
  ['usa', 'europe'],
  ['europe', 'africa'],
  ['europe', 'india-north'],
  ['africa', 'india'],
  ['india-north', 'india'],
  ['india', 'india-south'],
  ['india', 'japan'],
  ['india-south', 'australia'],
  ['japan', 'usa'] // Trans-Pacific Sky-Bridge Highway!
];

export function createEarthWorldTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');

  // Deep ocean background
  ctx.fillStyle = '#0369a1';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle lat/lon grid
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 1024; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 1024);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(1024, i);
    ctx.stroke();
  }

  const toCanvas = (x, z) => ({
    cx: 512 + (x / 75) * 440,
    cy: 512 + (z / 75) * 440
  });

  // Draw stylized continent landmasses behind regions
  const drawLandBlob = (x, z, rx, ry, color) => {
    const { cx, cy } = toCanvas(x, z);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0.2, 0, Math.PI * 2);
    ctx.fill();
  };

  drawLandBlob(-46, -14, 115, 85, '#15803d'); // North America
  drawLandBlob(-35, 30, 75, 110, '#16a34a'); // South America
  drawLandBlob(-4, -28, 82, 56, '#22c55e'); // Europe
  drawLandBlob(-2, 12, 85, 115, '#ca8a04'); // Africa (golden/savanna)
  drawLandBlob(26, -6, 125, 105, '#16a34a'); // Asia / India
  drawLandBlob(52, -14, 38, 65, '#4ade80'); // Japan islands
  drawLandBlob(50, 34, 72, 54, '#65a30d'); // Australia

  // Draw glowing asphalt roadways + ocean bridges between countries & states
  EARTH_ROADS.forEach(([aId, bId]) => {
    const a = EARTH_PLACES.find((p) => p.id === aId);
    const b = EARTH_PLACES.find((p) => p.id === bId);
    if (!a || !b) return;
    const p1 = toCanvas(a.x, a.z);
    const p2 = toCanvas(b.x, b.z);

    // Roadway bed
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p1.cx, p1.cy);
    ctx.lineTo(p2.cx, p2.cy);
    ctx.stroke();

    // Dashed yellow highway lane
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(p1.cx, p1.cy);
    ctx.lineTo(p2.cx, p2.cy);
    ctx.stroke();
    ctx.setLineDash([]);
  });

  // Draw labeled place markers on map texture
  EARTH_PLACES.forEach((p) => {
    const { cx, cy } = toCanvas(p.x, p.z);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - 70, cy + 16, 140, 30, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.name, cx, cy + 31);
  });

  return new THREE.CanvasTexture(c);
}
