import * as THREE from 'three';

export const ROCKET_VARIETIES = {
  scout: {
    id: 'scout',
    name: 'Star Scout',
    purpose: 'Fast & nimble planet-hopper with crisp steering',
    nose: 'classic',
    body: 'standard',
    fins: 'delta',
    engine: 'nova',
    color: '#ff595e',
    speedMult: 1.05,
    boostMult: 1.1,
    turnMult: 1.25
  },
  lander: {
    id: 'lander',
    name: 'Rover Lander',
    purpose: 'Heavy-duty cargo rocket built for planetary rover missions',
    nose: 'explorer',
    body: 'jumbo',
    fins: 'quad',
    engine: 'triple',
    color: '#ffca3a',
    speedMult: 0.92,
    boostMult: 1.05,
    turnMult: 0.95
  },
  speedster: {
    id: 'speedster',
    name: 'Solar Speedster',
    purpose: 'Ultra-fast needle racer with turbo spacebar boost',
    nose: 'needle',
    body: 'standard',
    fins: 'swept',
    engine: 'plasma',
    color: '#1982c4',
    speedMult: 1.25,
    boostMult: 1.45,
    turnMult: 1.15
  },
  cruiser: {
    id: 'cruiser',
    name: 'Deep-Space Cruiser',
    purpose: 'Twin-pod explorer engineered for outer gas giants',
    nose: 'explorer',
    body: 'twin',
    fins: 'quad',
    engine: 'plasma',
    color: '#9b5de5',
    speedMult: 1.15,
    boostMult: 1.3,
    turnMult: 1.0
  }
};

/**
 * Creates a modular, customizable 3D rocket with animated part-by-part assembly
 * and an exhaust flame group.
 */
