"use strict";

// ═══════════════════════════════════════════════════════════════════════════════
//  BREATHING TIMELINE — Data-driven attack layer for Demon Slayer 3D
//  Sits on top of existing animateForms system. Enable via BREATHING_ENABLED.
// ═══════════════════════════════════════════════════════════════════════════════

const BREATHING_ENABLED = true;   // true = data-driven timeline active
const BREATHING_DEBUG = false;    // true = console.log event timings + hit windows

// ═══════════════════════════════════════════════════════════════════════════════
//  lerpKeyframes(keyframes, t)
//  Smoothstep interpolation across a normalized 0-1 keyframe array.
//  Each keyframe: { t, px, py, pz, rx, rz, ry }
// ═══════════════════════════════════════════════════════════════════════════════

function lerpKeyframes(keyframes, t) {
    if (!keyframes || keyframes.length === 0) {
        return { px: 0, py: 0, pz: 0, rx: 0, rz: 0, ry: 0 };
    }

    // Clamp t
    if (t <= keyframes[0].t) return {
        px: keyframes[0].px, py: keyframes[0].py, pz: keyframes[0].pz,
        rx: keyframes[0].rx, rz: keyframes[0].rz, ry: keyframes[0].ry
    };
    if (t >= keyframes[keyframes.length - 1].t) {
        var last = keyframes[keyframes.length - 1];
        return { px: last.px, py: last.py, pz: last.pz, rx: last.rx, rz: last.rz, ry: last.ry };
    }

    // Find bracketing pair
    var a = keyframes[0], b = keyframes[1];
    for (var i = 0; i < keyframes.length - 1; i++) {
        if (t >= keyframes[i].t && t <= keyframes[i + 1].t) {
            a = keyframes[i];
            b = keyframes[i + 1];
            break;
        }
    }

    // Smoothstep
    var u = (t - a.t) / (b.t - a.t);
    var s = u * u * (3 - 2 * u);

    return {
        px: a.px + (b.px - a.px) * s,
        py: a.py + (b.py - a.py) * s,
        pz: a.pz + (b.pz - a.pz) * s,
        rx: a.rx + (b.rx - a.rx) * s,
        rz: a.rz + (b.rz - a.rz) * s,
        ry: a.ry + (b.ry - a.ry) * s
    };
}

// ═══════════════════════════════════════════════════════════════════════════════
//  executeTimeline(timeline, t, arm, bp, brx, brz, atk, ctx)
//  Main dispatcher. Mirrors animateForms(f, t, arm, bp, brx, brz, atk, ctx).
// ═══════════════════════════════════════════════════════════════════════════════

function executeTimeline(timeline, t, arm, bp, brx, brz, atk, ctx) {
    if (!timeline) return;

    // ── (a) Arm animation via keyframes ─────────────────────────────────────
    if (timeline.keyframes) {
        var k = lerpKeyframes(timeline.keyframes, t);
        arm.position.set(bp.x + k.px, bp.y + k.py, bp.z + k.pz);
        arm.rotation.x = brx + k.rx;
        arm.rotation.z = brz + k.rz;
        arm.rotation.y = k.ry;
    }

    // ── (b) One-shot events (deduped via atk.hitFrames) ─────────────────────
    if (timeline.events) {
        if (!atk.hitFrames) atk.hitFrames = [];

        for (var i = 0; i < timeline.events.length; i++) {
            var ev = timeline.events[i];
            var key = ev.type + '_' + ev.t;

            // Debug: log when near a hit window
            if (BREATHING_DEBUG && ev.type === 'hit' && Math.abs(t - ev.t) < 0.02) {
                console.log('[BREATHING] Hit window active — event t=' + ev.t + ', current t=' + t.toFixed(4));
            }

            if (t >= ev.t && atk.hitFrames.indexOf(key) === -1) {
                atk.hitFrames.push(key);

                if (BREATHING_DEBUG) {
                    console.log('[BREATHING] Event fired: ' + ev.type + ' at t=' + ev.t + ' (actual t=' + t.toFixed(4) + ')');
                }

                if (ev.type === 'hit') {
                    ctx.checkHits(atk.form, ev.hitNum || 0);

                } else if (ev.type === 'burst') {
                    var pos = ctx.gp().add(ctx.gd().multiplyScalar(ev.fwd || 2));
                    ctx.spawnBurst(pos, ev.count || 8, ev.spread || 3, ev.life || 0.3);

                } else if (ev.type === 'aura') {
                    var pos = ctx.gp().add(ctx.gd().multiplyScalar(ev.fwd || 2));
                    ctx.spawnAura(pos, ev.radius || 1, ev.dur || 0.5);

                } else if (ev.type === 'impulse') {
                    pitchObj.rotation.x -= (ev.strength || 0.04);
                }
            }
        }
    }

    // ── (c) Continuous effects (per frame) ──────────────────────────────────
    if (timeline.continuous) {
        var c = timeline.continuous;

        if (c.dashSpeed !== undefined) {
            ctx.dashSpeed = c.dashSpeed;
        }

        if (c.jumpBoost !== undefined) {
            ctx.jumpBoost = c.jumpBoost;
        }

        if (c.damageReduction !== undefined && c.damageReduction > 0) {
            ctx.deadCalmActive = true;
        }

        if (c.pullEnemies) {
            var playerPos = ctx.gp();
            var radius = c.pullEnemies.radius;
            var force = c.pullEnemies.force;
            var dt = ctx.dt;

            for (var j = 0; j < ctx.demons.length; j++) {
                var demon = ctx.demons[j];
                var dPos = demon.position || demon.mesh.position;
                var dx = playerPos.x - dPos.x;
                var dy = playerPos.y - dPos.y;
                var dz = playerPos.z - dPos.z;
                var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist > 0 && dist < radius) {
                    var pull = force * dt / dist;
                    dPos.x += dx * pull;
                    dPos.y += dy * pull;
                    dPos.z += dz * pull;
                }
            }
        }
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
//  BREATHING_TIMELINES — Character / style timeline data
// ═══════════════════════════════════════════════════════════════════════════════

var BREATHING_TIMELINES = {};

// ── Tanjiro — Water Breathing ───────────────────────────────────────────────
BREATHING_TIMELINES['tanjiro-water'] = [];

// Form 0: Water Surface Slash
BREATHING_TIMELINES['tanjiro-water'][0] = {
    keyframes: [
        // Rest
        { t: 0.0,  px: 0,     py: 0,     pz: 0,     rx: 0,     rz: 0,    ry: 0    },
        // Windup peak — arm high-right, blade back
        { t: 0.25, px: 0.18,  py: 0.15,  pz: 0.06,  rx: -0.5,  rz: -0.7, ry: 0.35 },
        // Slash end — arm low-left, blade swept through
        { t: 0.5,  px: -0.30, py: -0.23, pz: -0.12, rx: 0.9,   rz: 1.3,  ry: -0.45},
        // Recovery (back to rest)
        { t: 1.0,  px: 0,     py: 0,     pz: 0,     rx: 0,     rz: 0,    ry: 0    }
    ],
    events: [
        { t: 0.4, type: 'hit',     hitNum: 0 },
        { t: 0.4, type: 'burst',   count: 12, spread: 4, life: 0.4, fwd: 2 },
        { t: 0.4, type: 'impulse', strength: 0.03 }
    ],
    continuous: null
};
