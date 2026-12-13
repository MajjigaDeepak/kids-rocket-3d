# AstroKids 3D — Kids Rocket Builder & Solar System Explorer 🚀

An interactive 3D space game for kids, built with [Three.js](https://threejs.org/) and [Vite](https://vitejs.dev/). Build your own rocket, launch from Earth, fly through the solar system, land on planets, drive a rover, collect samples, answer planet quizzes — and talk to a voice co-pilot along the way.

Built by Deepak Majjiga as a first hands-on project with Google Antigravity — and as the start of something bigger: **gamified educational content that helps his 6-year-old son Geetansh, and kids that age everywhere, fall in love with space and science by playing.**

## Features

- **Rocket builder** — 4 rocket varieties (Star Scout, Rover Lander, Speedster, Cruiser), swappable nose cone, body tank, fins and engine, paint colors, and an animated assembly sequence
- **Solar system explorer** — fly between the Sun, Moon and planets, with a Solar System Passport tracking visited worlds (1 / 9)
- **Planet discovery cards** — kid-friendly facts, atmosphere info, "what makes it unique," read-aloud narration, and a quiz per planet
- **Rover mode** — land and drive a land rover on the surface (arrow keys + Space turbo), collect 5 samples, dock back into your rocket
- **Voice co-pilot** — ask by mic or tap a command: "I want to go to Mars", "What's in Mars?", "Supersonic boost", "Deploy rover"
- **Mission control** — pick a destination and see the real distance and rocket travel time, plus a supersonic boost launch
- **Orbital space station** — dock, swap rocket variety, and undock for the next mission
- **Flight HUD** — mission, atmosphere layer, speed, heat status, and camera lenses (press C)

## Play locally

```bash
git clone https://github.com/MajjigaDeepak/kids-rocket-3d.git
cd kids-rocket-3d
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173/).

Production build:

```bash
npm run build
npm run preview
```

## Controls

- Mouse / touch: orbit and interact with panels
- Arrow keys: steer in flight, drive the rover on a planet
- Space: turbo (rover)
- L / Enter: land on a nearby planet
- B: bring the rover back into the rocket
- C: cycle camera lenses

## Tech

- Three.js for 3D rendering
- Vite for dev server and build
- Vanilla JavaScript modules: `rocketBuilder.js`, `solarSystem.js`, `roverMode.js`, `voiceCopilot.js`, `earthAtlas.js`, `main.js`
- Web Speech APIs for voice narration and co-pilot commands (best in Chrome)

## Contributing 🤝

This project is meant to grow with the community — parents, teachers, developers, designers, and space fans are all welcome. If it helps even one kid look up at the night sky with curiosity, it has done its job.

**Ways to contribute:**

1. **Play it with a kid** and open an issue with what delighted or confused them — that feedback is gold.
2. **Fork the repo**, make your change, and open a pull request. Small, focused PRs are easiest to merge.
3. **Suggest ideas** — new planets/moons, quizzes, facts, languages, sounds, accessibility improvements.

### Good first issues / ideas

- 🌍 Add more moons (Europa, Titan, Enceladus) with discovery cards and quizzes
- 🧠 More quiz questions per planet, with difficulty levels by age
- 🔊 Sound effects and gentle background music (Web Audio, no assets needed)
- 🌐 Translations — Hindi, Telugu, Spanish, and more, so more kids can play
- ♿ Accessibility: larger text mode, colour-blind-friendly paint palette, keyboard-only play
- 📱 Touch controls for tablets (on-screen steer/drive buttons)
- 🏆 Achievements/badges for visiting all 9 worlds and collecting every sample
- 🛰️ Real NASA facts/images for planet cards (public domain)
- ⛽ Rocket fuel & gases learning module — what fuels real rockets burn (e.g. liquid hydrogen + liquid oxygen, methane), why oxidizer is needed in space, and a kid-friendly fuel-choice step in the rocket builder
- 🐛 Bug fixes and performance improvements — always welcome

No contribution is too small: a corrected fact, a better quiz question, or a typo fix all help kids learn.

## License

MIT — clone it, play with it, and build on it.
