// Kitchen Perfumery: An Inspired-by Libre Recipe (program/v1).
// Gate from kit RULES.txt: entry.txt UTF-8, 1-800 chars, not blank.
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY =
  "Kitchen 'Free Lavender' perfume, 50g, Libre-inspired original, public notes. 0.01g scale, ethanol-soluble oils, base: synthetic musk 1.2g/2.4%, vanilla 1.0g/2%, cedar 1.0g/2%, ambergris accord 0.5g/1%; heart: orange blossom 1.0g/2%, jasmine 0.6g/1.2%; top+heart: lavender 1.2g/2.4%; top: mandarin 0.5g/1%, blackcurrant 0.2g/0.4%, petitgrain 0.3g/0.6% (concentrate 7.5g/15%). Record exact product/grade, all 10; no cold-pressed citrus. Get actual-material IFRA Category 4 leave-on docs; proceed only if blend, each % and restricted parts comply. Add 96% perfumery ethanol 42.5g/85%, never rubbing alcohol. Cap, shake, macerate 14 days-4 weeks, dark, away from flames. Patch-test inner elbow 24h; not a safety assessment. Avoid eyes/broken skin, stop if irritated, keep from children/flames.";
const NOTES = ["lavender", "mandarin", "blackcurrant", "petitgrain", "orange blossom", "jasmine", "musk", "vanilla", "cedar", "ambergris"];
const grams = [1.2, 1.0, 1.0, 0.5, 1.0, 0.6, 1.2, 0.5, 0.2, 0.3];
interface GateReport { characters: number; notesFound: number; totalGrams: number }
function measure(entry: string): GateReport {
  const concentrate = grams.reduce((sum, g) => sum + g, 0);
  return { characters: [...entry].length, totalGrams: concentrate + 42.5,
    notesFound: NOTES.filter((note) => entry.includes(note)).length };
}
function assertGate(entry: string): GateReport {
  const report = measure(entry);
  if (report.characters < 1 || report.characters > 800 || !entry.trim()) throw new Error("gate");
  if (report.notesFound !== NOTES.length) throw new Error("missing note");
  if (Math.abs(report.totalGrams - 50) > 1e-6) throw new Error("grams sum");
  if (!entry.includes("macerate") || !entry.includes("Patch-test")) throw new Error("steps");
  return report;
}
assertGate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const tmp = join(outDir, ".entry.tmp");
writeFileSync(tmp, ENTRY, "utf8");
renameSync(tmp, join(outDir, "entry.txt"));
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) throw new Error("readback");
