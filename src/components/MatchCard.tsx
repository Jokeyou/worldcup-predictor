'use client';

import { motion } from 'framer-motion';
import { getTeam } from '@/lib/data/teams';
import { predictMatch } from '@/lib/prediction/simulation';
import { detectUpset } from '@/lib/prediction/upset';
import { BadgeChip } from '@/components/UpsetBadge';
import { formatProbability, stageLabel } from '@/lib/utils';
import type { Match, MatchPrediction } from '@/lib/types';

interface MatchCardProps {
  match: Match;
  prediction?: MatchPrediction;
}

export function MatchCard({ match, prediction: predProp }: MatchCardProps) {
  const home = getTeam(match.homeTeamId);
  const away = getTeam(match.awayTeamId);
  if (!home || !away) return null;

  const prediction = predProp || predictMatch(match.homeTeamId, match.awayTeamId, match.stage);

  const isKnockout = match.stage !== 'group';
  const homeW = prediction.homeWinProb * 100;
  const awayW = prediction.awayWinProb * 100;
  const drawW = prediction.drawProb * 100;
  const upset = detectUpset(match.homeTeamId, match.awayTeamId, match.stage);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-glass p-5"
    >
      {/* Stage & Venue */}
      <div className="flex items-center justify-between mb-4 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-white/5">{stageLabel(match.stage)}</span>
          {upset && upset.badges.slice(0, 1).map((b, i) => <BadgeChip key={i} badge={b} />)}
        </div>
        <span>{match.venue}</span>
      </div>

      {/* Teams */}
      <div className="flex items-center justify-between mb-4">
        {/* Home */}
        <div className="flex flex-col items-center flex-1 gap-2">
          <span className="text-3xl">{home.flag}</span>
          <span className="font-bold text-sm">{home.nameCN}</span>
          <span className="text-xs text-slate-500">{home.name}</span>
        </div>

        {/* VS / Score */}
        <div className="flex flex-col items-center px-4">
          {match.status === 'finished' ? (
            <div className="text-2xl font-bold">
              {match.homeScore} - {match.awayScore}
            </div>
          ) : match.status === 'live' ? (
            <div className="flex items-center gap-2">
              <span className="live-dot w-2 h-2 rounded-full bg-red-500" />
              <span className="text-xl font-bold text-red-400">
                {match.homeScore} - {match.awayScore}
              </span>
            </div>
          ) : (
            <span className="text-lg font-bold text-slate-500">VS</span>
          )}
          <span className="text-xs text-slate-500 mt-1">
            {match.status === 'scheduled' ? new Date(match.date).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}
          </span>
        </div>

        {/* Away */}
        <div className="flex flex-col items-center flex-1 gap-2">
          <span className="text-3xl">{away.flag}</span>
          <span className="font-bold text-sm">{away.nameCN}</span>
          <span className="text-xs text-slate-500">{away.name}</span>
        </div>
      </div>

      {/* Prediction Bars */}
      {match.status === 'scheduled' && (
        <div className="space-y-2">
          {/* Home win bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>{home.nameCN} 胜</span>
              <span className="font-mono font-bold text-[#00E599]">{homeW.toFixed(1)}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="prob-bar h-full bg-[#00E599] rounded-full"
                style={{ '--bar-width': `${homeW}%` } as React.CSSProperties}
              />
            </div>
          </div>

          {/* Draw bar (only for group stage) */}
          {!isKnockout && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>平局</span>
                <span className="font-mono text-slate-400">{drawW.toFixed(1)}%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="prob-bar h-full bg-slate-500 rounded-full"
                  style={{ '--bar-width': `${drawW}%` } as React.CSSProperties}
                />
              </div>
            </div>
          )}

          {/* Away win bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>{away.nameCN} 胜</span>
              <span className="font-mono font-bold text-blue-400">{awayW.toFixed(1)}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="prob-bar h-full bg-blue-400 rounded-full"
                style={{ '--bar-width': `${awayW}%` } as React.CSSProperties}
              />
            </div>
          </div>

          {/* Expected goals */}
          <div className="flex justify-between text-xs text-slate-500 mt-2 pt-2 border-t border-white/5">
            <span>预期进球 xG</span>
            <span className="font-mono">{prediction.expectedGoals.home.toFixed(1)} — {prediction.expectedGoals.away.toFixed(1)}</span>
          </div>
          <div className="text-xs text-slate-500">
            最可能比分：<span className="text-white font-mono">{prediction.mostLikelyScore}</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