export function createRocketRig() {
  const root = new THREE.Group();

  // Spin wrapper lets the rocket barrel-roll around its local Y axis independently
  const spinGroup = new THREE.Group();
  root.add(spinGroup);

  const parts = {
    engine: new THREE.Group(),
    fins: new THREE.Group(),
    body: new THREE.Group(),
    nose: new THREE.Group()
  };

  spinGroup.add(parts.engine, parts.fins, parts.body, parts.nose);

  // Flame plume anchored at the nozzle base
  const flameGroup = new THREE.Group();
  flameGroup.position.set(0, -1.75, 0);
  flameGroup.visible = false;
  spinGroup.add(flameGroup);

  const outerFlameMat = new THREE.MeshBasicMaterial({
    color: 0xff6b00,
    transparent: true,
    opacity: 0.9
  });
  const innerFlameMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0.95
  });
  const outerFlame = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.0, 14), outerFlameMat);
  outerFlame.rotation.x = Math.PI;
  outerFlame.position.y = -0.9;
  const innerFlame = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.25, 12), innerFlameMat);
  innerFlame.rotation.x = Math.PI;
  innerFlame.position.y = -0.55;
  flameGroup.add(outerFlame, innerFlame);

  // Captain cockpit camera anchor near the upper nose cone looking forward (+Y in rocket space)
  const cockpitAnchor = new THREE.Object3D();
  cockpitAnchor.position.set(0, 2.35, 0.25);
  root.add(cockpitAnchor);

  const config = {
    variety: 'scout',
    nose: 'classic',
    body: 'standard',
    fins: 'delta',
    engine: 'nova',
    color: '#ff595e'
  };

  const animState = {
    active: false,
    elapsed: 0,
    duration: 2.2,
    onStepChange: null
  };

  const targets = {
    fins: { startOffset: new THREE.Vector3(-4, -1.5, 2), delay: 0.0, len: 0.5 },
    engine: { startOffset: new THREE.Vector3(0, -4.5, 0), delay: 0.45, len: 0.5 },
    body: { startOffset: new THREE.Vector3(4, 2, 0), delay: 0.9, len: 0.55 },
    nose: { startOffset: new THREE.Vector3(0, 5.5, 0), delay: 1.4, len: 0.55 }
  };

  function clearGroup(group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child.geometry) child.geometry.dispose();
    }
  }

  function rebuildMeshes() {
    Object.values(parts).forEach(clearGroup);

    const accentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.color),
      roughness: 0.35,
      metalness: 0.25
    });
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.3,
      metalness: 0.2
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.45,
      metalness: 0.75
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.1,
      metalness: 0.3
    });

    // 1. BODY
    const bodyRadius = config.body === 'jumbo' ? 0.78 : 0.6;
    const bodyHeight = 2.4;
    const mainTank = new THREE.Mesh(
      new THREE.CylinderGeometry(bodyRadius, bodyRadius, bodyHeight, 24),
      whiteMat
    );
    mainTank.position.y = 0.2;
    parts.body.add(mainTank);

    const stripe = new THREE.Mesh(
      new THREE.CylinderGeometry(bodyRadius + 0.015, bodyRadius + 0.015, 0.42, 24),
      accentMat
    );
    stripe.position.y = 0.95;
    parts.body.add(stripe);

    const windowRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 10, 20), darkMetalMat);
    windowRing.position.set(0, 0.35, bodyRadius - 0.02);
    const windowGlass = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), glassMat);
    windowGlass.scale.set(1, 1, 0.45);
    windowGlass.position.set(0, 0.35, bodyRadius - 0.02);
    parts.body.add(windowRing, windowGlass);

    if (config.body === 'twin') {
      [-0.78, 0.78].forEach((sideX) => {
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.75, 16), accentMat);
        pod.position.set(sideX, -0.05, 0);
        const podCap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.45, 16), whiteMat);
        podCap.position.set(sideX, 1.05, 0);
        parts.body.add(pod, podCap);
      });
    }

    // 2. NOSE CONE
    const noseY = 1.4;
    if (config.nose === 'classic') {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(bodyRadius, 1.35, 24), accentMat);
      cone.position.y = noseY + 0.675;
      parts.nose.add(cone);
    } else if (config.nose === 'explorer') {
      const dome = new THREE.Mesh(new THREE.SphereGeometry(bodyRadius * 1.05, 24, 18), glassMat);
      dome.position.y = noseY + 0.35;
      const collar = new THREE.Mesh(
        new THREE.CylinderGeometry(bodyRadius, bodyRadius * 1.05, 0.3, 24),
        accentMat
      );
      collar.position.y = noseY + 0.12;
      parts.nose.add(collar, dome);
    } else {
      const needle = new THREE.Mesh(new THREE.ConeGeometry(bodyRadius, 1.85, 24), accentMat);
      needle.position.y = noseY + 0.925;
      const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.4, 10), whiteMat);
      tip.position.y = noseY + 1.95;
      parts.nose.add(needle, tip);
    }

    // 3. FINS
    const finCount = config.fins === 'quad' ? 4 : 3;
    const finShape = new THREE.Shape();
    if (config.fins === 'swept') {
      finShape.moveTo(0, 0);
      finShape.lineTo(0.85, -0.65);
      finShape.lineTo(0.75, -1.05);
      finShape.lineTo(0, -0.75);
    } else {
      finShape.moveTo(0, 0.1);
      finShape.lineTo(0.75, -0.85);
      finShape.lineTo(0, -0.85);
    }
    finShape.closePath();

    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02
    });
    finGeo.translate(0, 0, -0.04);

    for (let i = 0; i < finCount; i++) {
      const angle = (i / finCount) * Math.PI * 2;
      const finHolder = new THREE.Group();
      finHolder.rotation.y = angle;
      const finMesh = new THREE.Mesh(finGeo, accentMat);
      finMesh.position.set(bodyRadius - 0.08, -0.15, 0);
      finHolder.add(finMesh);
      parts.fins.add(finHolder);
    }

    // 4. ENGINE
    if (config.engine === 'triple') {
      [-0.3, 0, 0.3].forEach((ox) => {
        const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 0.6, 16), darkMetalMat);
        bell.position.set(ox, -1.25, ox === 0 ? 0.15 : -0.1);
        parts.engine.add(bell);
      });
      outerFlameMat.color.setHex(0xff6b00);
      innerFlameMat.color.setHex(0xfef08a);
    } else if (config.engine === 'plasma') {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 0.65, 20), darkMetalMat);
      ring.position.y = -1.28;
      const glowRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.46, 0.06, 10, 24),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      glowRing.rotation.x = Math.PI / 2;
      glowRing.position.y = -1.56;
      parts.engine.add(ring, glowRing);
      outerFlameMat.color.setHex(0x38bdf8);
      innerFlameMat.color.setHex(0xe0f2fe);
    } else {
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.48, 0.72, 20), darkMetalMat);
      bell.position.y = -1.3;
      parts.engine.add(bell);
      outerFlameMat.color.setHex(0xff6b00);
      innerFlameMat.color.setHex(0xfef08a);
    }
  }

  function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function startAssemblyAnimation(onStepChange) {
    animState.active = true;
    animState.elapsed = 0;
    animState.onStepChange = onStepChange || null;
  }

  function update(dt, flightState) {
    if (animState.active) {
      animState.elapsed += dt;
      const t = animState.elapsed;

      let stepText = 'Rocket Ready for Launch!';
      if (t < 0.45) stepText = 'Step 1/4: Attaching Stabilizer Fins...';
      else if (t < 0.9) stepText = 'Step 2/4: Mounting Rocket Engine...';
      else if (t < 1.4) stepText = 'Step 3/4: Locking Fuel Tank Core...';
      else if (t < 2.0) stepText = 'Step 4/4: Snapping Nose Cone...';

      if (animState.onStepChange) animState.onStepChange(stepText);

      Object.entries(targets).forEach(([key, cfg]) => {
        const group = parts[key];
        const raw = (t - cfg.delay) / cfg.len;
        if (raw <= 0) {
          group.visible = false;
        } else {
          group.visible = true;
          const clamped = Math.min(1, raw);
          const eased = easeOutBack(clamped);
          group.position.copy(cfg.startOffset).multiplyScalar(1 - eased);
          const scale = 0.5 + 0.5 * Math.min(1, clamped * 1.2);
          group.scale.setScalar(scale);
        }
      });

      if (t >= animState.duration) {
        animState.active = false;
        Object.values(parts).forEach((g) => {
          g.visible = true;
          g.position.set(0, 0, 0);
          g.scale.setScalar(1);
        });
        if (animState.onStepChange) animState.onStepChange('Rocket Built! Ready for Liftoff!');
      }
    }

    if (flightState && flightState.thrusting) {
      flameGroup.visible = true;
      const pulse = 0.85 + Math.random() * 0.35;
      const boostScale = flightState.boosting ? 1.85 : 1.0;
      flameGroup.scale.set(
        flightState.boosting ? 1.3 : 1.0,
        pulse * boostScale,
        flightState.boosting ? 1.3 : 1.0
      );
    } else {
      flameGroup.visible = false;
    }
  }

  function applyVariety(varietyId) {
    const v = ROCKET_VARIETIES[varietyId];
    if (!v) return;
    config.variety = varietyId;
    config.nose = v.nose;
    config.body = v.body;
    config.fins = v.fins;
    config.engine = v.engine;
    config.color = v.color;
    rebuildMeshes();
  }

  function setPart(key, value) {
    config[key] = value;
    rebuildMeshes();
  }

  function getStats() {
    return ROCKET_VARIETIES[config.variety] || ROCKET_VARIETIES.scout;
  }

  rebuildMeshes();

  return {
    root,
    spinGroup,
    cockpitAnchor,
    config,
    setPart,
    applyVariety,
    getStats,
    startAssemblyAnimation,
    update
  };
}
