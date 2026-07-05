import { NextRequest, NextResponse } from 'next/server';
import { predictMatch, getTopContenders } from '@/lib/prediction/simulation';
import { getTeam } from '@/lib/data/teams';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Load precomputed simulation (generated at build time by scripts/precompute.mjs)
let cachedSim: any = null;

function loadPrecomputed() {
  if (cachedSim) return cachedSim;
  try {
    const path = join(process.cwd(), 'public', 'data', 'simulation.json');
    if (existsSync(path)) {
      cachedSim = JSON.parse(readFileSync(path, 'utf-8'));
    }
  } catch {}
  return cachedSim;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type') || 'tournament';
  const homeTeam = searchParams.get('home');
  const awayTeam = searchParams.get('away');

  try {
    // Single match prediction (deterministic — uses Elo-based Poisson model)
    if (type === 'match' && homeTeam && awayTeam) {
      const pred = predictMatch(homeTeam, awayTeam);
      return NextResponse.json({
        success: true,
        prediction: pred,
        teams: { home: getTeam(homeTeam), away: getTeam(awayTeam) },
      });
    }

    // Tournament simulation — reads from PRE-COMPUTED data (consistent across all pages)
    const sim = loadPrecomputed();

    if (sim) {
      return NextResponse.json({
        success: true,
        ...sim,
        source: 'precomputed',
      });
    }

    // Fallback: run fresh simulation (should rarely happen)
    const { runTournamentSimulation } = await import('@/lib/prediction/simulation');
    const fresh = runTournamentSimulation();
    return NextResponse.json({
      success: true,
      simulations: fresh.simulations,
      championProbs: fresh.championProbs,
      finalProbs: fresh.finalProbs,
      semiFinalProbs: fresh.semiFinalProbs,
      quarterFinalProbs: fresh.quarterFinalProbs,
      roundOf16Probs: fresh.roundOf16Probs,
      topContenders: getTopContenders(fresh, 16),
      source: 'live',
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
