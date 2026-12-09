// Wi-Fi Password Punchline Sprint — make.fun entry.
// Writes one joke about Wi-Fi passwords (gate: 1 to 140 characters) to
// /output/entry.txt. Judge order: the punchline turns on the Wi-Fi password,
// an unexpected turn, economy, repeatable without setup, timing in the
// phrasing (no "lol").
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140; // the gate
const TARGET_CHARS = 110;

// Pass 2: "asked the neighbors" sets up help; "All three knew it" turns it into
// proof they've been on my network the whole time.
const DRAFTS: string[] = [
  "I forgot my Wi-Fi password, so I asked the neighbors. All three knew it.",
  "Set the Wi-Fi password to 'CleanYourRoom' and my teenager has typed it 40 times a day without once getting the hint.",
  "My dad reads the Wi-Fi password aloud like a hostage: 'Capital B. No, the big one. Zero. The round one.'",
  "Our guest Wi-Fi password is taped under the router, which is the most security anything in this house has ever had.",
  "I changed the Wi-Fi password to my kid's chore list; she knows 'DishesDone2026!' by heart and has never done a dish.",
];
const PICK = 0;

const joke = DRAFTS[PICK];
const chars = [...joke].length;
if (chars < 1 || chars > MAX_CHARS) throw new Error(`joke is ${chars} chars; gate allows 1 to ${MAX_CHARS}`);
if (chars > TARGET_CHARS) throw new Error(`joke is ${chars} chars; keep it under ${TARGET_CHARS}`);
if (!/wi-?fi/i.test(joke) || !/password/i.test(joke)) throw new Error("joke must name the Wi-Fi password");
if (/[\r\n]/.test(joke) || /\blol\b/i.test(joke)) throw new Error("one line, no labels");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
