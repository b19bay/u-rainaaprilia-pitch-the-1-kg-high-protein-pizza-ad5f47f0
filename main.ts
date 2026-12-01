// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// The program's only job: emit the pitch text to entry.txt so the
// sealed scorer can read it. Nothing here depends on the clock, on
// randomness, or on the environment beyond the output directory,
// so repeated runs produce byte-identical files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch itself. One string, exactly as it will be scored.
const PITCH =
  "One kilo of pizza, 120 grams of protein, zero apology. The base is 400 g chicken mince pressed flat with 100 g mozzarella and one egg, baked ten minutes at 220°C until it holds like dough. On top: 150 g passata, 150 g low-fat mozzarella, 100 g sliced chicken breast, a handful of spinach and chilli flakes. It eats like pizza — crisp edges, stretchy cheese, sauce that drips — and a quarter of it carries 30 g of protein, so the whole kilo is a meal and a half, not a dare. Shop-bought everything, one tray, thirty minutes, and the only special equipment is an appetite.";

// The competition's gate, from competition.yaml: entry.txt must hold
// UTF-8 text of 1 to 600 characters, and not only white space.
// Refuse loudly instead of shipping text the scorer would score 0.
function checkGate(text: string): void {
  const n = text.length;
  if (n < 1 || n > 600) {
    throw new Error(`pitch fails the 1-600 character gate: ${n} chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("pitch is only white space");
  }
}

// Where the harness wants the file: $MAKEFUN_OUTPUT_DIR when set,
// otherwise /output (the sandbox default).
function targetDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  checkGate(PITCH);
  const dir = targetDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), PITCH, "utf8");
}

main();
