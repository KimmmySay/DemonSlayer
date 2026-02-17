// Tanjiro Sun Breathing (Hinokami Kagura) — forms 0-9
BREATHING_TIMELINES['tanjiro-sun'] = [];

// Form 0: Dance (Enbu) — powerful vertical downward slash
// Phases: windup 0-0.25, strike 0.25-0.55, recovery 0.55-1.0
BREATHING_TIMELINES['tanjiro-sun'][0] = {
    keyframes: [
        { t: 0.0,  px: 0,     py: 0,     pz: 0,     rx: 0,    rz: 0, ry: 0 },
        { t: 0.25, px: 0,     py: 0.2,   pz: 0.05,  rx: -0.6, rz: 0, ry: 0 },
        { t: 0.55, px: 0,     py: -0.2,  pz: -0.1,  rx: 0.8,  rz: 0, ry: 0 },
        { t: 1.0,  px: 0,     py: 0,     pz: 0,     rx: 0,    rz: 0, ry: 0 }
    ],
    events: [
        { t: 0.40, type: 'hit', hitNum: 0 },
        { t: 0.40, type: 'burst', count: 10, spread: 4, life: 0.4, fwd: 2 }
    ],
    continuous: null
};

// Form 1: Clear Blue Sky — 360 degree spin
// Continuous spin: spin = t * PI * 2
BREATHING_TIMELINES['tanjiro-sun'][1] = {
    keyframes: [
        { t: 0.0,   px: 0,      py: 0.12,  pz: -0.08, rx: 0,     rz: 0,      ry: 0 },
        { t: 0.125, px: 0.138,  py: 0.155, pz: -0.08, rx: 0.785, rz: 0.255,  ry: 0.340 },
        { t: 0.25,  px: 0.15,   py: 0.20,  pz: -0.08, rx: 1.571, rz: 0,      ry: 0.4 },
        { t: 0.375, px: 0.092,  py: 0.195, pz: -0.08, rx: 2.356, rz: -0.255, ry: 0.277 },
        { t: 0.5,   px: 0,      py: 0.20,  pz: -0.08, rx: 3.142, rz: -0.3,   ry: 0 },
        { t: 0.625, px: -0.092, py: 0.175, pz: -0.08, rx: 3.927, rz: -0.255, ry: -0.277 },
        { t: 0.75,  px: -0.15,  py: 0.12,  pz: -0.08, rx: 4.712, rz: 0,      ry: -0.4 },
        { t: 0.875, px: -0.092, py: 0.075, pz: -0.08, rx: 5.498, rz: 0.255,  ry: -0.277 },
        { t: 1.0,   px: 0,      py: 0.12,  pz: -0.08, rx: 6.283, rz: 0.3,    ry: 0 }
    ],
    events: [
        { t: 0.50, type: 'hit', hitNum: 0 },
        { t: 0.50, type: 'burst', count: 2, spread: 3, life: 0.25, fwd: 0 }
    ],
    continuous: null
};

// Form 2: Raging Sun — two rapid horizontal slashes
// Phase 1: 0-0.45 (sine envelope), Phase 2: 0.45-1.0 (sine envelope)
BREATHING_TIMELINES['tanjiro-sun'][2] = {
    keyframes: [
        { t: 0.0,   px: 0,     py: 0,    pz: 0,    rx: 0,    rz: 0,    ry: 0 },
        { t: 0.225, px: 0.18,  py: 0.06, pz: -0.1, rx: 0.12, rz: -0.9, ry: -0.3 },
        { t: 0.45,  px: 0,     py: 0,    pz: 0,    rx: 0,    rz: 0,    ry: 0 },
        { t: 0.725, px: -0.18, py: 0.06, pz: -0.1, rx: 0.12, rz: 0.9,  ry: 0.3 },
        { t: 1.0,   px: 0,     py: 0,    pz: 0,    rx: 0,    rz: 0,    ry: 0 }
    ],
    events: [
        { t: 0.20, type: 'hit', hitNum: 0 },
        { t: 0.64, type: 'hit', hitNum: 1 }
    ],
    continuous: null
};

