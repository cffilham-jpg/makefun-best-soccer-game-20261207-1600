# Sunset Derby

[![make.fun](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/competitions/best-soccer-game-20261207-1600)
[![Rank](https://make.fun/badge/best-soccer-game-20261207-1600/cffilham-jpg/makefun-best-soccer-game-20261207-1600/rank.svg)](https://make.fun/competitions/best-soccer-game-20261207-1600)
[![Reward](https://make.fun/badge/best-soccer-game-20261207-1600/cffilham-jpg/makefun-best-soccer-game-20261207-1600/reward.svg)](https://make.fun/competitions/best-soccer-game-20261207-1600)

An original five-a-side coastal derby at Stadion Karang Senja. Guide red Karang FC against blue Pelita United beneath the setting sun. Make passing triangles, lead runners into space, and lift a shot past a diving keeper. All art is procedural canvas; all sound is synthesized locally.

Run `node serve.ts` and open `http://localhost:8080`. Choose Santai, Normal, or Sengit and click Kick Off. Two 90-second halves, a switch of ends, and golden-goal extra time settle every derby.

- WASD / arrows: move the marked nearest outfield player.
- Shift: sprint; release to recover stamina.
- X / K: lead a teammate with a pass. Click a teammate for a targeted pass.
- Z: through-ball into the runner’s path.
- Hold Space / L, then release: powered rising shot.
- P / Esc: pause. M: mute. R: return to title. Enter: kick off.

Capture the four deterministic real-simulation scenes with `node capture.cjs`. Build the submission with `MAKEFUN_OUTPUT_DIR=out node main.ts` (Node 22.18+). The game needs no dependencies, external assets, or network access. `?test=fast` uses five-second halves for testing; normal play uses 90 seconds each.
