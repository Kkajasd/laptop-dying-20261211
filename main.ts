// The Funniest One-Line Thing Your Laptop Said Before Dying
// A dying laptop at 1% battery gets exactly one line. Make it count.
//
// Draft candidates considered:
//   - "Delete my history, water my keyboard crumbs, tell the printer I forgave it."
//   - "I leave everything to the charger. The tabs get nothing. They know why."
//   - "47 tabs, 1% battery, and you picked NOW to update me? Bold funeral."
// The winner reframes death as revenge: the laptop is not dying, it is
// finally getting to close every tab at once. Resigned, sarcastic, and
// unmistakably a laptop talking.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision: lead with the 1% so the dying-laptop context lands in the
// first three characters, then let the reframe carry the punchline.
const line =
  "At 1%, I'm not dying — I'm finally closing all 47 of your tabs at once.";

// Guard the gate: 1-120 characters, exactly one line, never whitespace-only.
if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry line out of bounds: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
