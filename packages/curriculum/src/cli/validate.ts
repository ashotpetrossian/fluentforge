/**
 * `npm run curriculum:validate` — Verification Gate 1.
 * Exits 0 only when all 90 days, 180+ lenses, 600+ game items and 3 milestone exams pass
 * schema, diversity, anti-stub and zero-translation checks.
 */
import { resolveDataDir, validateCurriculumDir } from '../node';

// Optional: --phase 1|2|3 validates only that phase's files (parallel authoring).
const phaseArg = process.argv.indexOf('--phase');
const phase = phaseArg > -1 ? (Number(process.argv[phaseArg + 1]) as 1 | 2 | 3) : undefined;
if (phase !== undefined && ![1, 2, 3].includes(phase)) throw new Error('--phase must be 1, 2 or 3');
const dataDir = resolveDataDir();
const result = validateCurriculumDir(dataDir, { phase });
if (phase) console.log(`(scoped to phase ${phase})`);
const s = result.stats;

console.log(`FluentForge curriculum validator — ${dataDir}`);
console.log(`  days:            ${s.days} / 90`);
console.log(`  lenses:          ${s.lenses} (phase1 ${s.lensesByPhase[1]}, phase2 ${s.lensesByPhase[2]}, phase3 ${s.lensesByPhase[3]})`);
console.log(`  game items:      ${s.gameItems}`);
for (const [g, n] of Object.entries(s.gameItemsByGame)) console.log(`     ${g.padEnd(22)} ${n}`);
console.log(`  readings:        ${s.readings}`);
console.log(`  milestone exams: ${s.milestoneExams} / 3`);
console.log(`  max Jaccard:     ${s.maxJaccard.toFixed(3)} ${s.maxJaccardPair ? `(${s.maxJaccardPair})` : ''}`);

const showWarnings = process.argv.includes('--warnings');
if (result.warnings.length) {
  console.log(`\n${result.warnings.length} warning(s)${showWarnings ? ':' : ' (run with --warnings to list)'}`);
  if (showWarnings) for (const w of result.warnings) console.log(`  ! ${w}`);
}
if (!result.ok) {
  console.error(`\n✗ ${result.errors.length} error(s):`);
  for (const e of result.errors.slice(0, 200)) console.error(`  ✗ ${e}`);
  if (result.errors.length > 200) console.error(`  … and ${result.errors.length - 200} more`);
  process.exit(1);
}
console.log('\n✓ Curriculum valid.');
