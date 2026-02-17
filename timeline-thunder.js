// Zenitsu — Thunder Breathing — forms 0-9
BREATHING_TIMELINES['zenitsu'] = [];

// Form 0: Thunderclap and Flash — ultra-fast dash + slash
// Phases: windup 0-0.15, strike 0.15-0.4, recovery 0.4-1.0
BREATHING_TIMELINES['zenitsu'][0] = {
    keyframes: [
        { t: 0.0,  px: 0,     py: 0,     pz: 0,     rx: 0,     rz: 0,    ry: 0 },
        { t: 0.15, px: 0.08,  py: -0.05, pz: -0.15, rx: 0.1,   rz: -0.6, ry: 0.15 },
        { t: 0.4,  px: -0.17, py: 0.10,  pz: -0.10, rx: -0.1,  rz: 0.8,  ry: -0.25 },
        { t: 1.0,  px: 0,     py: 0,     pz: 0,     rx: 0,     rz: 0,    ry: 0 }
    ],
    events: [
        { t: 0.30, type: 'hit', hitNum: 0 },
        { t: 0.30, type: 'burst', count: 8, spread: 3, life: 0.2, fwd: 1.5 }
    ],
    continuous: { dashSpeed: 22 }
};

// Form 1: Thunderclap: Sixfold — 6 rapid dashes, multi-hit
// Oscillating slashes from angs=[0.5,-0.5,0.7,-0.7,0.4,-0.4]
BREATHING_TIMELINES['zenitsu'][1] = {
    keyframes: [
        { t: 0.0,   px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.083, px: 0.048,  py: 0.04, pz: -0.15, rx: 0.15, rz: 0.40,  ry: 0.10 },
        { t: 0.167, px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.250, px: -0.048, py: 0.04, pz: -0.15, rx: 0.15, rz: -0.40, ry: -0.10 },
        { t: 0.333, px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.417, px: 0.064,  py: 0.04, pz: -0.15, rx: 0.15, rz: 0.56,  ry: 0.14 },
        { t: 0.500, px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.583, px: -0.064, py: 0.04, pz: -0.15, rx: 0.15, rz: -0.56, ry: -0.14 },
        { t: 0.667, px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.750, px: 0.039,  py: 0.04, pz: -0.15, rx: 0.15, rz: 0.32,  ry: 0.08 },
        { t: 0.833, px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.917, px: -0.039, py: 0.04, pz: -0.15, rx: 0.15, rz: -0.32, ry: -0.08 },
        { t: 1.0,   px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 }
    ],
    events: [
        { t: 0.08, type: 'hit', hitNum: 0 },
        { t: 0.25, type: 'hit', hitNum: 1 },
        { t: 0.42, type: 'hit', hitNum: 2 },
        { t: 0.58, type: 'hit', hitNum: 3 },
        { t: 0.75, type: 'hit', hitNum: 4 },
        { t: 0.92, type: 'hit', hitNum: 5 }
    ],
    continuous: { dashSpeed: 20 }
};

// Form 2: Thunderclap: Eightfold — 8 rapid dashes, multi-hit
// Oscillating slashes from angs=[0.4,-0.6,0.8,-0.4,0.5,-0.8,0.6,-0.5]
BREATHING_TIMELINES['zenitsu'][2] = {
    keyframes: [
        { t: 0.0,    px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.0625, px: 0.047,  py: 0.05, pz: -0.14, rx: 0.12, rz: 0.28,  ry: 0.10 },
        { t: 0.125,  px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.1875, px: -0.067, py: 0.05, pz: -0.14, rx: 0.12, rz: -0.42, ry: -0.15 },
        { t: 0.250,  px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.3125, px: 0.086,  py: 0.05, pz: -0.14, rx: 0.12, rz: 0.56,  ry: 0.20 },
        { t: 0.375,  px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.4375, px: -0.047, py: 0.05, pz: -0.14, rx: 0.12, rz: -0.28, ry: -0.10 },
        { t: 0.500,  px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.5625, px: 0.058,  py: 0.05, pz: -0.14, rx: 0.12, rz: 0.35,  ry: 0.125 },
        { t: 0.625,  px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.6875, px: -0.086, py: 0.05, pz: -0.14, rx: 0.12, rz: -0.56, ry: -0.20 },
        { t: 0.750,  px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.8125, px: 0.067,  py: 0.05, pz: -0.14, rx: 0.12, rz: 0.42,  ry: 0.15 },
        { t: 0.875,  px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.9375, px: -0.058, py: 0.05, pz: -0.14, rx: 0.12, rz: -0.35, ry: -0.125 },
        { t: 1.0,    px: 0,      py: 0,    pz: 0,     rx: 0,    rz: 0,     ry: 0 }
    ],
    events: [
        { t: 0.0625, type: 'hit', hitNum: 0 },
        { t: 0.1875, type: 'hit', hitNum: 1 },
        { t: 0.3125, type: 'hit', hitNum: 2 },
        { t: 0.4375, type: 'hit', hitNum: 3 },
        { t: 0.5625, type: 'hit', hitNum: 4 },
        { t: 0.6875, type: 'hit', hitNum: 5 },
        { t: 0.8125, type: 'hit', hitNum: 6 },
        { t: 0.9375, type: 'hit', hitNum: 7 }
    ],
    continuous: { dashSpeed: 20 }
};

