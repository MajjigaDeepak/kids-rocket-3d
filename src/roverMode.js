import * as THREE from 'three';
import { EARTH_PLACES, createEarthWorldTexture } from './earthAtlas.js';

/**
 * Creates a kid-friendly 3D Land Rover exploration scene for any landed planet,
 * plus an interactive Earth World & India Map with roadways when on Earth.
 */
export function createRoverSurface(scene) {
  const surfaceGroup = new THREE.Group();
  surfaceGroup.visible = false;
  scene.add(surfaceGroup);

  // Ground plane (circular for planets, square map for Earth World Explorer)
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    roughness: 0.9,
    metalness: 0.05
  });
  const planetGround = new THREE.Mesh(new THREE.CircleGeometry(140, 48), groundMat);
  planetGround.rotation.x = -Math.PI / 2;
  surfaceGroup.add(planetGround);

  const earthMapTex = createEarthWorldTexture();
  const earthGround = new THREE.Mesh(
    new THREE.PlaneGeometry(170, 170),
    new THREE.MeshStandardMaterial({ map: earthMapTex, roughness: 0.85, metalness: 0.05 })
  );
  earthGround.rotation.x = -Math.PI / 2;
  earthGround.position.y = 0.01;
  earthGround.visible = false;
  surfaceGroup.add(earthGround);

  // Country & State 3D landmark beacons on Earth
  const earthBeaconsGroup = new THREE.Group();
  earthBeaconsGroup.visible = false;
  surfaceGroup.add(earthBeaconsGroup);

  const earthPlaceMeshes = EARTH_PLACES.map((place) => {
    const holder = new THREE.Group();
    holder.position.set(place.x, 0, place.z);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.4, 28),
      new THREE.MeshBasicMaterial({ color: place.color, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.08;
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.35, 4.5, 14),
      new THREE.MeshBasicMaterial({ color: place.color, transparent: true, opacity: 0.6 })
    );
    pillar.position.y = 2.25;
    holder.add(ring, pillar);
    earthBeaconsGroup.add(holder);
    return { place, holder, ring, pillar };
  });

  // Landing dock ring around the parked rocket at (0, 0, 0)
  const dockRing = new THREE.Mesh(
    new THREE.RingGeometry(4.2, 5.4, 36),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
  );
  dockRing.rotation.x = -Math.PI / 2;
  dockRing.position.y = 0.04;
  surfaceGroup.add(dockRing);

  const padPlatform = new THREE.Mesh(
    new THREE.CylinderGeometry(3.4, 3.8, 0.25, 24),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.5 })
  );
  padPlatform.position.y = 0.12;
  surfaceGroup.add(padPlatform);

  // Rocks & Craters group
  const propsGroup = new THREE.Group();
  surfaceGroup.add(propsGroup);

  // Collectible science crystals
  const crystals = [];
  const crystalsGroup = new THREE.Group();
  surfaceGroup.add(crystalsGroup);

  // Build the 3D Land Rover
  const rover = new THREE.Group();
  surfaceGroup.add(rover);

  const chassisMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.25 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.4 });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.4,
    roughness: 0.15
  });

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.65, 2.0), chassisMat);
  body.position.y = 0.72;
  rover.add(body);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.5, 0.9), visorMat);
  cab.position.set(0, 1.2, 0.25);
  rover.add(cab);

  // Solar panel on back
  const solar = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.08, 0.75),
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.2, metalness: 0.6 })
  );
  solar.position.set(0, 1.12, -0.55);
  solar.rotation.x = -0.25;
  rover.add(solar);

  // Spinning radar dish
  const radarPivot = new THREE.Group();
  radarPivot.position.set(0.35, 1.48, -0.15);
  const dish = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.2, 14, 1, true), darkMat);
  dish.rotation.x = -Math.PI / 3;
  radarPivot.add(dish);
  rover.add(radarPivot);

  // Headlights
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
  [-0.45, 0.45].forEach((hx) => {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), headMat);
    lamp.position.set(hx, 0.76, 1.02);
    rover.add(lamp);
  });

  // 6 chunky rover wheels
  const wheels = [];
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.28, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  [-0.82, 0.82].forEach((wx) => {
    [-0.75, 0, 0.75].forEach((wz) => {
      const w = new THREE.Mesh(wheelGeo, darkMat);
      w.position.set(wx, 0.36, wz);
      rover.add(w);
      wheels.push(w);
    });
  });

  const roverState = {
    x: 0,
    z: 6.5,
    heading: 0,
    speed: 0,
    collected: 0,
    totalSamples: 5,
    boarding: false,
    boardTimer: 0,
    isEarth: false,
    activePlaceId: null,
    autoDriveTarget: null
  };

  function clearGroup(g) {
    while (g.children.length > 0) {
      const c = g.children[0];
      g.remove(c);
      if (c.geometry) c.geometry.dispose();
    }
  }

  function setupForPlanet(planet) {
    const isEarth = planet.id === 'earth';
    roverState.isEarth = isEarth;
    roverState.activePlaceId = null;
    roverState.autoDriveTarget = null;

    planetGround.visible = !isEarth;
    earthGround.visible = isEarth;
    earthBeaconsGroup.visible = isEarth;
    propsGroup.visible = !isEarth;
    crystalsGroup.visible = !isEarth;

    const baseColor = new THREE.Color(planet.color);
    groundMat.color.copy(baseColor).multiplyScalar(0.65);

    clearGroup(propsGroup);
    clearGroup(crystalsGroup);
    crystals.length = 0;

    if (!isEarth) {
      // Scatter rocks & craters around the surface
      const rockMat = new THREE.MeshStandardMaterial({
        color: baseColor.clone().multiplyScalar(0.45),
        roughness: 0.9
      });
      for (let i = 0; i < 38; i++) {
        const angle = (i / 38) * Math.PI * 2 + Math.random() * 0.3;
        const dist = 11 + Math.random() * 68;
        const rx = Math.cos(angle) * dist;
        const rz = Math.sin(angle) * dist;
        const size = 0.6 + Math.random() * 2.2;
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 0), rockMat);
        rock.position.set(rx, size * 0.42, rz);
        rock.rotation.set(Math.random(), Math.random(), Math.random());
        propsGroup.add(rock);
      }

      // Spawn 5 glowing Science Crystals to discover
      const crystalMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.7,
        roughness: 0.15
      });
      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2 + 0.4;
        const dist = 16 + (i % 2) * 14;
        const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.9, 0), crystalMat);
        crystal.position.set(Math.cos(angle) * dist, 1.3, Math.sin(angle) * dist);
        crystalsGroup.add(crystal);
        crystals.push({ mesh: crystal, collected: false });
      }
    }

    roverState.x = 0;
    roverState.z = 6.2;
    roverState.heading = 0;
    roverState.speed = 0;
    roverState.collected = 0;
    roverState.boarding = false;
    roverState.boardTimer = 0;
    rover.scale.setScalar(1);
    rover.visible = true;
    syncRoverTransform();
  }

  function syncRoverTransform() {
    rover.position.set(roverState.x, 0, roverState.z);
    rover.rotation.y = roverState.heading;
  }

  function startBoarding() {
    roverState.boarding = true;
    roverState.boardTimer = 0;
  }

  function driveToPlace(place) {
    roverState.autoDriveTarget = place;
  }

  function update(dt, keys, onSampleCollected, onBoardComplete, onEarthPlaceEntered) {
    radarPivot.rotation.y += dt * 2.2;
    dockRing.scale.setScalar(1 + Math.sin(performance.now() * 0.004) * 0.04);

    if (roverState.isEarth) {
      earthPlaceMeshes.forEach((ep, idx) => {
        ep.ring.scale.setScalar(1 + Math.sin(performance.now() * 0.004 + idx) * 0.08);
      });
    }

    // Animate science crystals
    crystals.forEach((c, idx) => {
      if (!c.collected) {
        c.mesh.rotation.y += dt * 1.8;
        c.mesh.position.y = 1.3 + Math.sin(performance.now() * 0.003 + idx) * 0.3;
      }
    });

    if (roverState.boarding) {
      roverState.boardTimer += dt;
      const t = Math.min(1, roverState.boardTimer / 0.75);
      roverState.x = THREE.MathUtils.lerp(roverState.x, 0, t);
      roverState.z = THREE.MathUtils.lerp(roverState.z, 0, t);
      rover.scale.setScalar(Math.max(0.05, 1 - t));
      syncRoverTransform();
      if (t >= 1) {
        roverState.boarding = false;
        rover.visible = false;
        if (onBoardComplete) onBoardComplete();
      }
      return;
    }

    // Cancel auto-drive if player presses manual steering keys
    if (
      keys.has('ArrowUp') ||
      keys.has('ArrowDown') ||
      keys.has('ArrowLeft') ||
      keys.has('ArrowRight')
    ) {
      roverState.autoDriveTarget = null;
    }

    if (roverState.autoDriveTarget) {
      const target = roverState.autoDriveTarget;
      const dx = target.x - roverState.x;
      const dz = target.z - roverState.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 2.2) {
        roverState.autoDriveTarget = null;
        roverState.speed = 0;
      } else {
        roverState.heading = Math.atan2(dx, dz);
        roverState.speed = 24;
      }
    } else {
      // Drive controls (Arrow keys + Spacebar turbo)
      const boost = keys.has('Space') ? 1.9 : 1.0;
      let targetSpeed = 0;
      if (keys.has('ArrowUp')) targetSpeed += 14 * boost;
      if (keys.has('ArrowDown')) targetSpeed -= 8;

      roverState.speed = THREE.MathUtils.lerp(roverState.speed, targetSpeed, Math.min(1, dt * 6));

      const turnDir = (keys.has('ArrowLeft') ? 1 : 0) - (keys.has('ArrowRight') ? 1 : 0);
      if (turnDir !== 0) {
        const steerFactor = roverState.speed >= -0.5 ? 1 : -1;
        roverState.heading += turnDir * steerFactor * dt * 2.4;
      }
    }

    const forwardX = Math.sin(roverState.heading);
    const forwardZ = Math.cos(roverState.heading);
    roverState.x += forwardX * roverState.speed * dt;
    roverState.z += forwardZ * roverState.speed * dt;

    // Keep within planet exploration arena
    const distFromPad = Math.hypot(roverState.x, roverState.z);
    if (distFromPad > 82) {
      const scale = 82 / distFromPad;
      roverState.x *= scale;
      roverState.z *= scale;
    }

    // Spin wheels proportionally
    wheels.forEach((w) => {
      w.rotation.x += roverState.speed * dt * 1.4;
    });

    // Check Earth country/state triggers
    if (roverState.isEarth) {
      for (const place of EARTH_PLACES) {
        const d = Math.hypot(roverState.x - place.x, roverState.z - place.z);
        if (d < 5.0) {
          if (roverState.activePlaceId !== place.id) {
            roverState.activePlaceId = place.id;
            if (onEarthPlaceEntered) onEarthPlaceEntered(place);
          }
          break;
        }
      }
    } else {
      // Check crystal pickups on other planets
      crystals.forEach((c) => {
        if (!c.collected) {
          const d = Math.hypot(roverState.x - c.mesh.position.x, roverState.z - c.mesh.position.z);
          if (d < 2.2) {
            c.collected = true;
            c.mesh.visible = false;
            roverState.collected += 1;
            if (onSampleCollected) onSampleCollected(roverState.collected, roverState.totalSamples);
          }
        }
      });
    }

    syncRoverTransform();
  }

  function isNearRocket() {
    return Math.hypot(roverState.x, roverState.z) < 4.8;
  }

  return {
    surfaceGroup,
    rover,
    roverState,
    crystals,
    setupForPlanet,
    driveToPlace,
    startBoarding,
    isNearRocket,
    update
  };
}