// Form 3: Burning Bones, Summer Sun — powerful downward
// Phases: windup 0-0.3, strike 0.3-0.6, recovery 0.6-1.0
BREATHING_TIMELINES['tanjiro-sun'][3] = {
    keyframes: [
        { t: 0.0, px: 0,     py: 0,     pz: 0,    rx: 0,    rz: 0,    ry: 0 },
        { t: 0.3, px: -0.05, py: 0.22,  pz: 0.04, rx: -0.7, rz: 0.15, ry: 0 },
        { t: 0.6, px: -0.05, py: -0.23, pz: -0.1, rx: 0.8,  rz: 0.05, ry: 0 },
        { t: 1.0, px: 0,     py: 0,     pz: 0,    rx: 0,    rz: 0,    ry: 0 }
    ],
    events: [
        { t: 0.51, type: 'hit', hitNum: 0 },
        { t: 0.51, type: 'burst', count: 15, spread: 5, life: 0.5, fwd: 2 },
        { t: 0.51, type: 'aura', radius: 1.2, dur: 0.5, fwd: 2 }
    ],
    continuous: null
};

// Form 4: Setting Sun Transformation — upward sweeping arc
// Phases: windup 0-0.3, upward sweep 0.3-0.65, recovery 0.65-1.0
BREATHING_TIMELINES['tanjiro-sun'][4] = {
    keyframes: [
        { t: 0.0,  px: 0,     py: 0,     pz: 0,     rx: 0,    rz: 0,    ry: 0 },
        { t: 0.3,  px: 0.1,   py: -0.15, pz: -0.05, rx: 0.4,  rz: -0.3, ry: 0 },
        { t: 0.65, px: -0.05, py: 0.3,   pz: -0.15, rx: -0.8, rz: 0.5,  ry: 0 },
        { t: 1.0,  px: 0,     py: 0,     pz: 0,     rx: 0,    rz: 0,    ry: 0 }
    ],
    events: [
        { t: 0.44, type: 'hit', hitNum: 0 }
    ],
    continuous: null
};

// Form 5: Solar Heat Haze — rushing thrust (dash form)
// Phases: windup 0-0.2, thrust 0.2-0.5, recovery 0.5-1.0
BREATHING_TIMELINES['tanjiro-sun'][5] = {
    keyframes: [
        { t: 0.0, px: 0,     py: 0,    pz: 0,     rx: 0,    rz: 0,    ry: 0 },
        { t: 0.2, px: 0,     py: 0,    pz: 0.12,  rx: 0.35, rz: 0,    ry: 0 },
        { t: 0.5, px: -0.04, py: 0.06, pz: -0.18, rx: 0.2,  rz: 0.12, ry: 0 },
        { t: 1.0, px: 0,     py: 0,    pz: 0,     rx: 0,    rz: 0,    ry: 0 }
    ],
    events: [
        { t: 0.35, type: 'hit', hitNum: 0 },
        { t: 0.35, type: 'aura', radius: 0.4, dur: 0.3, fwd: 2 }
    ],
    continuous: { dashSpeed: 20 }
};

// Form 6: Beneficent Radiance — wide upward sweep AOE
// Continuous sine envelope: e = sin(t * PI), linear x/ry
BREATHING_TIMELINES['tanjiro-sun'][6] = {
    keyframes: [
        { t: 0.0, px: -0.1,  py: -0.1,  pz: 0,      rx: 0,     rz: 0,    ry: -0.4 },
        { t: 0.2, px: -0.05, py: 0.078, pz: -0.049, rx: -0.49, rz: 0.37, ry: -0.24 },
        { t: 0.4, px: 0,     py: 0.19,  pz: -0.074, rx: -0.75, rz: 0.56, ry: -0.08 },
        { t: 0.5, px: 0.025, py: 0.2,   pz: -0.08,  rx: -0.8,  rz: 0.6,  ry: 0 },
        { t: 0.6, px: 0.05,  py: 0.19,  pz: -0.074, rx: -0.75, rz: 0.56, ry: 0.08 },
        { t: 0.8, px: 0.1,   py: 0.078, pz: -0.049, rx: -0.49, rz: 0.37, ry: 0.24 },
        { t: 1.0, px: 0.15,  py: -0.1,  pz: 0,      rx: 0,     rz: 0,    ry: 0.4 }
    ],
    events: [
        { t: 0.50, type: 'hit', hitNum: 0 },
        { t: 0.50, type: 'burst', count: 8, spread: 4, life: 0.35, fwd: 0 }
    ],
    continuous: null
};

