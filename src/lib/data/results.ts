// ============================================================
// 🏆 World Cup 2026 — REAL Match Results (as of 2026-07-05)
// ============================================================

export interface RealResult {
  stage: 'group' | 'r32' | 'r16' | 'qf' | 'sf' | 'final';
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number;
  awayScore: number;
  winner: string; // teamId that advances
  group?: string;
}

// All completed matches with REAL scores
export const REAL_RESULTS: RealResult[] = [
  // ── Round of 16 (已完成) ──
  { stage: 'r16', homeTeamId: 'mar', awayTeamId: 'can', homeScore: 3, awayScore: 0, winner: 'mar' },
  { stage: 'r16', homeTeamId: 'fra', awayTeamId: 'par', homeScore: 1, awayScore: 0, winner: 'fra' },

  // ── Round of 32 (全部完成) ──
  { stage: 'r32', homeTeamId: 'can', awayTeamId: 'rsa', homeScore: 1, awayScore: 0, winner: 'can' },
  { stage: 'r32', homeTeamId: 'bra', awayTeamId: 'jpn', homeScore: 2, awayScore: 1, winner: 'bra' },
  { stage: 'r32', homeTeamId: 'par', awayTeamId: 'ger', homeScore: 1, awayScore: 1, winner: 'par' },  // PK: Paraguay won
  { stage: 'r32', homeTeamId: 'mar', awayTeamId: 'ned', homeScore: 1, awayScore: 1, winner: 'mar' },  // PK: Morocco won
  { stage: 'r32', homeTeamId: 'nor', awayTeamId: 'civ', homeScore: 2, awayScore: 1, winner: 'nor' },
  { stage: 'r32', homeTeamId: 'fra', awayTeamId: 'swe', homeScore: 3, awayScore: 0, winner: 'fra' },
  { stage: 'r32', homeTeamId: 'mex', awayTeamId: 'ecu', homeScore: 2, awayScore: 0, winner: 'mex' },
  { stage: 'r32', homeTeamId: 'eng', awayTeamId: 'cod', homeScore: 2, awayScore: 1, winner: 'eng' },
  { stage: 'r32', homeTeamId: 'bel', awayTeamId: 'sen', homeScore: 3, awayScore: 2, winner: 'bel' },
  { stage: 'r32', homeTeamId: 'usa', awayTeamId: 'bih', homeScore: 2, awayScore: 0, winner: 'usa' },
  { stage: 'r32', homeTeamId: 'esp', awayTeamId: 'aut', homeScore: 3, awayScore: 0, winner: 'esp' },
  { stage: 'r32', homeTeamId: 'por', awayTeamId: 'cro', homeScore: 2, awayScore: 1, winner: 'por' },
  { stage: 'r32', homeTeamId: 'sui', awayTeamId: 'alg', homeScore: 2, awayScore: 0, winner: 'sui' },
  { stage: 'r32', homeTeamId: 'egy', awayTeamId: 'aus', homeScore: 1, awayScore: 1, winner: 'egy' },  // PK: Egypt won
  { stage: 'r32', homeTeamId: 'arg', awayTeamId: 'cpv', homeScore: 3, awayScore: 2, winner: 'arg' },
  { stage: 'r32', homeTeamId: 'col', awayTeamId: 'gha', homeScore: 1, awayScore: 0, winner: 'col' },
];

// Quick lookup: which teams are still alive (advanced to current round)
export const ADVANCED_TO_R16 = new Set(REAL_RESULTS.filter(r => r.stage === 'r32').map(r => r.winner));
// Plus R16 winners that are known
export const ADVANCED_TO_QF = new Set(REAL_RESULTS.filter(r => r.stage === 'r16').map(r => r.winner));

// Get winning team ID from a specific match
export function getMatchResult(stage: string, homeId: string, awayId: string): RealResult | undefined {
  return REAL_RESULTS.find(
    r => r.stage === stage && r.homeTeamId === homeId && r.awayTeamId === awayId
  );
}

// Real R16 bracket pairs (from actual tournament draw)
export const R16_PAIRS: [string, string][] = [
  ['can', 'mar'],   // Canada vs Morocco → 3-0 ✅
  ['par', 'fra'],   // Paraguay vs France → 0-1 ✅
  ['bra', 'nor'],   // Brazil vs Norway (Jul 5) ⏳
  ['mex', 'eng'],   // Mexico vs England (Jul 5) ⏳
  ['por', 'esp'],   // Portugal vs Spain (Jul 6) ⏳
  ['usa', 'bel'],   // USA vs Belgium (Jul 6) ⏳
  ['arg', 'egy'],   // Argentina vs Egypt (Jul 7) ⏳
  ['sui', 'col'],   // Switzerland vs Colombia (Jul 7) ⏳
];

// Check if a team was eliminated in a completed match
export function isEliminated(teamId: string): boolean {
  const results = REAL_RESULTS.filter(r =>
    (r.homeTeamId === teamId || r.awayTeamId === teamId) &&
    (r.stage === 'r32' || r.stage === 'r16')
  );
  return results.some(r => r.winner !== teamId);
}

// Get the 16 teams that advanced to R16 (from R32 results)
export function getR16Teams(): string[] {
  return [...ADVANCED_TO_R16];
}

// Get the 8 teams that are in Quarter-finals (known R16 winners)
export function getQFTeams(): string[] {
  return [...ADVANCED_TO_QF];
}
