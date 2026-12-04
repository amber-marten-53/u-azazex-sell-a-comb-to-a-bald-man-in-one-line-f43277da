// u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
// Writes one line to /output/entry.txt: selling something absurd to the person who needs it least

import { writeFileSync, mkdirSync } from "fs";

const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

const entry = "High-heeled running shoes for your cat — $120. Italian leather, arch support for 3am zoomies, rhinestone detailing. Finally, athletic wear that matches their attitude.";

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, entry, "utf-8");
  console.log("Entry written to", outputFile);
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}