// Form 3: Thunderclap: Godspeed — extreme speed, single devastating hit
// Phases: windup 0-0.1, strike 0.1-0.3, recovery 0.3-1.0
BREATHING_TIMELINES['zenitsu'][3] = {
    keyframes: [
        { t: 0.0, px: 0,     py: 0,     pz: 0,     rx: 0,     rz: 0,    ry: 0 },
        { t: 0.1, px: 0.10,  py: -0.06, pz: -0.20, rx: 0.12,  rz: -0.8, ry: 0.20 },
        { t: 0.3, px: -0.20, py: 0.12,  pz: -0.10, rx: -0.13, rz: 1.0,  ry: -0.30 },
        { t: 1.0, px: 0,     py: 0,     pz: 0,     rx: 0,     rz: 0,    ry: 0 }
    ],
    events: [
        { t: 0.22, type: 'hit', hitNum: 0 },
        { t: 0.22, type: 'burst', count: 15, spread: 5, life: 0.3, fwd: 2 },
        { t: 0.22, type: 'aura', radius: 1.0, dur: 0.4, fwd: 2 }
    ],
    continuous: { dashSpeed: 28 }
};

// Form 4: Rice Spirit — upward slash arc
// Phases: windup 0-0.25, upward slash 0.25-0.6, recovery 0.6-1.0
BREATHING_TIMELINES['zenitsu'][4] = {
    keyframes: [
        { t: 0.0,  px: 0,     py: 0,     pz: 0,     rx: 0,     rz: 0,    ry: 0 },
        { t: 0.25, px: 0.08,  py: -0.12, pz: -0.05, rx: 0.35,  rz: -0.2, ry: 0 },
        { t: 0.6,  px: -0.02, py: 0.23,  pz: -0.13, rx: -0.65, rz: 0.4,  ry: 0 },
        { t: 1.0,  px: 0,     py: 0,     pz: 0,     rx: 0,     rz: 0,    ry: 0 }
    ],
    events: [
        { t: 0.48, type: 'hit', hitNum: 0 }
    ],
    continuous: null
};

// Form 5: Thunder Swarm — 5 multi-directional AOE hits
// Oscillating from angs=[0.6,-0.8,0,-0.6,0.8], hts=[0.08,-0.04,0.1,-0.06,0.12]
BREATHING_TIMELINES['zenitsu'][5] = {
    keyframes: [
        { t: 0.0,  px: 0,      py: 0,     pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.10, px: 0.079,  py: 0.08,  pz: -0.10, rx: 0.20, rz: 0.60,  ry: 0.18 },
        { t: 0.20, px: 0,      py: 0,     pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.30, px: -0.100, py: -0.04, pz: -0.10, rx: 0.20, rz: -0.80, ry: -0.24 },
        { t: 0.40, px: 0,      py: 0,     pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.50, px: 0,      py: 0.10,  pz: -0.10, rx: 0.20, rz: 0,     ry: 0 },
        { t: 0.60, px: 0,      py: 0,     pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.70, px: -0.079, py: -0.06, pz: -0.10, rx: 0.20, rz: -0.60, ry: -0.18 },
        { t: 0.80, px: 0,      py: 0,     pz: 0,     rx: 0,    rz: 0,     ry: 0 },
        { t: 0.90, px: 0.100,  py: 0.12,  pz: -0.10, rx: 0.20, rz: 0.80,  ry: 0.24 },
        { t: 1.0,  px: 0,      py: 0,     pz: 0,     rx: 0,    rz: 0,     ry: 0 }
    ],
    events: [
        { t: 0.10, type: 'hit', hitNum: 0 },
        { t: 0.30, type: 'hit', hitNum: 1 },
        { t: 0.50, type: 'hit', hitNum: 2 },
        { t: 0.70, type: 'hit', hitNum: 3 },
        { t: 0.90, type: 'hit', hitNum: 4 }
    ],
    continuous: null
};

