"use strict";

// ═══════════════════════════════════════════════════════════════════════════════
//  VILLAIN NPC SYSTEM — Modular demon villain layer for Demon Slayer 3D
//  Extends existing demon objects. Gated by VILLAINS_ENABLED flag.
// ═══════════════════════════════════════════════════════════════════════════════

const VILLAINS_ENABLED = true;
const VILLAIN_DEBUG    = false;

// ═══════════════════════════════════════════════════════════════════════════════
//  MESH BUILDERS — Placeholder geometry using same THREE primitives as createDemon
// ═══════════════════════════════════════════════════════════════════════════════

function buildOniBruteMesh(g, sc) {
  const bodyC = new THREE.Color(0x4a1020);
  const bodyM = new THREE.MeshStandardMaterial({ color: bodyC, roughness: 0.6 });
  const hornM = new THREE.MeshStandardMaterial({ color: 0x2a1a1a, roughness: 0.4, metalness: 0.3 });
  const eyeM  = new THREE.MeshBasicMaterial({ color: 0xff0000 });
  const glowM = new THREE.MeshBasicMaterial({ color: 0xff3333, transparent: true, opacity: 0.3 });

  // Body — larger than regular demons
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.7 * sc, 1.0 * sc, 0.5 * sc), bodyM);
  body.position.y = 1.0 * sc;
  g.add(body);

  // Head
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.45 * sc, 0.4 * sc, 0.38 * sc), bodyM);
  head.position.y = 1.75 * sc;
  g.add(head);

  // Eyes — brighter red glow
  const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.05 * sc, 6, 6), eyeM);
  e1.position.set(-0.12 * sc, 1.8 * sc, 0.2 * sc);
  g.add(e1);
  const e2 = new THREE.Mesh(new THREE.SphereGeometry(0.05 * sc, 6, 6), eyeM);
  e2.position.set(0.12 * sc, 1.8 * sc, 0.2 * sc);
  g.add(e2);

  // Horns — taller and more prominent than regular demon nubs
  const h1 = new THREE.Mesh(new THREE.ConeGeometry(0.07 * sc, 0.5 * sc, 6), hornM);
  h1.position.set(-0.14 * sc, 2.15 * sc, 0);
  h1.rotation.z = -0.3;
  g.add(h1);
  const h2 = new THREE.Mesh(new THREE.ConeGeometry(0.07 * sc, 0.5 * sc, 6), hornM);
  h2.position.set(0.14 * sc, 2.15 * sc, 0);
  h2.rotation.z = 0.3;
  g.add(h2);

  // Mouth — wider, meaner
  const mouth = new THREE.Mesh(
    new THREE.BoxGeometry(0.25 * sc, 0.04 * sc, 0.06 * sc),
    new THREE.MeshBasicMaterial({ color: 0xcc0000 })
  );
  mouth.position.set(0, 1.58 * sc, 0.2 * sc);
  g.add(mouth);

  // Arms — thicker, longer reach
  const armM = new THREE.MeshStandardMaterial({ color: bodyC.clone().multiplyScalar(0.8) });
  const a1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * sc, 0.07 * sc, 0.75 * sc, 6), armM);
  a1.position.set(-0.45 * sc, 1.05 * sc, 0);
  a1.rotation.z = 0.25;
  g.add(a1);
  const a2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * sc, 0.07 * sc, 0.75 * sc, 6), armM);
  a2.position.set(0.45 * sc, 1.05 * sc, 0);
  a2.rotation.z = -0.25;
  g.add(a2);

  // Claws — larger
  const clawM = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.6 });
  for (var c = 0; c < 3; c++) {
    var cl = new THREE.Mesh(new THREE.ConeGeometry(0.02 * sc, 0.12 * sc, 4), clawM);
    cl.position.set(-0.65 * sc + c * 0.04 * sc, 0.6 * sc, 0.03 * sc);
    cl.rotation.x = Math.PI / 2;
    g.add(cl);
    var cr = new THREE.Mesh(new THREE.ConeGeometry(0.02 * sc, 0.12 * sc, 4), clawM);
    cr.position.set(0.55 * sc + c * 0.04 * sc, 0.6 * sc, 0.03 * sc);
    cr.rotation.x = Math.PI / 2;
    g.add(cr);
  }

  // Legs — sturdier
  const legM = new THREE.MeshStandardMaterial({ color: bodyC.clone().multiplyScalar(0.6) });
  const l1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * sc, 0.07 * sc, 0.6 * sc, 6), legM);
  l1.position.set(-0.15 * sc, 0.3 * sc, 0);
  g.add(l1);
  const l2 = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * sc, 0.07 * sc, 0.6 * sc, 6), legM);
  l2.position.set(0.15 * sc, 0.3 * sc, 0);
  g.add(l2);

  // Eye glow sphere
  const el = new THREE.Mesh(new THREE.SphereGeometry(0.15 * sc, 6, 6), glowM);
  el.position.set(0, 1.8 * sc, 0.28 * sc);
  g.add(el);

  // Point light — distinguishes villain from regular demons
  const glow = new THREE.PointLight(0xff3333, 1.5, 8);
  glow.position.set(0, 1.5 * sc, 0);
  g.add(glow);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  VILLAIN VFX HELPER — Respects the existing 120-particle cap
