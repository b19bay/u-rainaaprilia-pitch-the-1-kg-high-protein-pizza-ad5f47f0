// Pitch the 1 kg High-Protein Pizza.
// Writes the short pitch to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One kilo of pizza, 120 grams of protein, zero apology. The base is 400 g chicken mince pressed flat with 100 g mozzarella and one egg, baked ten minutes at 220°C until it holds like dough. On top: 150 g passata, 150 g low-fat mozzarella, 100 g sliced chicken breast, a handful of spinach and chilli flakes. It eats like pizza — crisp edges, stretchy cheese, sauce that drips — and a quarter of it carries 30 g of protein, so the whole kilo is a meal and a half, not a dare. Shop-bought everything, one tray, thirty minutes, and the only special equipment is an appetite.";

// Gate validation (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 600 characters, not only white space. Fail loudly rather than ship
// an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 600 || LINE.trim().length === 0) {
  throw new Error(`entry text fails the 1-600 character gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