// Form 6: Distant Thunder — ranged forward slash, burst on hit
// Phases: windup 0-0.2, strike 0.2-0.5, recovery 0.5-1.0
BREATHING_TIMELINES['zenitsu'][6] = {
    keyframes: [
        { t: 0.0, px: 0,     py: 0,     pz: 0,     rx: 0,    rz: 0,    ry: 0 },
        { t: 0.2, px: -0.08, py: 0.06,  pz: 0.05,  rx: -0.2, rz: -0.4, ry: 0 },
        { t: 0.5, px: 0.12,  py: -0.04, pz: -0.15, rx: 0.3,  rz: 0.6,  ry: 0 },
        { t: 1.0, px: 0,     py: 0,     pz: 0,     rx: 0,    rz: 0,    ry: 0 }
    ],
    events: [
        { t: 0.38, type: 'hit', hitNum: 0 },
        { t: 0.38, type: 'burst', count: 10, spread: 4, life: 0.35, fwd: 3 }
    ],
    continuous: null
};

// Form 7: Heat Lightning — downward slash, burst on hit
// Phases: windup 0-0.25, strike 0.25-0.55, recovery 0.55-1.0
BREATHING_TIMELINES['zenitsu'][7] = {
    keyframes: [
        { t: 0.0,  px: 0, py: 0,     pz: 0,     rx: 0,    rz: 0, ry: 0 },
        { t: 0.25, px: 0, py: 0.18,  pz: 0.04,  rx: -0.5, rz: 0, ry: 0 },
        { t: 0.55, px: 0, py: -0.17, pz: -0.08, rx: 0.6,  rz: 0, ry: 0 },
        { t: 1.0,  px: 0, py: 0,     pz: 0,     rx: 0,    rz: 0, ry: 0 }
    ],
    events: [
        { t: 0.46, type: 'hit', hitNum: 0 },
        { t: 0.46, type: 'burst', count: 8, spread: 3, life: 0.3, fwd: 1.5 }
    ],
    continuous: null
};

// Form 8: Rumble and Flash — wide sweep AOE, single hit with burst+aura
// Continuous sweep: x from -0.12 to 0.18, y/z sine envelope, ry/rz linear
BREATHING_TIMELINES['zenitsu'][8] = {
    keyframes: [
        { t: 0.0, px: -0.12, py: 0,     pz: 0,     rx: 0,    rz: -0.60, ry: -0.30 },
        { t: 0.3, px: -0.03, py: 0.055, pz: -0.09, rx: 0.14, rz: -0.24, ry: -0.12 },
        { t: 0.5, px: 0.03,  py: 0.06,  pz: -0.10, rx: 0.15, rz: 0,     ry: 0 },
        { t: 0.7, px: 0.09,  py: 0.055, pz: -0.09, rx: 0.14, rz: 0.24,  ry: 0.12 },
        { t: 1.0, px: 0.18,  py: 0,     pz: 0,     rx: 0,    rz: 0.60,  ry: 0.30 }
    ],
    events: [
        { t: 0.50, type: 'hit', hitNum: 0 },
        { t: 0.50, type: 'burst', count: 10, spread: 5, life: 0.3, fwd: 0 },
        { t: 0.50, type: 'aura', radius: 1.5, dur: 0.5, fwd: 0 }
    ],
    continuous: null
};

// Form 9: Honoikazuchi no Kami — ultimate fire-thunder slash
// Phases: windup 0-0.3, strike 0.3-0.6, recovery 0.6-1.0
BREATHING_TIMELINES['zenitsu'][9] = {
    keyframes: [
        { t: 0.0, px: 0,     py: 0,     pz: 0,     rx: 0,    rz: 0,    ry: 0 },
        { t: 0.3, px: 0.10,  py: 0.15,  pz: -0.08, rx: -0.4, rz: -0.5, ry: 0.15 },
        { t: 0.6, px: -0.25, py: -0.10, pz: -0.18, rx: 0.8,  rz: 1.1,  ry: -0.30 },
        { t: 1.0, px: 0,     py: 0,     pz: 0,     rx: 0,    rz: 0,    ry: 0 }
    ],
    events: [
        { t: 0.48, type: 'hit', hitNum: 0 },
        { t: 0.48, type: 'burst', count: 20, spread: 6, life: 0.5, fwd: 2 },
        { t: 0.48, type: 'aura', radius: 2.0, dur: 0.7, fwd: 2 }
    ],
    continuous: { dashSpeed: 24 }
};
