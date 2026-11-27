# SENTRA — Personal Intelligence

A personal assistant interface built on the uploaded ULTRON orb source, with **Next.js**, **Three.js**, **MediaPipe** hand tracking, browser voice, and local notes/tasks.

> 🔮 The original holographic orb and gesture-tracking implementation are retained and adapted from the uploaded ULTRON source. SENTRA adds a local memory vault, task list, and basic browser voice commands. **[Read the write-up](https://sagartamang.com/projects/ultron)** or **[the X post](https://x.com/sagar_builds/status/2077277583646101921)**

> 📱 **[Watch the demo on Instagram](https://www.instagram.com/p/DayJ17OTwvx/)**

![ULTRON orb UI](docs/screenshot.png)

https://github.com/user-attachments/assets/91578a83-9a27-44e8-84b0-96defcfd7366

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Controls

### Mouse / touch

| Input | Action |
| --- | --- |
| Drag | Spin the orb |
| Scroll / pinch | Zoom in & out |

### Hand gestures (webcam)

Click **GESTURES OFF** (or press `G`) and allow camera access, then:

| Gesture | Action |
| --- | --- |
| Pinch (thumb + index) one hand and move it | Spin the orb |
| Pinch with **both** hands, spread apart / bring together | Zoom in / out |

### Keyboard

| Key | Action |
| --- | --- |
| `G` | Toggle hand gestures |
| `R` | Reset the view |
| `+` / `−` | Zoom in / out |

## How it works

- **`lib/orbScene.ts`** — the Three.js scene: layered wireframe shells, a spiral
  inner core, floating code-text sprites, orbiting debris, dust particles, scan
  rings, and a bloom + chromatic-aberration post-processing stack.
- **`lib/handTracker.ts`** — MediaPipe HandLandmarker running on the webcam
  feed. Pinch detection with hysteresis: one pinched hand spins the orb, two
  pinched hands zoom by spreading apart or together.
- **`components/JarvisOrb.tsx`** — the HUD and glue between the scene, the
  tracker, and your inputs.

## License

MIT


## SENTRA additions
- Memory vault and task list stored in browser `localStorage`.
- Browser speech recognition and speech synthesis (browser support varies).
- Commands: "remember that ...", "what do you remember?", "what are my tasks?"
- Notes/tasks are local to this browser profile; they do not sync to another device.
- No realtime AI model or Android control is included in this build. Those require a secure backend and an explicitly paired Android companion.

## Run
Requires Node.js 20.9+ and npm:
```bash
npm install
npm run dev
```
Open http://localhost:3000. Use the `GESTURES OFF` button to enable webcam hand tracking. Camera access requires localhost or HTTPS and your permission.

## Attribution
The original orb and hand-tracking files are derived from the ULTRON source provided by the user. The upstream MIT license is retained in `LICENSE`. SENTRA additions are provided alongside the original source.
