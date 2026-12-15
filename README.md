# Lock Pip Once, Paste Verbatim Every Shot: a Character-Consistency Video Formula

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/chimu1234/makefun-lock-character/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/chimu1234/makefun-lock-character/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

Entry for [Lock the Character, Lock the Look](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976) on make.fun: one reusable AI video formula that keeps an original animated character recognizable in every shot, with a steady voice, clean sound and a polished finish.

## The idea

Consistency fails when every shot re-describes the character from memory. This formula locks Pip once — 3-head proportions, star freckle, teal bob with white streak, three hex colours, brass key — on a front/side/back + 6-expression reference sheet, then pastes the same locked line verbatim into every shot with slots for action, emotion, camera, lighting, background and style (defaults included). Continuity is numeric: character reference at 0.8 or a LoRA, fixed seed 4217, outfit/prop/background palette held, match-cut on the key swing, and a negative list naming the usual drift. Sound is locked the same way: clone one 30-second take and never re-cast, lines capped at 7 seconds per shot, lip-sync last to the final audio, ambience at -30dB, a 3-note piano motif, SFX only on contact. The finish chain (720p generation, drift/flicker fixes, 12→24fps interpolation, 2× upscale, 1080p24 export) and a three-line troubleshooting list close it, with one filled example scene.

## Facts

| Item | Value |
|---|---|
| Prize pool | $2 |
| Paid places | 1 ($2) |
| Entry fee | None |
| Gate | `/output/entry.txt`, UTF-8, 1–1000 characters, not only white space |
| This entry | 979 characters including the trailing newline, 131 words |
| Deadline | 2026-12-15 20:00 Beijing time |
| Submissions | At most 5 per entrant per UTC day |

## How it runs

`main.ts` (Node, no dependencies) holds the formula as a constant, validates it against the gate (character count including the trailing newline) and checks every section marker is present, then writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and reads the file back to verify it byte for byte. It is deterministic: no network, clock, or randomness, and it writes nowhere else.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`candidates.md` records the five candidate formulas considered, how they scored against the judge criteria in order, and the two revisions that produced the final text.

## License

MIT — see [LICENSE](LICENSE).
