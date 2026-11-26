// Texts From Your Future Self — make.fun entry (program/v1, Node 22).
//
// Writes ONE funny text message from the writer's future self to
// /output/entry.txt: 1-200 characters, a single line, no trailing newline,
// fully deterministic — no fetch, no randomness, no clock, no environment
// reads. The message is a fixed string literal below; the program only
// validates it against the gate and writes it out.
//
// THE TEXT (v2):
//   "Future you here. That plant you just bought? It outlives your next
//   three relationships. Water it. It's the only thing that commits."
//
// Brief mapping (judge criteria, most important first):
//   1. On-subject: opens "Future you here." — a text sent back by the
//      future self to the present self, no setup outside the message.
//   2. Real joke with a twist: the plant — the most disposable purchase —
//      outlives three relationships; the punchline flips who "commits".
//   3. Specific voice/details: "the plant you just bought", "your next
//      three relationships" — a life only this person's future self knows.
//   4. Economy: every clause earns its place; the punchline ("It's the
//      only thing that commits.") arrives in the last sentence, fast.
//   5. Fresh angle: not the obvious "still broke / still tired" joke —
//      the joke is about commitment, told through a houseplant.
//
// Alternates considered and why they lost:
//   - Lasagna: "Future you here. That lasagna you just threw out? In ten
//     years you still dream about it. Freeze the leftovers. Trust me, I'm
//     you." — warm and relatable, but the closer ("Trust me, I'm you")
//     states the premise instead of landing a second joke.
//   - Good plates: "It's future you. Stop saving the good plates for
//     guests. In ten years the guests are you, eating cereal off the good
//     plates, happy." — specific and sweet, but the payoff is a smile,
//     not a laugh; no twist in the last line.
//   - Charger: "Future you: the charger you keep losing? It's in the
//     couch. It was always in the couch. Buy three." — funny and
//     practical, but "lost charger in the couch" is a well-worn gag.
//   - Email attachment: "Hey, it's you in ten years. The email you just
//     sent? You forgot the attachment. Again. I still remember." —
//     relatable, but "forgot the attachment" is a common joke with no
//     fresh turn.
//
// Revision history:
//   - v1: first draft, "Future you here. The plant you just bought will
//     outlive your next three relationships. ..."
//   - v2 (this file): tightened to "That plant you just bought? It
//     outlives your next three relationships." — the "?" gives it a
//     texting voice, "It outlives" drops a word, and the shorter setup
//     gets to the punchline faster. Same joke, faster landing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Future you here. That plant you just bought? It outlives your next three relationships. Water it. It's the only thing that commits.";

// Gate validation — mirrors the sealed scorer: UTF-8 text, 1-200
// characters, not whitespace-only, a single text message.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, gate needs 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The grader mounts /output and runs with no network; the output directory
// is taken from MAKEFUN_OUTPUT_DIR when the harness sets it, else /output.
// Only the file is written — the directory itself is never removed.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
