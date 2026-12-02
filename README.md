[![Make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/heraltmosses54-pixel/moon-eats-the-vowels/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/heraltmosses54-pixel/moon-eats-the-vowels/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# MOON EATS THE VOWELS — spell the clue before the eclipse bites: 60 clues, 6 categories, 12 moons, 10 tiles, 4 powers, 3 lives

A word game about a hungry moon. Read the clue, spell its answer from
10 letter tiles — but every 7 seconds the eclipse eats one unplaced
tile, vowels first. If it eats a letter you need, spend points on a
Moonbeam to buy it back, freeze the shadow, or take a hint and race.

## Content

- **60 clues** across **6 categories** — Night Sky, Ocean, Garden,
  Music, Warung, Travel
- **12 moons** (rounds) per run, answers growing from 4 to 8 letters
- **10 tiles** per round with gold tiles worth +50 when used
- **4 powers** — Moonbeam restore (150 pts), Hint (75 pts),
  Freeze eclipse 10s, Shuffle
- Streaks pay +25 each, wrong words cost 5 seconds and the streak,
  timeouts and skips cost one of **3 lives**
- Win at **6,000 points**; results grade from Thin Crescent to Full Moon
- Synthesised WebAudio cues, no assets, no network

## How to play

```
node serve.ts
# open http://localhost:8080
```

Click tiles or type letters. Backspace takes back a tile, Esc clears.
The how-to-play panel is in the game itself.

## Structure

`game/` is plain static files: `src/core` (state, eclipse, scoring,
powers), `src/data` (60 clues by category), `src/ui` (panels),
`src/audio`, `src/fx`, `src/input`, `src/shots` (screenshot staging),
`styles/` split by panel. `main.ts` hands the game in with the
vendored make.fun dossier library.
