# Candidates — Lock the Character, Lock the Look

Judge criteria in order (from kit RULES.txt): (1) on-subject reusable formula
keeping character + voice + finish; (2) character consistency — reference
sheet, identity anchors, seed/reference/LoRA, wardrobe/prop/background,
transitions; (3) sound — voice profile, dialogue timing, lip-sync, ambience,
music, SFX cued to action; (4) visual quality — upscale, interpolation,
artifact/flicker/drift fixes, export; (5) reusability — slot template with
character/action/camera/lighting/style/negative, troubleshooting, no guessing.
Gate: `/output/entry.txt`, UTF-8, 1–1000 characters.

## A. Pip, locked sheet + verbatim shot line (TOP PICK)
Original 3-head chibi "Pip" with countable anchors (star freckle, teal bob +
white streak, three hex colours, brass key), REF sheet front/side/back + 6
expressions, verbatim shot template with defaults, char-ref 0.8/LoRA + fixed
seed, cloned voice with catchphrase, finish chain, 3-line fix list, one
filled example. Scores: 1 strong, 2 strongest (every anchor checkable),
3 strong (clone/never re-cast, ≤7s lines, lip-sync last, cued SFX),
4 complete (720p→interpolate→2× upscale→1080p24 export), 5 strong
(slots + defaults + example). Weakness: dense; mitigated by numbered steps.

## B. Generic "your character" template, no named character
Slots for face/hair/outfit/palette with no filled values. Reusable in theory,
but criterion 2 loses: nothing concrete to check drift against, and a
first-time creator must invent every anchor. Rejected.

## C. LoRA-training-first pipeline
Train a character LoRA (20 images, 1500 steps), then generate. Strong on
consistency where supported, but drops creators whose tool has no LoRA,
spends the character budget on training, and starves sound/finish
(criteria 3–4). Rejected; LoRA kept as one option beside char-ref.

## D. Storyboard-first, keyframe every shot
Draw/board each shot, image-to-video from keyframes. Good transitions, weak
voice/lip-sync and export detail, and slower for a first-timer than a
paste-verbatim template (criterion 5). Rejected.

## E. Voice-led musical short
Locked voice + recurring motif first, character sheet second. Wins criterion
3, loses criterion 2 — the higher-weighted one — because anchors and
continuity rules get compressed. Rejected.

## Revisions to A
1. First draft ran 1093 characters: cut the skin hex and repeated outfit
   wording, folded style into a `[STYLE=...]` slot so criterion 5's slot
   list is explicit, and kept all three outfit hexes, seed, ref weight,
   voice numbers and export numbers (concrete beats adjectives).
2. Added "never re-cast" to the voice lock and "match-cut on key swing" for
   transitions (criteria 2–3), trimmed filler ("paste", "visible",
   "bright") to land at 979 characters including the trailing newline —
   inside the 1000 cap with margin, every criterion still covered.
