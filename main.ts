import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The end of the world, predicted: a specific day (Tuesday, March 14,
// 2028) plus a short funny reason (the apocalypse was booked for Monday,
// but the universe kept hitting snooze). The joke is the fit between the
// day and the reason: the most bureaucratic possible end of the world,
// delayed by the most human possible habit.
const LINE =
  "The world ends on Tuesday, March 14, 2028, because the apocalypse was booked for Monday and the universe kept hitting snooze.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
