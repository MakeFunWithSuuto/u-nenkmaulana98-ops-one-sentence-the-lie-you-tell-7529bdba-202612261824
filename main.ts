import { mkdirSync, writeFileSync } from "node:fs";

// Refined single-sentence entry: concrete morning detail, plain human voice, one breath.
const ENTRY_LINE =
  "Every morning while I wait in my socks for the kettle to click off, I tell myself things will finally slow down after this week, just like I have since October.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
