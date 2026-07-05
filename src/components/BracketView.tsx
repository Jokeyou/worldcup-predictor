'use client';

import { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEAMS, getTeam } from '@/lib/data/teams';
import { runTournamentSimulation, getTopContenders, predictMatch } from '@/lib/prediction/simulation';
import { REAL_RESULTS, R16_PAIRS } from '@/lib/data/results';
import { formatProbability } from '@/lib/utils';
import { detectUpset } from '@/lib/prediction/upset';
import { UpsetAlertCard, BadgeChip } from '@/components/UpsetBadge';
import { ChevronRight, Loader2, X, CheckCircle, Clock } from 'lucide-react';
import type { TournamentSimulation, MatchPrediction } from '@/lib/types';

const ROUNDS = [
  { key: 'groupStage', label: '小组赛', matches: 72 },
  { key: 'roundOf32', label: '32强', matches: 16 },
  { key: 'roundOf16', label: '16强', matches: 8 },
  { key: 'quarterFinal', label: '8强', matches: 4 },
  { key: 'semiFinal', label: '半决赛', matches: 2 },
  { key: 'final', label: '决赛', matches: 1 },
] as const;

interface SelectedMatch {
  home: string;
  away: string;
  prediction: MatchPrediction;
  analysis: string | null;
  analysisLoading: boolean;
}

