import { mkdirSync, writeFileSync } from "node:fs";

// Finalized draft: unforced inner voice, concrete 6:48 snooze moment, one breath.
const ENTRY_LINE =
  "Make it through today and I'm in bed by ten, I swear while squinting at the 6:48 alarm I already snoozed twice in the dark.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
