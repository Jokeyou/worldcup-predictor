// ============================================================
// 🧮 Elo Rating Engine
// World Cup adapted Elo with home advantage and K-factor
// ============================================================

/**
 * Calculate win expectancy from Elo difference
 * Standard Elo formula: E = 1 / (1 + 10^(-diff/400))
 */
export function eloWinExpectancy(eloA: number, eloB: number, homeAdvantage = true): number {
  const homeBonus = homeAdvantage ? 100 : 0;
  const diff = (eloA + homeBonus) - eloB;
  return 1 / (1 + Math.pow(10, -diff / 400));
}

/**
 * Calculate expected goals from Elo difference
 * Based on empirical mapping from international football data
 */
export function eloToExpectedGoals(eloDiff: number): { home: number; away: number } {
  // Base expected goals for evenly matched teams
  const baseXg = 1.3;

  // Each 100 Elo points ≈ +0.15 xG advantage
  const homeAdv = baseXg + (eloDiff / 100) * 0.15;
  const awayAdv = baseXg - (eloDiff / 100) * 0.15;

  return {
    home: Math.max(0.3, homeAdv),
    away: Math.max(0.3, awayAdv),
  };
}

/**
 * Update Elo ratings after a match result
 * K-factor adapted for World Cup importance
 */
export function updateElo(
  eloA: number,
  eloB: number,
  result: 1 | 0.5 | 0, // 1=home win, 0.5=draw, 0=away win
  kFactor = 32
): { newEloA: number; newEloB: number } {
  const expectedA = eloWinExpectancy(eloA, eloB, true);
  const newEloA = eloA + kFactor * (result - expectedA);
  const newEloB = eloB + kFactor * ((1 - result) - (1 - expectedA));
  return { newEloA: Math.round(newEloA), newEloB: Math.round(newEloB) };
}
