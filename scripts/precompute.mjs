// ============================================================
// 🏆 Build-time Tournament Simulation Precompute
// Usage: node --import tsx scripts/precompute.mjs
// Outputs: public/data/simulation.json
// ============================================================

import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'public', 'data');
const outFile = join(outDir, 'simulation.json');

async function main() {
  console.log('🏆 Starting tournament simulation precompute (20,000 iterations)...');
  const startTime = Date.now();

  // Dynamic import the TypeScript simulation module via tsx
  const { runSimulationWithRealResults, getTopContenders } = await import(
    join(__dirname, '..', 'src', 'lib', 'prediction', 'simulation.ts')
  );

  const result = runSimulationWithRealResults((pct) => {
    if (pct % 10 === 0) process.stdout.write(`\r  Simulating from R16... ${Math.round(pct)}%`);
  });

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`\r✅ Simulation complete in ${elapsed}s`);

  const data = {
    generatedAt: new Date().toISOString(),
    simulations: result.simulations,
    championProbs: result.championProbs,
    finalProbs: result.finalProbs,
    semiFinalProbs: result.semiFinalProbs,
    quarterFinalProbs: result.quarterFinalProbs,
    roundOf16Probs: result.roundOf16Probs,
    groupStageProbs: result.groupStageProbs,
    topContenders: getTopContenders(result, 16),
  };

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, JSON.stringify(data));
  console.log(`📁 Written to ${outFile} (${(JSON.stringify(data).length / 1024).toFixed(1)} KB)`);
}

main().catch(console.error);