export function BracketView() {
  const [sim, setSim] = useState<TournamentSimulation | null>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedRound, setSelectedRound] = useState(0);
  const [selectedMatch, setSelectedMatch] = useState<SelectedMatch | null>(null);

  useEffect(() => {
    // Use precomputed simulation data for consistent results across all pages
    fetch('/data/simulation.json')
      .then(r => r.json())
      .then(data => {
        setSim(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback: run fresh simulation (rare)
        const result = runTournamentSimulation((pct) => setProgress(pct));
        setSim(result);
        setLoading(false);
      });
  }, []);

  // Map round index to probability key
  const probKeys = ['groupStageProbs', 'roundOf16Probs', 'quarterFinalProbs', 'semiFinalProbs', 'finalProbs', 'championProbs'] as const;

  // Build matches for selected round
  const roundMatches = useMemo(() => {
    if (!sim) return [];

    const probsObj = sim[probKeys[selectedRound]];

    // Get top teams sorted by probability
    const topTeams = Object.entries(probsObj)
      .sort(([, a], [, b]) => b - a)
      .slice(0, Math.min(32, Math.pow(2, 6 - selectedRound)));

    // For knockout rounds, pair teams (1v16, 8v9, etc. for R32)
    const matches: { home: string; away: string; homeProb: number; awayProb: number; stage: string }[] = [];

    if (selectedRound === 0) {
      // Group stage: show group-by-group
      return matches;
    }

    // Knockout pairing: 1vN, 2vN-1, ...
    const n = topTeams.length;
    for (let i = 0; i < n / 2; i++) {
      const home = topTeams[i];
      const away = topTeams[n - 1 - i];
      if (home && away) {
        const pred = predictMatch(home[0], away[0], 'knockout');
        matches.push({
          home: home[0],
          away: away[0],
          homeProb: pred.homeWinProb,
          awayProb: pred.awayWinProb,
          stage: ROUNDS[selectedRound].key,
        });
      }
    }

    return matches;
  }, [sim, selectedRound]);

  // Handle match click: fetch AI analysis
  const handleMatchClick = useCallback(async (homeId: string, awayId: string) => {
    const pred = predictMatch(homeId, awayId, 'knockout');
    setSelectedMatch({
      home: homeId,
      away: awayId,
      prediction: pred,
      analysis: null,
      analysisLoading: true,
    });

    try {
      const res = await fetch(`/api/analyze?home=${homeId}&away=${awayId}&stage=knockout`);
      const data = await res.json();
      setSelectedMatch(prev => prev ? {
        ...prev,
        analysis: data.analysis || null,
        analysisLoading: false,
      } : null);
    } catch {
      setSelectedMatch(prev => prev ? { ...prev, analysisLoading: false } : null);
    }
  }, []);

  // ============================================================
  // Loading state
  // ============================================================
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="w-48 h-2 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#00E599] to-[#FFD700] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-slate-500">正在运行 {20_000} 次蒙特卡洛模拟...</p>
      </div>
    );
  }

  if (!sim) return null;

  const contenders = getTopContenders(sim, 16);

  return (
    <div className="space-y-6">
      {/* === Top Contenders Banner === */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {contenders.slice(0, 8).map((team, i) => (
          <motion.div
            key={team.teamId}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            className="card-glass p-2.5 text-center cursor-pointer hover:ring-1 hover:ring-[#FFD700]/30 transition-all"
          >
            <div className="text-xl sm:text-2xl mb-0.5">{team.flag}</div>
            <div className="text-[10px] sm:text-xs font-bold truncate">{team.nameCN}</div>
            <div className="text-[10px] text-[#FFD700] font-mono font-bold mt-0.5">
              {formatProbability(team.prob)}
            </div>
          </motion.div>
        ))}
      </div>

      {/* === 真实 R16 对阵（已结束 + 待踢） === */}
      <div className="card-glass p-5">
        <h3 className="text-sm font-bold text-slate-300 mb-4 flex items-center gap-2">
          📋 16强淘汰赛 · 真实对阵
          <span className="text-xs text-slate-500 font-normal">已结束场次显示真实比分</span>
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {R16_PAIRS.map(([homeId, awayId]) => {
            const home = getTeam(homeId);
            const away = getTeam(awayId);
            if (!home || !away) return null;

            const realResult = REAL_RESULTS.find(r =>
              r.stage === 'r16' &&
              ((r.homeTeamId === homeId && r.awayTeamId === awayId) ||
               (r.homeTeamId === awayId && r.awayTeamId === homeId))
            );
            const isFinished = !!realResult;
            const pred = !isFinished ? predictMatch(homeId, awayId, 'round_of_16') : null;

            return (
              <div key={`${homeId}-${awayId}`}
                className={`p-3 rounded-lg border text-center transition-all ${
                  isFinished
                    ? 'bg-emerald-500/5 border-emerald-500/20'
                    : 'bg-white/5 border-white/10 hover:bg-white/[0.07]'
                }`}
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  {isFinished ? (
                    <CheckCircle className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Clock className="w-3 h-3 text-slate-500" />
                  )}
                  <span className={`text-[10px] ${isFinished ? 'text-emerald-400' : 'text-slate-500'}`}>
                    {isFinished ? '已结束' : '待踢'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col items-center flex-1 gap-1">
                    <span className="text-2xl">{home.flag}</span>
                    <span className="text-xs font-bold">{home.nameCN}</span>
                  </div>
                  <div className="px-3">
                    {isFinished ? (
                      <span className="text-xl font-bold text-white tabular-nums">
                        {realResult!.homeScore}-{realResult!.awayScore}
                      </span>
                    ) : (
                      <div className="text-center">
                        <span className="text-sm text-slate-500">VS</span>
                        {pred && (
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {home.nameCN} {(pred.homeWinProb*100).toFixed(0)}%
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-center flex-1 gap-1">
                    <span className="text-2xl">{away.flag}</span>
                    <span className="text-xs font-bold">{away.nameCN}</span>
                  </div>
                </div>
                {isFinished && (
                  <div className="mt-2 text-[10px] text-emerald-400">
                    胜者: {getTeam(realResult!.winner)?.nameCN} 晋级8强
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* === Round Selector === */}
      <div className="flex gap-1.5 overflow-x-auto pb-2">
        {ROUNDS.map((round, i) => (
          <button
            key={round.label}
            onClick={() => { setSelectedRound(i); setSelectedMatch(null); }}
            className={`relative px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all font-medium ${
              i === selectedRound
                ? 'bg-[#00E599] text-black shadow-lg shadow-[#00E599]/20'
                : 'bg-white/5 hover:bg-white/10 text-slate-400'
            }`}
          >
            {round.label}
            {i === selectedRound && i > 0 && (
              <span className="ml-1 text-xs opacity-70">({roundMatches.length}场)</span>
            )}
          </button>
        ))}
      </div>

      {/* === Match Grid + Detail Panel === */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Match list */}
        <div className={`${selectedMatch ? 'lg:w-7/12' : 'w-full'} transition-all duration-300`}>
          <AnimatePresence mode="wait">
            {selectedRound === 0 ? (
              <GroupStageView sim={sim} onMatchClick={handleMatchClick} />
            ) : roundMatches.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-5xl mb-4">⚽</p>
                <p className="text-slate-400">该轮对阵将根据前一轮结果确定</p>
                <p className="text-sm text-slate-500 mt-2">运行模拟后自动生成对阵路径</p>
              </motion.div>
            ) : (
              <motion.div
                key={selectedRound}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-2"
              >
                {roundMatches.map((m, i) => {
                  const home = getTeam(m.home);
                  const away = getTeam(m.away);
                  if (!home || !away) return null;

                  const isSelected = selectedMatch?.home === m.home && selectedMatch?.away === m.away;
                  const upset = detectUpset(m.home, m.away, 'knockout');

                  return (
                    <motion.button
                      key={`${m.home}-${m.away}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => handleMatchClick(m.home, m.away)}
                      className={`w-full text-left card-glass p-4 transition-all ${
                        isSelected
                          ? 'ring-2 ring-[#00E599]/50 bg-[#00E599]/5'
                          : 'hover:bg-white/[0.07]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Seed number */}
                        <span className="text-xs text-slate-600 w-5 text-center font-mono">#{i + 1}</span>

                        {/* Home */}
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <span className="text-xl">{home.flag}</span>
                          <div className="min-w-0">
                            <div className="font-bold text-sm truncate">{home.nameCN}</div>
                            <div className="text-[10px] text-slate-500">Elo {home.eloRating}</div>
                          </div>
                        </div>

                        {/* Probability bar */}
                        <div className="hidden sm:flex items-center gap-2 w-48">
                          <span className="text-xs font-mono text-[#00E599] w-12 text-right">
                            {(m.homeProb * 100).toFixed(0)}%
                          </span>
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden flex">
                            <div
                              className="h-full bg-[#00E599] transition-all duration-500"
                              style={{ width: `${m.homeProb * 100}%` }}
                            />
                          </div>
                        </div>

                        {/* VS */}
                        <span className="text-xs font-bold text-slate-500 px-2">VS</span>

                        {/* Away */}
                        <div className="flex items-center gap-2 flex-1 min-w-0 flex-row-reverse">
                          <span className="text-xl">{away.flag}</span>
                          <div className="min-w-0 text-right">
                            <div className="font-bold text-sm truncate">{away.nameCN}</div>
                            <div className="text-[10px] text-slate-500">Elo {away.eloRating}</div>
                          </div>
                        </div>

                        {/* Away probability */}
                        <div className="hidden sm:flex items-center gap-2 w-48 flex-row-reverse">
                          <span className="text-xs font-mono text-blue-400 w-12">
                            {(m.awayProb * 100).toFixed(0)}%
                          </span>
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden flex flex-row-reverse">
                            <div
                              className="h-full bg-blue-400 transition-all duration-500"
                              style={{ width: `${m.awayProb * 100}%` }}
                            />
                          </div>
                        </div>

                        {/* Upset indicator */}
                        {upset && (
                          <div className="shrink-0">
                            {upset.badges.slice(0, 1).map((b, bi) => (
                              <BadgeChip key={bi} badge={b} />
                            ))}
                          </div>
                        )}

                        <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
                      </div>

                      {/* Mobile prob bar */}
                      <div className="flex sm:hidden items-center gap-2 mt-2">
                        <span className="text-[10px] font-mono text-[#00E599]">
                          {(m.homeProb * 100).toFixed(0)}%
                        </span>
                        <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden flex">
                          <div className="h-full bg-[#00E599]" style={{ width: `${m.homeProb * 100}%` }} />
                          <div className="h-full bg-blue-400" style={{ width: `${m.awayProb * 100}%` }} />
                        </div>
                        <span className="text-[10px] font-mono text-blue-400">
                          {(m.awayProb * 100).toFixed(0)}%
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* === Detail Panel === */}
        <AnimatePresence>
          {selectedMatch && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="lg:w-5/12"
            >
              <MatchDetailPanel
                match={selectedMatch}
                onClose={() => setSelectedMatch(null)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* === SVG Bracket Tree (desktop) === */}
      <div className="hidden lg:block mt-8 overflow-x-auto">
        <BracketTree sim={sim} onMatchClick={handleMatchClick} />
      </div>
    </div>
  );
}

// ============================================================
// Group Stage View
// ============================================================

function GroupStageView({ sim, onMatchClick }: {
  sim: TournamentSimulation;
  onMatchClick: (home: string, away: string) => void;
}) {
  const groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {groups.map(group => {
        const groupTeams = TEAMS.filter(t => t.group === group)
          .sort((a, b) => {
            const probA = sim.groupStageProbs[a.id] || 0;
            const probB = sim.groupStageProbs[b.id] || 0;
            return probB - probA;
          });

        return (
          <div key={group} className="card-glass p-4">
            <h3 className="text-sm font-bold text-slate-400 mb-3">{group} 组</h3>
            <div className="space-y-2">
              {groupTeams.map((team, i) => {
                const prob = sim.groupStageProbs[team.id] || 0;
                const isAdvancing = i < 2;
                return (
                  <div key={team.id} className="flex items-center gap-2">
                    <span className={`text-xs font-mono w-5 ${isAdvancing ? 'text-[#00E599]' : 'text-slate-600'}`}>
                      {i + 1}
                    </span>
                    <span className="text-lg">{team.flag}</span>
                    <span className="text-xs font-medium flex-1 truncate">{team.nameCN}</span>
                    <span className={`text-xs font-mono ${isAdvancing ? 'text-[#00E599] font-bold' : 'text-slate-500'}`}>
                      {formatProbability(prob)}
                    </span>
                    <div className="w-12 h-1 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${isAdvancing ? 'bg-[#00E599]' : 'bg-slate-700'}`}
                        style={{ width: `${Math.max(prob * 100, 2)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}

// ============================================================
// Match Detail Panel (with AI analysis)
// ============================================================

function MatchDetailPanel({ match, onClose }: {
  match: SelectedMatch;
  onClose: () => void;
}) {
  const home = getTeam(match.home);
  const away = getTeam(match.away);
  if (!home || !away) return null;

  const upset = detectUpset(match.home, match.away, 'knockout');
  const p = match.prediction;

  return (
    <div className="card-glass p-5 sm:p-6 sticky top-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg">📋 比赛详情</h3>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10 transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Teams */}
      <div className="flex items-center justify-center gap-6 mb-6">
        <div className="text-center">
          <span className="text-4xl">{home.flag}</span>
          <div className="font-bold mt-1">{home.nameCN}</div>
          <div className="text-xs text-slate-500">Elo {home.eloRating}</div>
        </div>
        <div className="text-center">
          <span className="text-2xl font-bold text-slate-500">VS</span>
          <div className="text-xs text-slate-600 mt-1">淘汰赛</div>
        </div>
        <div className="text-center">
          <span className="text-4xl">{away.flag}</span>
          <div className="font-bold mt-1">{away.nameCN}</div>
          <div className="text-xs text-slate-500">Elo {away.eloRating}</div>
        </div>
      </div>

      {/* Win probability bars */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-xs">
          <span className="text-[#00E599] font-bold">{home.nameCN} 胜</span>
          <span className="font-mono text-[#00E599]">{(p.homeWinProb * 100).toFixed(1)}%</span>
        </div>
        <div className="h-3 bg-white/5 rounded-full overflow-hidden flex">
          <div
            className="h-full bg-[#00E599] transition-all duration-700 rounded-l-full"
            style={{ width: `${p.homeWinProb * 100}%` }}
          />
          <div
            className="h-full bg-blue-400 transition-all duration-700 rounded-r-full"
            style={{ width: `${p.awayWinProb * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-blue-400 font-bold">{away.nameCN} 胜</span>
          <span className="font-mono text-blue-400">{(p.awayWinProb * 100).toFixed(1)}%</span>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-white/5 rounded-lg p-2 text-center">
          <div className="text-xs text-slate-500">预期进球</div>
          <div className="font-mono font-bold text-sm">{p.expectedGoals.home.toFixed(1)} — {p.expectedGoals.away.toFixed(1)}</div>
        </div>
        <div className="bg-white/5 rounded-lg p-2 text-center">
          <div className="text-xs text-slate-500">最可能比分</div>
          <div className="font-mono font-bold text-sm">{p.mostLikelyScore}</div>
        </div>
        <div className="bg-white/5 rounded-lg p-2 text-center">
          <div className="text-xs text-slate-500">置信度</div>
          <div className="font-mono font-bold text-sm">{(p.confidence * 100).toFixed(0)}%</div>
        </div>
      </div>

      {/* Upset alert */}
      {upset && <div className="mb-4"><UpsetAlertCard alert={upset} /></div>}

      {/* Key players */}
      <div className="mb-4">
        <div className="text-xs text-slate-500 mb-1">⭐ 核心球员</div>
        <div className="flex flex-wrap gap-1.5">
          {home.keyPlayers.map(p => (
            <span key={p} className="px-2 py-0.5 rounded-full bg-[#00E599]/10 text-[#00E599] text-xs">{p}</span>
          ))}
          <span className="text-xs text-slate-600 self-center">VS</span>
          {away.keyPlayers.map(p => (
            <span key={p} className="px-2 py-0.5 rounded-full bg-blue-400/10 text-blue-400 text-xs">{p}</span>
          ))}
        </div>
      </div>

      {/* AI Analysis */}
      <div className="bg-white/[0.03] rounded-xl p-4 border border-white/5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-bold">🤖 AI 深度分析</span>
          {match.analysisLoading && (
            <Loader2 className="w-3 h-3 animate-spin text-slate-500" />
          )}
        </div>
        {match.analysis ? (
          <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
            {match.analysis}
          </div>
        ) : match.analysisLoading ? (
          <div className="space-y-2 animate-pulse">
            <div className="h-3 bg-white/5 rounded w-full" />
            <div className="h-3 bg-white/5 rounded w-3/4" />
            <div className="h-3 bg-white/5 rounded w-5/6" />
          </div>
        ) : (
          <p className="text-sm text-slate-500">点击比赛卡片获取 AI 分析</p>
        )}
      </div>
    </div>
  );
}

// ============================================================
// SVG Bracket Tree Visualization
// ============================================================

function BracketTree({ sim, onMatchClick }: {
  sim: TournamentSimulation;
  onMatchClick: (home: string, away: string) => void;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const width = 1000;
  const height = 520;
  const labelOffset = 60;
  const usableWidth = width - labelOffset;
  const roundNames = ['32强', '16强', '8强', '半决赛', '决赛'];
  const rounds = 5;
  const roundWidth = usableWidth / rounds;

  // Get top teams per round for tree layout
  const topTeams = getTopContenders(sim, 32);

  return (
    <div className="overflow-x-auto">
      <svg ref={svgRef} viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[900px]">
        {/* Background */}
        <rect width={width} height={height} fill="transparent" />

        {/* Round headers */}
        {roundNames.map((name, ri) => (
          <text
            key={name}
            x={labelOffset + ri * roundWidth + roundWidth / 2}
            y={22}
            textAnchor="middle"
            fill="#64748B"
            fontSize={11}
            fontWeight={600}
          >
            {name}
          </text>
        ))}

        {/* Match slots */}
        {Array.from({ length: rounds }).map((_, ri) => {
          const matchesInRound = Math.pow(2, 4 - ri);
          const slotGap = (height - 60) / matchesInRound;
          const cx = labelOffset + ri * roundWidth + roundWidth / 2;

          return Array.from({ length: matchesInRound }).map((_, mi) => {
            const cy = 50 + slotGap * mi + slotGap / 2;
            const rectW = 90;
            const rectH = 26;

            // Teams for this slot
            const seed1 = topTeams[mi * 2];
            const seed2 = topTeams[mi * 2 + 1];
            const homeName = seed1?.nameCN?.slice(0, 3) || '—';
            const awayName = seed2?.nameCN?.slice(0, 3) || '—';

            return (
              <g key={`${ri}-${mi}`}>
                {/* Connector lines to next round */}
                {ri < rounds - 1 && (
                  <g>
                    <path
                      d={`M ${cx + rectW / 2} ${cy - rectH / 4}
                          C ${cx + roundWidth * 0.4} ${cy - rectH / 4},
                            ${cx + roundWidth * 0.6} ${cy - slotGap / 2 + rectH / 4},
                            ${cx + roundWidth - rectW / 2} ${cy - slotGap / 2 + rectH / 4}`}
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth={1}
                    />
                    <path
                      d={`M ${cx + rectW / 2} ${cy + rectH / 4}
                          C ${cx + roundWidth * 0.4} ${cy + rectH / 4},
                            ${cx + roundWidth * 0.6} ${cy + slotGap / 2 - rectH / 4},
                            ${cx + roundWidth - rectW / 2} ${cy + slotGap / 2 - rectH / 4}`}
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth={1}
                    />
                  </g>
                )}

                {/* Match box */}
                <rect
                  x={cx - rectW / 2}
                  y={cy - rectH / 2}
                  width={rectW}
                  height={rectH}
                  rx={4}
                  fill="rgba(255,255,255,0.02)"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth={1}
                  className="cursor-pointer hover:fill-white/5"
                />
                <text
                  x={cx}
                  y={cy - 3}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize={9}
                  fontWeight={500}
                >
                  {homeName}
                </text>
                <text
                  x={cx}
                  y={cy + 10}
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize={9}
                  fontWeight={500}
                >
                  {awayName}
                </text>

                {/* Probability indicator (small bar) */}
                {seed1 && seed2 && (
                  <rect
                    x={cx - rectW / 2 + 2}
                    y={cy + rectH / 2 - 3}
                    width={(rectW - 4) * (sim.roundOf16Probs?.[seed1.teamId] || 0.5)}
                    height={1.5}
                    rx={0.75}
                    fill="#00E599"
                    opacity={0.5}
                  />
                )}
              </g>
            );
          });
        })}

        {/* Champion crown */}
        <text
          x={labelOffset + 4 * roundWidth + roundWidth / 2}
          y={50 + (height - 60) / 2 + 15}
          textAnchor="middle"
          fontSize={20}
          fill="#FFD700"
        >
          👑
        </text>
      </svg>
    </div>
  );
}
