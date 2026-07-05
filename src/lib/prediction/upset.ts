// ============================================================
// ⚡ Upset Detection Algorithm — 爆冷预警引擎
// ============================================================
// Detects potential upsets based on Elo difference + win probability.
// An "upset" is when a significantly weaker team has a real chance.
// ============================================================

import { getTeam } from '@/lib/data/teams';
import { predictMatch } from '@/lib/prediction/simulation';

export type UpsetSeverity = 'high' | 'medium' | 'low' | 'none';

export interface UpsetAlert {
  severity: UpsetSeverity;
  favorite: string;       // higher Elo team
  underdog: string;        // lower Elo team
  favoriteElo: number;
  underdogElo: number;
  eloDiff: number;
  underdogWinProb: number;
  reason: string;          // human-readable explanation
  badges: UpsetBadge[];    // specific badges to show
}

export interface UpsetBadge {
  label: string;           // e.g. "爆冷预警"
  emoji: string;           // e.g. "⚡"
  color: string;            // tailwind color class for badge
}

// ============================================================
// Detection rules
// ============================================================

/** Elo difference ≥ this → considered "significant gap" */
const ELO_GAP_THRESHOLD = 120;

/** Underdog win probability ≥ this → "has a real chance" */
const UNDERDOG_PROB_THRESHOLD = 0.25;

/** Underdog win probability > favorite → "rankings flipped in model" */
const PROB_FLIP_RATIO = 1.05; // underdogProb * 1.05 > favoriteProb

/**
 * Detect upset potential for a given match.
 * Returns null if no upset detected.
 */
export function detectUpset(
  homeTeamId: string,
  awayTeamId: string,
  stage: string = 'group'
): UpsetAlert | null {
  const home = getTeam(homeTeamId);
  const away = getTeam(awayTeamId);
  if (!home || !away) return null;

  const prediction = predictMatch(homeTeamId, awayTeamId, stage);
  const homeElo = home.eloRating;
  const awayElo = away.eloRating;

  // Determine favorite/underdog
  const favorite = homeElo >= awayElo ? home : away;
  const underdog = homeElo >= awayElo ? away : home;
  const favoriteElo = Math.max(homeElo, awayElo);
  const underdogElo = Math.min(homeElo, awayElo);
  const eloDiff = favoriteElo - underdogElo;

  // Underdog win probability
  const underdogWinProb = homeElo >= awayElo
    ? prediction.awayWinProb
    : prediction.homeWinProb;

  const favoriteWinProb = homeElo >= awayElo
    ? prediction.homeWinProb
    : prediction.awayWinProb;

  // ============================================================
  // Rule engine
  // ============================================================

  // Rule 1: Massive Elo gap but model still gives underdog a shot (>25%)
  if (eloDiff >= 250 && underdogWinProb >= 0.15 && underdogWinProb < UNDERDOG_PROB_THRESHOLD) {
    return {
      severity: 'medium',
      favorite: favorite.id,
      underdog: underdog.id,
      favoriteElo,
      underdogElo,
      eloDiff,
      underdogWinProb,
      reason: `${underdog.nameCN} 实力差距明显（Elo差${eloDiff}分），但${underdogWinProb >= 0.2 ? '模型仍给出' + (underdogWinProb * 100).toFixed(0) + '%胜率' : '仍有爆冷可能'}。${favorite.nameCN} 需警惕"大热必死"。`,
      badges: [
        { label: '潜在冷门', emoji: '🌪️', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
      ],
    };
  }

  // Rule 2: Non-trivial gap but underdog has realistic shot
  if (eloDiff >= ELO_GAP_THRESHOLD && underdogWinProb >= UNDERDOG_PROB_THRESHOLD) {
    const badges: UpsetBadge[] = [];

    if (underdogWinProb >= 0.35) {
      badges.push({ label: '爆冷预警', emoji: '⚡', color: 'bg-red-500/10 text-red-400 border-red-500/30' });
    } else {
      badges.push({ label: '值得关注', emoji: '👀', color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' });
    }

    return {
      severity: underdogWinProb >= 0.35 ? 'high' : 'medium',
      favorite: favorite.id,
      underdog: underdog.id,
      favoriteElo,
      underdogElo,
      eloDiff,
      underdogWinProb,
      reason: `${underdog.nameCN}（Elo ${underdogElo}）面对 ${favorite.nameCN}（Elo ${favoriteElo}）仍有 ${(underdogWinProb * 100).toFixed(0)}% 胜率。${
        underdogWinProb >= 0.35
          ? `${underdog.nameCN} 的${getTeamStrength(underdog.id)}可能是突破口，${favorite.nameCN} 的${getTeamWeakness(favorite.id)}值得警惕。`
          : '虽然差距明显，但足球是圆的。'
      }`,
      badges,
    };
  }

  // Rule 3: Underdog favored by model despite lower Elo (rankings flipped)
  if (underdogWinProb * PROB_FLIP_RATIO > favoriteWinProb && eloDiff > 50) {
    return {
      severity: underdogWinProb >= 0.4 ? 'high' : 'medium',
      favorite: favorite.id,
      underdog: underdog.id,
      favoriteElo,
      underdogElo,
      eloDiff,
      underdogWinProb,
      reason: `模型预测反转！尽管 ${favorite.nameCN} Elo 更高（+${eloDiff}），但 ${underdog.nameCN} 的近期状态和战术匹配度使模型更看好冷门。`,
      badges: [
        { label: '模型反转', emoji: '🔄', color: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
      ],
    };
  }

  // Rule 4: Close Elo — essentially a coin flip, highlight as "must-watch"
  if (eloDiff < 80 && underdogWinProb >= 0.38 && underdogWinProb <= 0.62) {
    return {
      severity: 'low',
      favorite: favorite.id,
      underdog: underdog.id,
      favoriteElo,
      underdogElo,
      eloDiff,
      underdogWinProb,
      reason: `${home.nameCN} vs ${away.nameCN}，实力极为接近（Elo仅差${eloDiff}分），胜负完全取决于临场发挥和细节处理。`,
      badges: [
        { label: '五五开', emoji: '⚖️', color: 'bg-blue-500/10 text-blue-400 border-blue-500/30' },
      ],
    };
  }

  return null;
}

/** Batch detect upsets across multiple matches */
export function detectUpsets(
  matches: { home: string; away: string; stage?: string }[]
): UpsetAlert[] {
  return matches
    .map(m => detectUpset(m.home, m.away, m.stage || 'group'))
    .filter((a): a is UpsetAlert => a !== null)
    .sort((a, b) => {
      const severityOrder = { high: 0, medium: 1, low: 2, none: 3 };
      return severityOrder[a.severity] - severityOrder[b.severity];
    });
}

// Quick strength/weakness lookup from stats
function getTeamStrength(teamId: string): string {
  const team = getTeam(teamId);
  if (!team) return '整体实力';
  const { attack, defense, midfield } = team.stats;
  const max = Math.max(attack, defense, midfield);
  if (max === attack) return '攻击线';
  if (max === defense) return '防守体系';
  return '中场控制力';
}

function getTeamWeakness(teamId: string): string {
  const team = getTeam(teamId);
  if (!team) return '发挥';
  const { attack, defense, midfield } = team.stats;
  const min = Math.min(attack, defense, midfield);
  if (min === attack) return '进攻效率';
  if (min === defense) return '防守稳定性';
  return '中场厚度';
}
