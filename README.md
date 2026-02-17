# Demon Slayer — First Person 3D

A first-person 3D action game built entirely in the browser with **Three.js**. Fight waves of demons in a Japanese garden using breathing techniques from the Demon Slayer universe.

No build tools, no bundler, no framework — just raw HTML, JavaScript, and vibes.

---

## How to Play

Open `demon-slayer.html` in any modern browser. That's it.

### Controls

| Key | Action |
|-----|--------|
| **WASD** | Move |
| **Mouse** | Look around |
| **LMB** | Attack (current form) |
| **1–0** | Select breathing form (1 = Form 1, 0 = Form 10) |
| **Shift** | Sprint |
| **Space** | Jump |
| **ESC** | Return to character select |

---

## Characters

Pick your slayer at the character select screen. Each has **10 unique breathing forms** with distinct animations, damage, range, and special mechanics.

### Tanjiro Kamado — Water Breathing
Fluid, balanced techniques. Includes the mercy kill **Blessed Rain After the Drought** (instant kill on low-HP demons) and the ever-scaling **Constant Flux**.

### Tanjiro Kamado — Hinokami Kagura (Sun Breathing)
The origin of all breathing styles. High damage, fire VFX. **Solar Heat Haze** gives a burst dash, **Fire Wheel** launches you airborne.

### Giyu Tomioka — Water Breathing + Dead Calm
The Water Hashira. Shares Water forms 1–9 with Tanjiro, but Form 10 is the legendary **Dead Calm** — a defensive stance that reduces incoming damage and auto-counters nearby demons.

### Zenitsu Agatsuma — Thunder Breathing
Pure speed. **Thunderclap and Flash** and its Sixfold/Eightfold/Godspeed variants give massive dash speed during attacks. **Honoikazuchi no Kami** is the ultimate lightning strike.

### Namito Uzushima — Wave Breathing *(Original Character)*
Ocean-inspired techniques with pulling/pushing mechanics. **Maelstrom** creates a vortex that drags enemies in, **Tsunami** is a massive forward AOE, and **Eternal Tide** is a relentless sustained assault.

---

## Enemies

**Standard Demons** spawn in waves with scaling HP and damage. They chase aggressively and attack in melee range.

**Oni Brute** (boss) — appears every 3rd wave starting from Wave 3. A massive demon with 200 HP, health regeneration, and three abilities:
- **Ground Slam** — telegraphed AOE stomp
- **Dark Claw Swipe** — close-range heavy melee
- **Shadow Bolt** — ranged dark projectile

---

## The World

A procedurally arranged Japanese garden at night:
- 55 cherry blossom trees with falling petals
- Bamboo groves
- Stone lanterns lining a winding path
- A torii gate at the center
- Scattered moss-covered rocks
- 50 drifting fireflies
- Rolling terrain with height variation

---

## Project Structure

```
demon-slayer.html              Main game — engine, rendering, HUD, input, game loop
demon-slayer-characters.js     5 playable characters, 50 breathing form animations
demon-slayer-villains.js       Villain NPC system (Oni Brute boss + ability framework)
breathing-timeline.js          Data-driven keyframe interpolation for attack animations
timeline-sun.js                Keyframe data for Sun Breathing forms
timeline-thunder.js            Keyframe data for Thunder Breathing forms
```

---

## Technical Details

- **Three.js r128** loaded via CDN — no local dependencies
- Two-pass viewmodel rendering: world scene renders first, then arms/katana overlay with `clearDepth()` so the weapon never clips through geometry
- Pointer Lock API for FPS mouse look
- All character models are built procedurally from Three.js primitives (no external 3D assets)
- Particle VFX system with per-character color theming
- Demon AI state machine: chase → melee → patrol with collision avoidance
- Wave spawning system with guard flags to prevent cascade bugs

---

## Credits

Made by **Seoyun** with assistance from Claude.

Demon Slayer characters and breathing techniques are from *Kimetsu no Yaiba* by Koyoharu Gotouge.