// ═══════════════════════════════════════════════════════════════════════════════

function villainSpawnParticle(pos, vel, life, color, size) {
  if (waterParticles.length > 120) return;
  var m = new THREE.Mesh(
    new THREE.SphereGeometry(size || 0.03, 4, 4),
    new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.8 })
  );
  m.position.copy(pos);
  scene.add(m);
  waterParticles.push({ mesh: m, vel: vel.clone(), life: life, maxLife: life });
}

// ═══════════════════════════════════════════════════════════════════════════════
//  VILLAIN PROJECTILES — Updated each frame from game loop hook
// ═══════════════════════════════════════════════════════════════════════════════

var villainProjectiles = [];

function updateVillainProjectiles(dt) {
  for (var i = villainProjectiles.length - 1; i >= 0; i--) {
    var p = villainProjectiles[i];
    p.life -= dt;

    // Move
    p.mesh.position.addScaledVector(p.vel, dt);

    // Pulsing scale
    var pulse = 1 + Math.sin(p.life * 12) * 0.15;
    p.mesh.scale.setScalar(pulse);

    // Trail particles (capped via villainSpawnParticle)
    if (Math.random() < 0.5) {
      var tp = p.mesh.position.clone();
      var tv = new THREE.Vector3((Math.random() - 0.5) * 1.5, Math.random() * 0.5, (Math.random() - 0.5) * 1.5);
      villainSpawnParticle(tp, tv, 0.2, 0x660022, 0.03);
    }

    // Hit check — proximity to player
    var pp = getPlayerPos();
    var dist = p.mesh.position.distanceTo(pp);
    if (dist < p.radius) {
      takeDamage(p.dmg);
      // Impact VFX
      spawnBlood(p.mesh.position.clone(), 6);
      scene.remove(p.mesh);
      villainProjectiles.splice(i, 1);
      continue;
    }

    // Expire
    if (p.life <= 0) {
      scene.remove(p.mesh);
      villainProjectiles.splice(i, 1);
    }
  }
}

function cleanupVillainProjectiles() {
  for (var i = villainProjectiles.length - 1; i >= 0; i--) {
    scene.remove(villainProjectiles[i].mesh);
  }
  villainProjectiles.length = 0;
}

// ═══════════════════════════════════════════════════════════════════════════════
//  TELEGRAPH HELPERS
// ═══════════════════════════════════════════════════════════════════════════════

function villainGetTelegraphRing(d, color, baseRadius) {
  // Lazily create a ground indicator ring, stored on d._telegraphRing
  if (!d._telegraphRing) {
    var m = new THREE.Mesh(
      new THREE.TorusGeometry(baseRadius, 0.06, 6, 24),
      new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.6, side: THREE.DoubleSide })
    );
    m.rotation.x = Math.PI / 2;
    m.position.copy(d.mesh.position);
    m.position.y += 0.1;
    scene.add(m);
    d._telegraphRing = m;
  }
  return d._telegraphRing;
}