// Form 7: Sunflower Thrust — fast stab
// Phases: windup 0-0.2, thrust 0.2-0.55, recovery 0.55-1.0
BREATHING_TIMELINES['tanjiro-sun'][7] = {
    keyframes: [
        { t: 0.0,  px: 0,    py: 0,     pz: 0,    rx: 0,    rz: 0,    ry: 0 },
        { t: 0.2,  px: 0.05, py: -0.03, pz: 0.08, rx: 0.25, rz: -0.1, ry: 0 },
        { t: 0.55, px: 0.05, py: -0.03, pz: -0.2, rx: 0.35, rz: -0.1, ry: 0 },
        { t: 1.0,  px: 0,    py: 0,     pz: 0,    rx: 0,    rz: 0,    ry: 0 }
    ],
    events: [
        { t: 0.34, type: 'hit', hitNum: 0 }
    ],
    continuous: null
};

// Form 8: Dragon Sun Halo Head Dance — multi-slash circle
// 4 sub-hits with sine envelopes, spin = t * PI * 3
BREATHING_TIMELINES['tanjiro-sun'][8] = {
    keyframes: [
        { t: 0.0,   px: 0,      py: 0.05, pz: 0,     rx: 0,     rz: 0,      ry: 0 },
        { t: 0.125, px: 0.112,  py: 0.13, pz: -0.08, rx: 0.471, rz: 0.143,  ry: 0.277 },
        { t: 0.25,  px: 0,      py: 0.05, pz: 0,     rx: 0.942, rz: 0,      ry: 0 },
        { t: 0.375, px: -0.112, py: 0.13, pz: -0.08, rx: 1.414, rz: -0.143, ry: -0.277 },
        { t: 0.5,   px: 0,      py: 0.05, pz: 0,     rx: 1.885, rz: 0,      ry: 0 },
        { t: 0.625, px: 0.112,  py: 0.13, pz: -0.08, rx: 2.356, rz: 0.143,  ry: 0.277 },
        { t: 0.75,  px: 0,      py: 0.05, pz: 0,     rx: 2.827, rz: 0,      ry: 0 },
        { t: 0.875, px: -0.112, py: 0.13, pz: -0.08, rx: 3.299, rz: -0.143, ry: -0.277 },
        { t: 1.0,   px: 0,      py: 0.05, pz: 0,     rx: 3.770, rz: 0,      ry: 0 }
    ],
    events: [
        { t: 0.10, type: 'hit', hitNum: 0 },
        { t: 0.35, type: 'hit', hitNum: 1 },
        { t: 0.60, type: 'hit', hitNum: 2 },
        { t: 0.85, type: 'hit', hitNum: 3 },
        { t: 0.50, type: 'burst', count: 2, spread: 2, life: 0.2, fwd: 0 }
    ],
    continuous: null
};

// Form 9: Fire Wheel — spinning fire wheel AOE
// Continuous spin: spin = t * PI * 2
BREATHING_TIMELINES['tanjiro-sun'][9] = {
    keyframes: [
        { t: 0.0,   px: 0,      py: 0.12,  pz: -0.1, rx: 0,     rz: 0,      ry: 0 },
        { t: 0.125, px: 0.166,  py: 0.167, pz: -0.1, rx: 0.707, rz: 0.426,  ry: 0.298 },
        { t: 0.25,  px: 0.18,   py: 0.24,  pz: -0.1, rx: 1.414, rz: 0,      ry: 0.35 },
        { t: 0.375, px: 0.110,  py: 0.227, pz: -0.1, rx: 2.121, rz: -0.426, ry: 0.242 },
        { t: 0.5,   px: 0,      py: 0.24,  pz: -0.1, rx: 2.827, rz: -0.5,   ry: 0 },
        { t: 0.625, px: -0.110, py: 0.207, pz: -0.1, rx: 3.534, rz: -0.426, ry: -0.242 },
        { t: 0.75,  px: -0.18,  py: 0.12,  pz: -0.1, rx: 4.241, rz: 0,      ry: -0.35 },
        { t: 0.875, px: -0.110, py: 0.053, pz: -0.1, rx: 4.948, rz: 0.426,  ry: -0.242 },
        { t: 1.0,   px: 0,      py: 0.12,  pz: -0.1, rx: 5.655, rz: 0.5,    ry: 0 }
    ],
    events: [
        { t: 0.50, type: 'hit', hitNum: 0 },
        { t: 0.50, type: 'burst', count: 3, spread: 3, life: 0.3, fwd: 0 }
    ],
    continuous: { jumpBoost: 8 }
};
