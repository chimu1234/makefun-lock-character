// Entry for "Lock the Character, Lock the Look".
// Writes one reusable AI video formula that locks an original animated
// character (reference sheet, identity anchors, seed/reference continuity),
// a cloned voice, and a finish chain, plus one filled example scene, to
// entry.txt in $MAKEFUN_OUTPUT_DIR (falling back to /output), then reads
// it back and verifies it byte for byte. Deterministic: no network,
// clock, or random.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `1 LOCK Pip: 3-head chibi, round face, amber eyes, star freckle left cheek, teal bob+white streak, mustard hoodie #E8A317, navy shorts #1D3557, red scarf #D62828, brass key. REF: front/side/back+6 expressions.
2 SHOT verbatim 'Pip as locked' +[ACTION][EMOTION][CAMERA=35mm eye-level][LIGHT=soft daylight][BG][STYLE=flat 2D thick outline]; attach REF (char-ref 0.8/LoRA), seed 4217, outfit/prop/BG palette fixed; match-cut on key swing. NEG: redesign, extra fingers, text, colour change, photoreal.
3 SOUND clone one 30s take, never re-cast: 10yo, rasp, 150wpm, 'Key first!'; lines ≤7s/shot, lip-sync last to audio; ambience -30dB, 3-note piano motif, SFX only on contact.
4 FINISH gen 720p; drift/flicker→re-roll seed±1/inpaint anchor; interpolate 12→24fps, upscale 2×, export 1080p24 H.264 12Mbps.
5 FIX face drifts→ref 0.9+shorter shot; clothes morph→lock first frame; lips off→re-time audio.
EX Pip leaps puddle, scared→grin, tracking, market; 'Key first!', splash on landing.
`;

// Gate: UTF-8 text of 1 to 1000 characters, not only white space. The
// trailing newline is part of ENTRY and counts toward the limit.
const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} characters, ${words} words`);
}

// Brief guard: the formula must carry the lock, the slot template, the
// sound lock, the finish chain, the fix list and the filled example, or
// a judge criterion would be dropped.
for (const marker of ["1 LOCK", "[ACTION]", "NEG:", "3 SOUND", "4 FINISH", "5 FIX", "EX Pip"]) {
  if (!ENTRY.includes(marker)) {
    throw new Error(`entry is missing its ${marker} section`);
  }
}

// Palette guard, added on parent review: the locked look must keep its
// three hex anchors and the fixed seed, or consistency across scenes is
// only asserted, not locked.
for (const anchor of ["#E8A317", "#1D3557", "#D62828", "seed 4217"]) {
  if (!ENTRY.includes(anchor)) {
    throw new Error(`entry is missing its palette anchor ${anchor}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify after write: the file on disk must equal the constant exactly.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY || Buffer.byteLength(written, "utf8") !== bytes) {
  throw new Error("readback mismatch: entry.txt differs from the entry");
}

console.log(`wrote ${outPath}: ${chars} characters, ${bytes} bytes, ${words} words`);