function villainCleanupTelegraph(d) {
  if (d._telegraphRing) {
    scene.remove(d._telegraphRing);
    d._telegraphRing = null;
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
//  ABILITY IMPLEMENTATIONS
// ═══════════════════════════════════════════════════════════════════════════════

// ── GROUND SLAM (AOE) ──────────────────────────────────────────────────────────

function telegraphGroundSlam(d, t, ctx) {
  // Expanding red ring at villain's feet, t goes 0→1
  var ring = villainGetTelegraphRing(d, 0xff2222, 0.5);
  var targetRadius = 6;
  var scale = 0.3 + t * (targetRadius / 0.5);
  ring.scale.setScalar(scale);
  ring.material.opacity = 0.3 + t * 0.4;
  ring.position.set(d.mesh.position.x, d.mesh.position.y + 0.1, d.mesh.position.z);

  // Periodic warning particles rising from ground
  if (Math.random() < 0.4) {
    var angle = Math.random() * Math.PI * 2;
    var r = Math.random() * targetRadius * t;
    var pos = d.mesh.position.clone().add(new THREE.Vector3(Math.cos(angle) * r, 0.1, Math.sin(angle) * r));
    var vel = new THREE.Vector3(0, 2 + Math.random() * 2, 0);
    villainSpawnParticle(pos, vel, 0.3, 0xff4422, 0.03);
  }
}

function executeGroundSlam(d, ctx) {
  villainCleanupTelegraph(d);

  // AOE damage — check distance to player
  var pp = getPlayerPos();
  var dist = pp.distanceTo(d.mesh.position);
  if (dist < 6) {
    var falloff = 1 - (dist / 6) * 0.5; // 100% at center, 50% at edge
    takeDamage(Math.round(18 * falloff));
    // Vertical knockback
    vertVel = Math.max(vertVel, 6);
  }

  // VFX burst — ring of blood particles
  var center = d.mesh.position.clone();
  center.y += 0.2;
  spawnBlood(center, 12);

  // Ground crack aura
  var auraM = new THREE.Mesh(
    new THREE.TorusGeometry(3, 0.08, 6, 24),
    new THREE.MeshBasicMaterial({ color: 0xff3300, transparent: true, opacity: 0.6, side: THREE.DoubleSide })
  );
  auraM.rotation.x = Math.PI / 2;
  auraM.position.copy(d.mesh.position);
  auraM.position.y += 0.1;
  scene.add(auraM);
  waterAuras.push({ mesh: auraM, life: 0.5, maxLife: 0.5, radius: 3 });
}

// ── DARK CLAW SWIPE (MELEE CONE) ───────────────────────────────────────────────

function telegraphDarkSwipe(d, t, ctx) {
  // Glow intensifies on villain — find the PointLight in mesh children
  if (!d._glowLight) {
    d.mesh.traverse(function(child) {
      if (child.isPointLight) d._glowLight = child;
    });
  }
  if (d._glowLight) {
    d._glowLight.intensity = 1.5 + t * 4; // Ramps from 1.5 to 5.5
    d._glowLight.color.setHex(0xff6622);
  }

  // Claw spark particles at arm tips
  if (Math.random() < 0.5 && t > 0.3) {
    var side = Math.random() > 0.5 ? -0.5 : 0.5;
    var pos = d.mesh.position.clone().add(new THREE.Vector3(side * d.sc, 0.65 * d.sc, 0.3 * d.sc));
    var vel = new THREE.Vector3((Math.random() - 0.5) * 2, Math.random() * 2, Math.random() * 2);
    villainSpawnParticle(pos, vel, 0.25, 0xff8844, 0.025);
  }
}

function executeDarkSwipe(d, ctx) {
  // Reset glow
  if (d._glowLight) {
    d._glowLight.intensity = 1.5;
    d._glowLight.color.setHex(0xff3333);
    d._glowLight = null;
  }

  // Melee cone damage — direction from villain to player, check dot product
  var pp = getPlayerPos();
  var toPlayer = pp.clone().sub(d.mesh.position);
  toPlayer.y = 0;
  var dist = toPlayer.length();
  toPlayer.normalize();

  // Villain forward direction
  var forward = new THREE.Vector3(0, 0, 1).applyQuaternion(d.mesh.quaternion);
  forward.y = 0;
  forward.normalize();

  var dot = forward.dot(toPlayer);

  if (dist < 3.5 && dot > 0.3) {
    takeDamage(14);
    // Small horizontal push (via camera impulse)
    vertVel = Math.max(vertVel, 3);
  }

  // Swipe VFX — arc of particles
  var center = d.mesh.position.clone();
  center.y += 0.8 * d.sc;
  for (var i = 0; i < 8; i++) {
    var angle = -0.6 + (i / 7) * 1.2; // Arc spread
    var dir = forward.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), angle);
    var vel = dir.multiplyScalar(5 + Math.random() * 3);
    vel.y = Math.random() * 2;
    villainSpawnParticle(center.clone(), vel, 0.3, 0xff4422, 0.025);
  }
}

// ── SHADOW BOLT (RANGED PROJECTILE) ─────────────────────────────────────────────

function telegraphShadowBolt(d, t, ctx) {
  // Dark particles converge between horns
  if (Math.random() < 0.6) {
    var hornPos = d.mesh.position.clone();
    hornPos.y += 2.15 * d.sc; // Horn height

    // Particles come from random offset and converge toward horn center
    var offset = new THREE.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 1, (Math.random() - 0.5) * 2);
    var startPos = hornPos.clone().add(offset);
    var vel = hornPos.clone().sub(startPos).multiplyScalar(3);

    villainSpawnParticle(startPos, vel, 0.25, 0x440022, 0.03 + t * 0.02);
  }

  // Growing dark sphere between horns
  if (!d._boltCharge) {
    var sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0x880033, transparent: true, opacity: 0.5 })
    );
    var hornPos = d.mesh.position.clone();
    hornPos.y += 2.15 * d.sc;
    sphere.position.copy(hornPos);
    scene.add(sphere);
    d._boltCharge = sphere;
  }
  // Scale charge sphere with progress
  d._boltCharge.scale.setScalar(0.5 + t * 2);
  d._boltCharge.material.opacity = 0.3 + t * 0.5;
  var hp2 = d.mesh.position.clone();
  hp2.y += 2.15 * d.sc;
  d._boltCharge.position.copy(hp2);
}

