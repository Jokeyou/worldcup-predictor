import { NextRequest, NextResponse } from 'next/server';
import { runTournamentSimulation, predictMatch, getTopContenders } from '@/lib/prediction/simulation';
import { getTeam } from '@/lib/data/teams';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Cache simulation in memory (5 minute TTL)
let cachedSim: any = null;
let cacheTime = 0;

function getCachedSim() {
  const now = Date.now();
  if (cachedSim && now - cacheTime < 5 * 60 * 1000) {
    return cachedSim;
  }
  cachedSim = runTournamentSimulation();
  cacheTime = now;
  return cachedSim;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type') || 'tournament';
  const homeTeam = searchParams.get('home');
  const awayTeam = searchParams.get('away');

  try {
    // Single match prediction
    if (type === 'match' && homeTeam && awayTeam) {
      const pred = predictMatch(homeTeam, awayTeam);
      return NextResponse.json({
        success: true,
        prediction: pred,
        teams: {
          home: getTeam(homeTeam),
          away: getTeam(awayTeam),
        },
      });
    }

    // Tournament simulation
    const sim = getCachedSim();
    const contenders = getTopContenders(sim, 16);

    return NextResponse.json({
      success: true,
      simulations: sim.simulations,
      championProbs: sim.championProbs,
      finalProbs: sim.finalProbs,
      semiFinalProbs: sim.semiFinalProbs,
      quarterFinalProbs: sim.quarterFinalProbs,
      roundOf16Probs: sim.roundOf16Probs,
      topContenders: contenders,
      cached: Date.now() - cacheTime < 5 * 60 * 1000,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
