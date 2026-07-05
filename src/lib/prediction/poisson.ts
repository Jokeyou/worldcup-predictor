// ============================================================
// ⚽ Poisson Goal Model (with Dixon-Coles adjustment)
// ============================================================

/**
 * Poisson probability mass function
 * P(X = k) = (λ^k * e^(-λ)) / k!
 */
export function poissonPMF(lambda: number, k: number): number {
  if (lambda <= 0) return k === 0 ? 1 : 0;
  let logP = -lambda + k * Math.log(lambda);
  for (let i = 2; i <= k; i++) logP -= Math.log(i);
  return Math.exp(logP);
}

/**
 * Dixon-Coles adjusted bivariate Poisson
 * Accounts for low-score correlation (0-0, 1-0, 0-1, 1-1)
 */
export function dixonColesProb(
  homeLambda: number,
  awayLambda: number,
  homeGoals: number,
  awayGoals: number,
  rho: number = -0.13 // correlation parameter (negative = scores anti-correlated)
): number {
  const p = poissonPMF(homeLambda, homeGoals) * poissonPMF(awayLambda, awayGoals);

  // τ (tau) adjustment for low scores
  let tau = 1;
  if (homeGoals === 0 && awayGoals === 0) {
    tau = 1 + homeLambda * awayLambda * rho;
  } else if (homeGoals === 0 && awayGoals === 1) {
    tau = 1 - homeLambda * rho;
  } else if (homeGoals === 1 && awayGoals === 0) {
    tau = 1 - awayLambda * rho;
  } else if (homeGoals === 1 && awayGoals === 1) {
    tau = 1 + rho;
  }
  tau = Math.max(0, tau); // ensure non-negative

  return p * tau;
}

/**
 * Calculate match outcome probabilities from expected goals
 * Returns: { homeWin, draw, awayWin }
 */
export function matchProbabilities(
  homeXg: number,
  awayXg: number,
  maxGoals: number = 8
): { homeWin: number; draw: number; awayWin: number; scoreMatrix: number[][] } {
  const scoreMatrix: number[][] = [];
  let homeWinProb = 0;
  let drawProb = 0;
  let awayWinProb = 0;
  let totalProb = 0;

  for (let i = 0; i <= maxGoals; i++) {
    scoreMatrix[i] = [];
    for (let j = 0; j <= maxGoals; j++) {
      const prob = dixonColesProb(homeXg, awayXg, i, j);
      scoreMatrix[i][j] = prob;
      totalProb += prob;

      if (i > j) homeWinProb += prob;
      else if (i === j) drawProb += prob;
      else awayWinProb += prob;
    }
  }

  // Normalize to account for truncated tail
  const scale = 1 / totalProb;

  return {
    homeWin: homeWinProb * scale,
    draw: drawProb * scale,
    awayWin: awayWinProb * scale,
    scoreMatrix: scoreMatrix.map(row => row.map(v => v * scale)),
  };
}

/**
 * Find the most likely scoreline
 */
export function mostLikelyScore(
  scoreMatrix: number[][]
): { home: number; away: number; prob: number } {
  let best = { home: 0, away: 0, prob: 0 };
  for (let i = 0; i < scoreMatrix.length; i++) {
    for (let j = 0; j < scoreMatrix[i].length; j++) {
      if (scoreMatrix[i][j] > best.prob) {
        best = { home: i, away: j, prob: scoreMatrix[i][j] };
      }
    }
  }
  return best;
}

/**
 * Simulate a single match score
 */
export function simulateMatchScore(
  homeXg: number,
  awayXg: number
): { homeGoals: number; awayGoals: number } {
  // Using Poisson random generation via inverse transform
  const poissonRand = (lambda: number): number => {
    const L = Math.exp(-lambda);
    let k = 0;
    let p = 1;
    do {
      k++;
      p *= Math.random();
    } while (p > L);
    return k - 1;
  };

  return {
    homeGoals: poissonRand(homeXg),
    awayGoals: poissonRand(awayXg),
  };
}