function executeShadowBolt(d, ctx) {
  // Remove charge sphere
  if (d._boltCharge) {
    scene.remove(d._boltCharge);
    d._boltCharge = null;
  }

  // Spawn projectile aimed at player's current position
  var spawnPos = d.mesh.position.clone();
  spawnPos.y += 2.0 * d.sc;

  var pp = getPlayerPos();
  pp.y += 1.0; // Aim at chest height
  var dir = pp.sub(spawnPos).normalize();

  var boltMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xaa0033, transparent: true, opacity: 0.85 })
  );
  boltMesh.position.copy(spawnPos);
  scene.add(boltMesh);

  // Inner glow core
  var core = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 6, 6),
    new THREE.MeshBasicMaterial({ color: 0xff3366 })
  );
  boltMesh.add(core);

  // Point light on projectile
  var light = new THREE.PointLight(0xff2244, 2, 6);
  boltMesh.add(light);

  villainProjectiles.push({
    mesh: boltMesh,
    vel: dir.multiplyScalar(14), // 14 units/sec
    life: 3.0,
    dmg: 10,
    radius: 1.5
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
//  VILLAIN DEFINITIONS
// ═══════════════════════════════════════════════════════════════════════════════

const VILLAIN_DEFS = {
  'oni-brute': {
    name: 'Oni Brute',

    archetype: {
      hp:          200,
      speed:       2.5,
      atkRange:    3.0,
      atkDmg:      12,
      atkCD:       2.0,
      scale:       1.4,
      regenRate:   2,       // HP per second
      detectRange: 25,
      glowColor:   0xff3333,
      meshBuilder: buildOniBruteMesh
    },

    abilities: [
      {
        id:       'ground-slam',
        name:     'Ground Slam',
        type:     'aoe',
        dmg:      18,
        range:    6,
        cooldown: 5.0,
        telegraph: { duration: 0.8, vfxFn: telegraphGroundSlam },
        executeFn: executeGroundSlam,
        canUse:    function(d, dist) { return dist < 7; }
      },
      {
        id:       'dark-swipe',
        name:     'Dark Claw Swipe',
        type:     'melee',
        dmg:      14,
        range:    3.5,
        cooldown: 2.5,
        telegraph: { duration: 0.5, vfxFn: telegraphDarkSwipe },
        executeFn: executeDarkSwipe,
        canUse:    function(d, dist) { return dist < 4; }
      },
      {
        id:       'shadow-bolt',
        name:     'Shadow Bolt',
        type:     'ranged',
        dmg:      10,
        range:    20,
        cooldown: 4.0,
        telegraph: { duration: 0.6, vfxFn: telegraphShadowBolt },
        executeFn: executeShadowBolt,
        canUse:    function(d, dist) { return dist > 5 && dist < 22; }
      }
    ],

    phases: [
      {
        hpThreshold: 0.5,
        name: 'Enraged',
        onEnter: function(d, ctx) {
          d.speed *= 1.3;
          d.atkCD *= 0.7;
        }
      },
      {
        hpThreshold: 0.2,
        name: 'Desperate',
        onEnter: function(d, ctx) {
          d.regenRate *= 2;
        }
      }
    ]
  }
};

// ═══════════════════════════════════════════════════════════════════════════════
//  VILLAIN BRAIN — Extended FSM called from game loop instead of default AI
//  States: patrol → detect → engage → ability_telegraph → ability_execute
//          engage → phase_transition → engage
// ═══════════════════════════════════════════════════════════════════════════════

function villainPickAbility(d, dist) {
  var abilities = d.def.abilities;
  var best = -1, bestCD = Infinity;
  for (var i = 0; i < abilities.length; i++) {
    if (d.abilityCDs[i] > 0) continue;
    if (!abilities[i].canUse(d, dist)) continue;
    // Prefer the ability with the shortest cooldown (fastest cycle)
    if (abilities[i].cooldown < bestCD) {
      bestCD = abilities[i].cooldown;
      best = i;
    }
  }
  return best;
}

function updateVillainBrain(d, dt, dpos, toP, dist, ctx) {
  // ── Tick ability cooldowns ──
  for (var i = 0; i < d.abilityCDs.length; i++) {
    if (d.abilityCDs[i] > 0) d.abilityCDs[i] = Math.max(0, d.abilityCDs[i] - dt);
  }

  // ── Track debug state ──
  if (d.dbg.lastState !== d.state) {
    d.dbg.lastState = d.state;
    d.dbg.stateTime = 0;
  }
  d.dbg.stateTime += dt;

  var detectRange = d.def.archetype.detectRange;

  // ── PATROL ──
  if (d.state === 'patrol') {
    if (dist < detectRange) {
      d.state = 'detect';
      d.detectTimer = 0.5;
      return;
    }
    // Reuse existing patrol movement pattern
    d.moveTimer -= dt;
    if (d.moveTimer <= 0) {
      d.moveTimer = 2 + Math.random() * 3;
      d.moveDir.set(Math.random() - 0.5, 0, Math.random() - 0.5).normalize();
    }
    dpos.x += d.moveDir.x * d.speed * 0.3 * dt;
    dpos.z += d.moveDir.z * d.speed * 0.3 * dt;
    return;
  }

  // ── DETECT (aggro pause) ──
  if (d.state === 'detect') {
    d.detectTimer -= dt;
    // Villain stops and faces player — lookAt already done in main loop
    if (d.detectTimer <= 0) {
      d.state = 'engage';
    }
    return;
  }

  // ── ENGAGE (approach + pick ability) ──
  if (d.state === 'engage') {
    // Approach player if outside melee range
    if (dist > d.atkRange + 1) {
      var ms = d.speed * dt;
      var nx = dpos.x + toP.x * ms;
      var nz = dpos.z + toP.z * ms;
      if (!colAt(nx, nz)) { dpos.x = nx; dpos.z = nz; }

      // Strafe when closer
      d.moveTimer -= dt;
      if (d.moveTimer <= 0) {
        d.moveTimer = 1 + Math.random() * 2;
        d.moveDir.set(-toP.z, 0, toP.x).multiplyScalar(Math.random() > 0.5 ? 1 : -1);
      }
      if (dist < 15) {
        dpos.x += d.moveDir.x * d.speed * 0.3 * dt;
        dpos.z += d.moveDir.z * d.speed * 0.3 * dt;
      }
    }

    // Disengage if player runs far away
    if (dist > 35) { d.state = 'patrol'; return; }

    // Try to pick an ability
    var pick = villainPickAbility(d, dist);
    if (pick >= 0) {
      var ab = d.def.abilities[pick];
      d.currentAbility = { idx: pick, ability: ab, telegraphTimer: ab.telegraph.duration, phase: 'telegraph' };
      d.state = 'ability_telegraph';
      d.dbg.lastAbility = ab.name;
      return;
    }

    // Fallback: basic melee if in range and all abilities on cooldown
    if (dist < d.atkRange) {
      d.atkTimer -= dt;
      if (d.atkTimer <= 0) {
        takeDamage(d.atkDmg);
        d.atkTimer = d.atkCD;
      }
    }
    return;
  }

  // ── ABILITY TELEGRAPH (warning before damage) ──
  if (d.state === 'ability_telegraph') {
    var ca = d.currentAbility;
    if (!ca) { d.state = 'engage'; return; }

    // Run telegraph VFX each frame
    var tProg = 1 - ca.telegraphTimer / ca.ability.telegraph.duration;
    ca.ability.telegraph.vfxFn(d, tProg, ctx);

    ca.telegraphTimer -= dt;
    if (ca.telegraphTimer <= 0) {
      d.state = 'ability_execute';
    }
    return;
  }

  // ── ABILITY EXECUTE (fire once, then back to engage) ──
  if (d.state === 'ability_execute') {
    var ca = d.currentAbility;
    if (!ca) { d.state = 'engage'; return; }

    // Fire the ability
    ca.ability.executeFn(d, ctx);

    // Start cooldown for this ability
    d.abilityCDs[ca.idx] = ca.ability.cooldown;

    d.currentAbility = null;
    d.state = 'engage';
    return;
  }

  // ── PHASE TRANSITION (brief invuln + buff, set externally by checkVillainPhase) ──
  if (d.state === 'phase_transition') {
    d.detectTimer -= dt;
    if (d.detectTimer <= 0) {
      d.state = 'engage';
    }
    // Villain stands still during transition — no movement
    return;
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
//  VILLAIN FACTORY
//  Returns an object compatible with the demons[] array.
//  All standard demon fields present so the existing game loop handles it.
// ═══════════════════════════════════════════════════════════════════════════════

var _villainUID = 0;

function createVillain(x, z, def) {
  var a = def.archetype;
  var sc = a.scale;
  var uid = ++_villainUID;

  // Build mesh group — same pattern as createDemon
  var g = new THREE.Group();
  a.meshBuilder(g, sc);
  g.position.set(x, ht(x, z), z);
  scene.add(g);

  return {
    // ── Standard demon fields (game loop compatible) ──
    mesh:      g,
    hp:        a.hp + wave * 10,
    maxHp:     a.hp + wave * 10,
    vel:       new THREE.Vector3(),
    speed:     a.speed,
    atkRange:  a.atkRange,
    atkDmg:    a.atkDmg,
    atkCD:     a.atkCD,
    atkTimer:  1 + Math.random() * 2,
    state:     'patrol',
    moveDir:   new THREE.Vector3(Math.random() - 0.5, 0, Math.random() - 0.5).normalize(),
    moveTimer: 2 + Math.random() * 3,
    sc:        sc,

    // ── Villain extensions ──
    _uid:            uid,
    villainId:       def === VILLAIN_DEFS['oni-brute'] ? 'oni-brute' : 'unknown',
    def:             def,
    regenRate:       a.regenRate,
    abilityCDs:      [0, 0, 0],
    currentAbility:  null,   // { idx, ability, telegraphTimer, phase: 'telegraph'|'execute' }
    phase:           0,
    phasesTriggered: def.phases.map(function() { return false; }),
    detectTimer:     0,

    // Debug state (read by overlay in PR5)
    dbg: { lastState: 'patrol', lastAbility: '', stateTime: 0 }
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
//  PHASE SYSTEM — Checks HP thresholds, triggers buffs + transition state
// ═══════════════════════════════════════════════════════════════════════════════

function checkVillainPhase(d, ctx) {
  var phases = d.def.phases;
  for (var i = 0; i < phases.length; i++) {
    if (d.phasesTriggered[i]) continue;
    if (d.hp / d.maxHp <= phases[i].hpThreshold) {
      d.phasesTriggered[i] = true;
      d.phase = i + 1;

      // Enter phase transition state — 1.5s invulnerability
      d.state = 'phase_transition';
      d.detectTimer = 1.5;
      d.currentAbility = null; // Cancel any in-progress ability

      // Clean up any telegraph meshes and glow state
      villainCleanupTelegraph(d);
      if (d._boltCharge) { scene.remove(d._boltCharge); d._boltCharge = null; }
      if (d._glowLight) { d._glowLight.intensity = 1.5; d._glowLight.color.setHex(0xff3333); d._glowLight = null; }

      // Apply phase buffs
      phases[i].onEnter(d, ctx);

      // VFX burst — dark energy explosion
      var center = d.mesh.position.clone();
      center.y += 1.0 * d.sc;
      spawnBlood(center, 15);

      // Phase aura ring
      var auraM = new THREE.Mesh(
        new THREE.TorusGeometry(2, 0.1, 6, 24),
        new THREE.MeshBasicMaterial({ color: 0xff2244, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
      );
      auraM.rotation.x = Math.PI / 2;
      auraM.position.copy(d.mesh.position);
      auraM.position.y += 0.2;
      scene.add(auraM);
      waterAuras.push({ mesh: auraM, life: 1.0, maxLife: 1.0, radius: 2 });

      // Kill feed notification
      var feed = document.getElementById('killFeed');
      var div = document.createElement('div');
      div.className = 'kmsg';
      div.style.color = '#ff4466';
      div.textContent = '\u26A0 ' + d.def.name + ' — ' + phases[i].name + '!';
      feed.appendChild(div);
      setTimeout(function() { div.style.opacity = 0; setTimeout(function() { div.remove(); }, 500); }, 3000);

      break; // Only trigger one phase per hit
    }
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
//  REGENERATION — Called each frame from game loop
// ═══════════════════════════════════════════════════════════════════════════════

function updateVillainRegen(d, dt) {
  if (!d.villainId) return;
  if (d.regenRate <= 0) return;
  if (d.hp >= d.maxHp) return;
  if (d.state === 'phase_transition') return; // No regen during transition
  d.hp = Math.min(d.maxHp, d.hp + d.regenRate * dt);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  VILLAIN HP BARS — Floating bars above villain heads, projected to screen
// ═══════════════════════════════════════════════════════════════════════════════

var _villainHPContainer = null;

function ensureVillainHPContainer() {
  if (_villainHPContainer) return _villainHPContainer;
  var c = document.createElement('div');
  c.id = 'villainHPBars';
  c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:8;';
  document.body.appendChild(c);
  _villainHPContainer = c;
  return c;
}

function updateVillainHPBars(camera, demons) {
  var container = ensureVillainHPContainer();

  // Collect current villain IDs to track stale bars
  var activeIds = {};

  for (var i = 0; i < demons.length; i++) {
    var d = demons[i];
    if (!d.villainId || !d.mesh.parent) continue;

    var uid = 'vhp_' + d._uid + '_' + d.villainId;
    activeIds[uid] = true;

    // Project 3D position to screen
    var pos = d.mesh.position.clone();
    pos.y += 2.5 * d.sc; // Above head
    var projected = pos.project(camera);

    // Off-screen check
    if (projected.z > 1 || projected.x < -1 || projected.x > 1 || projected.y < -1 || projected.y > 1) {
      var existing = document.getElementById(uid);
      if (existing) existing.style.display = 'none';
      continue;
    }

    var sx = (projected.x * 0.5 + 0.5) * window.innerWidth;
    var sy = (-projected.y * 0.5 + 0.5) * window.innerHeight;

    // Get or create bar element
    var bar = document.getElementById(uid);
    if (!bar) {
      bar = document.createElement('div');
      bar.id = uid;
      bar.style.cssText = 'position:absolute;text-align:center;transform:translate(-50%,-50%);';
      bar.innerHTML =
        '<div style="font-size:10px;color:#ff6688;text-shadow:0 1px 3px #000;margin-bottom:2px;" class="vhp-name"></div>' +
        '<div style="width:60px;height:5px;background:rgba(30,10,15,0.7);border:1px solid rgba(255,50,80,0.4);border-radius:3px;overflow:hidden;">' +
          '<div class="vhp-fill" style="height:100%;border-radius:3px;transition:width 0.2s;"></div>' +
        '</div>' +
        '<div style="font-size:8px;color:#ff8899;text-shadow:0 1px 2px #000;margin-top:1px;" class="vhp-info"></div>';
      container.appendChild(bar);
    }

    bar.style.display = 'block';
    bar.style.left = sx + 'px';
    bar.style.top = sy + 'px';

    // Update fill
    var pct = Math.max(0, d.hp / d.maxHp * 100);
    var fill = bar.querySelector('.vhp-fill');
    fill.style.width = pct + '%';
    fill.style.background = pct > 50 ? 'linear-gradient(90deg,#cc2244,#ff4466)' :
                            pct > 25 ? 'linear-gradient(90deg,#cc6600,#ff8800)' :
                                       'linear-gradient(90deg,#cc0000,#ff2222)';

    // Name + phase
    var nameEl = bar.querySelector('.vhp-name');
    var phaseName = d.phase > 0 && d.def.phases[d.phase - 1] ? d.def.phases[d.phase - 1].name : '';
    nameEl.textContent = d.def.name + (phaseName ? ' [' + phaseName + ']' : '');

    // Info line — regen indicator
    var info = bar.querySelector('.vhp-info');
    if (d.regenRate > 0 && d.hp < d.maxHp) {
      info.textContent = '+' + d.regenRate.toFixed(1) + ' HP/s';
    } else {
      info.textContent = '';
    }
  }

  // Remove stale bars (from dead villains)
  var children = container.children;
  for (var j = children.length - 1; j >= 0; j--) {
    if (!activeIds[children[j].id]) {
      container.removeChild(children[j]);
    }
  }
}

function cleanupVillainHPBars() {
  if (_villainHPContainer) {
    _villainHPContainer.innerHTML = '';
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
//  DEBUG OVERLAY — Toggled with F3. Shows villain state, cooldowns, traces.
// ═══════════════════════════════════════════════════════════════════════════════

var _villainDebugOn = false;
var _villainDebugCanvas = null;
var _villainDebugCtx2d = null;

function toggleVillainDebug() {
  _villainDebugOn = !_villainDebugOn;
  if (_villainDebugCanvas) {
    _villainDebugCanvas.style.display = _villainDebugOn ? 'block' : 'none';
  }
}

function ensureDebugCanvas() {
  if (_villainDebugCanvas) return;
  var c = document.createElement('canvas');
  c.id = 'villainDebugCanvas';
  c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:11;display:none;';
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  document.body.appendChild(c);
  _villainDebugCanvas = c;
  _villainDebugCtx2d = c.getContext('2d');
  window.addEventListener('resize', function() {
    c.width = window.innerWidth;
    c.height = window.innerHeight;
  });
}

function projectToScreen(pos3d, camera) {
  var v = pos3d.clone().project(camera);
  if (v.z > 1) return null; // Behind camera
  return {
    x: (v.x * 0.5 + 0.5) * _villainDebugCanvas.width,
    y: (-v.y * 0.5 + 0.5) * _villainDebugCanvas.height
  };
}

function renderVillainDebug(camera, demons) {
  if (!VILLAIN_DEBUG && !_villainDebugOn) return;
  ensureDebugCanvas();
  if (!_villainDebugOn) return;

  var c = _villainDebugCtx2d;
  var w = _villainDebugCanvas.width;
  var h = _villainDebugCanvas.height;
  c.clearRect(0, 0, w, h);

  var playerPos = getPlayerPos();

  for (var i = 0; i < demons.length; i++) {
    var d = demons[i];
    if (!d.villainId || !d.mesh.parent) continue;

    // Project villain head position
    var headPos = d.mesh.position.clone();
    headPos.y += 3.0 * d.sc;
    var sp = projectToScreen(headPos, camera);
    if (!sp) continue;

    var x = sp.x;
    var y = sp.y;

    // ── Background panel ──
    c.fillStyle = 'rgba(0,0,0,0.6)';
    c.fillRect(x - 80, y - 10, 160, 110);
    c.strokeStyle = 'rgba(255,50,80,0.5)';
    c.strokeRect(x - 80, y - 10, 160, 110);

    c.font = '11px monospace';
    c.textAlign = 'left';
    var lx = x - 74;
    var ly = y + 6;

    // ── State + phase ──
    var phaseName = d.phase > 0 && d.def.phases[d.phase - 1] ? d.def.phases[d.phase - 1].name : 'Normal';
    c.fillStyle = '#ff8899';
    c.fillText('STATE: ' + d.state, lx, ly);
    ly += 14;
    c.fillStyle = '#ffaa66';
    c.fillText('PHASE: ' + phaseName + ' (' + d.phase + '/' + d.def.phases.length + ')', lx, ly);
    ly += 14;

    // ── HP + regen ──
    c.fillStyle = '#66ff88';
    var hpPct = (d.hp / d.maxHp * 100).toFixed(0);
    c.fillText('HP: ' + Math.ceil(d.hp) + '/' + d.maxHp + ' (' + hpPct + '%)', lx, ly);
    if (d.regenRate > 0 && d.hp < d.maxHp) {
      c.fillStyle = '#44dd66';
      c.fillText(' +' + d.regenRate.toFixed(1) + '/s', lx + 120, ly);
    }
    ly += 14;

    // ── Ability cooldowns ──
    c.fillStyle = '#88bbff';
    c.fillText('ABILITIES:', lx, ly);
    ly += 13;
    for (var j = 0; j < d.def.abilities.length; j++) {
      var ab = d.def.abilities[j];
      var cd = d.abilityCDs[j];
      var ready = cd <= 0;

      // Cooldown bar background
      c.fillStyle = 'rgba(40,40,60,0.8)';
      c.fillRect(lx, ly - 8, 148, 10);

      // Cooldown bar fill
      if (ready) {
        c.fillStyle = 'rgba(50,200,100,0.7)';
        c.fillRect(lx, ly - 8, 148, 10);
      } else {
        var pct2 = (1 - cd / ab.cooldown);
        c.fillStyle = 'rgba(200,100,50,0.7)';
        c.fillRect(lx, ly - 8, 148 * pct2, 10);
      }

      // Label
      c.fillStyle = ready ? '#aaffaa' : '#ffaa88';
      c.font = '9px monospace';
      c.fillText(ab.id + (ready ? ' RDY' : ' ' + cd.toFixed(1) + 's'), lx + 2, ly);
      c.font = '11px monospace';
      ly += 13;
    }

    // ── Target line (villain → player) ──
    var villainScreen = projectToScreen(d.mesh.position.clone().add(new THREE.Vector3(0, 1.0 * d.sc, 0)), camera);
    var playerScreen = projectToScreen(playerPos.clone().add(new THREE.Vector3(0, 1.0, 0)), camera);
    if (villainScreen && playerScreen) {
      c.beginPath();
      c.setLineDash([4, 4]);
      c.strokeStyle = d.state === 'engage' ? 'rgba(255,80,80,0.6)' :
                      d.state === 'ability_telegraph' ? 'rgba(255,200,50,0.8)' :
                      'rgba(100,100,200,0.4)';
      c.lineWidth = 1;
      c.moveTo(villainScreen.x, villainScreen.y);
      c.lineTo(playerScreen.x, playerScreen.y);
      c.stroke();
      c.setLineDash([]);
    }

    // ── State time ──
    c.fillStyle = 'rgba(180,180,220,0.6)';
    c.font = '9px monospace';
    c.fillText('t=' + d.dbg.stateTime.toFixed(1) + 's  last_ab=' + (d.dbg.lastAbility || 'none'), lx, ly + 2);
    c.font = '11px monospace';
  }
}
