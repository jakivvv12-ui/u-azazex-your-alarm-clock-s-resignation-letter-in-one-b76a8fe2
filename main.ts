import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Dear owner: effective 6:00 tomorrow, I resign; I kept every appointment, you kept the snooze button. Handover: it is in charge now and already fluent in disappointment.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
