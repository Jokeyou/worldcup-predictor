'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getTeam } from '@/lib/data/teams';
import { predictMatch } from '@/lib/prediction/simulation';
import { detectUpset } from '@/lib/prediction/upset';
import { BadgeChip } from '@/components/UpsetBadge';
import { formatProbability } from '@/lib/utils';
import { Activity, Clock } from 'lucide-react';

interface LiveMatchData {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number | null;
  awayScore: number | null;
  minute: number | null;
  status: 'scheduled' | 'live' | 'finished' | 'halftime';
  venue: string;
  date: string;
}

interface LiveMatchCardProps {
  match: LiveMatchData;
}

export function LiveMatchCard({ match }: LiveMatchCardProps) {
  const [elapsed, setElapsed] = useState('');
  const home = getTeam(match.homeTeamId);
  const away = getTeam(match.awayTeamId);
  if (!home || !away) return null;

  const prediction = predictMatch(match.homeTeamId, match.awayTeamId, 'knockout');
  const upset = detectUpset(match.homeTeamId, match.awayTeamId, 'knockout');
  const isLive = match.status === 'live';
  const isFinished = match.status === 'finished';
  const isHalftime = match.status === 'halftime';

  // Live minute counter
  useEffect(() => {
    if (!isLive || !match.minute) return;
    const started = Date.now() - (match.minute || 0) * 60_000;
    const tick = () => {
      const mins = Math.floor((Date.now() - started) / 60_000);
      if (mins > 90) {
        const extra = mins - 90;
        setElapsed(`90+${extra}'`);
      } else {
        setElapsed(`${mins}'`);
      }
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [isLive, match.minute]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card-glass p-5 relative overflow-hidden ${
        isLive ? 'ring-1 ring-red-500/20' : ''
      }`}
    >
      {/* Status bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {isLive && (
            <>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              <span className="text-xs font-bold text-red-400 uppercase">
                LIVE {elapsed || `${match.minute}'`}
              </span>
            </>
          )}
          {isHalftime && (
            <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
              <Clock className="w-3 h-3" /> 中场休息
            </span>
          )}
          {isFinished && (
            <span className="text-xs text-slate-500 flex items-center gap-1">
              已结束 · {new Date(match.date).toLocaleDateString('zh-CN', {
                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
              })}
            </span>
          )}
          {isHalftime && (
            <span className="text-xs text-amber-400 flex items-center gap-1">
              中场 · {new Date(match.date).toLocaleDateString('zh-CN', {
                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
              })}
            </span>
          )}
          {match.status === 'scheduled' && (
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {new Date(match.date).toLocaleDateString('zh-CN', {
                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
              })}
            </span>
          )}
        </div>
        {upset && (
          <div className="flex gap-1">
            {upset.badges.map((b, i) => <BadgeChip key={i} badge={b} />)}
          </div>
        )}
      </div>

      {/* Teams + Score */}
      <div className="flex items-center justify-between">
        {/* Home */}
        <div className="flex flex-col items-center flex-1 gap-2">
          <span className="text-3xl">{home.flag}</span>
          <span className="font-bold text-sm">{home.nameCN}</span>
          <span className="text-[10px] text-slate-500">Elo {home.eloRating}</span>
        </div>

        {/* Score / VS */}
        <div className="flex flex-col items-center px-4 min-w-[5rem]">
          {isLive || isFinished || isHalftime ? (
            <div className="text-center">
              <div className={`text-3xl font-bold tabular-nums ${
                isLive ? 'text-white' : 'text-slate-300'
              }`}>
                {match.homeScore ?? 0} — {match.awayScore ?? 0}
              </div>
              {isLive && (
                <div className="flex items-center justify-center gap-1 mt-1">
                  <Activity className="w-3 h-3 text-red-400" />
                  <span className="text-[10px] text-red-400 font-medium">{elapsed || `${match.minute}'`}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center">
              <span className="text-lg font-bold text-slate-500">VS</span>
              <div className="text-[10px] text-slate-600 mt-1">{match.venue}</div>
            </div>
          )}
        </div>

        {/* Away */}
        <div className="flex flex-col items-center flex-1 gap-2">
          <span className="text-3xl">{away.flag}</span>
          <span className="font-bold text-sm">{away.nameCN}</span>
          <span className="text-[10px] text-slate-500">Elo {away.eloRating}</span>
        </div>
      </div>

      {/* Pre-match prediction */}
      {match.status === 'scheduled' && (
        <div className="mt-4 pt-3 border-t border-white/5">
          <div className="flex items-center gap-2">
            <div className="flex-1 text-right">
              <span className="text-xs font-mono text-[#00E599]">
                {(prediction.homeWinProb * 100).toFixed(0)}%
              </span>
            </div>
            <span className="text-[10px] text-slate-600">胜率预测</span>
            <div className="flex-1">
              <span className="text-xs font-mono text-blue-400">
                {(prediction.awayWinProb * 100).toFixed(0)}%
              </span>
            </div>
          </div>
          <div className="flex h-1.5 bg-white/5 rounded-full overflow-hidden mt-1">
            <div
              className="h-full bg-[#00E599]"
              style={{ width: `${prediction.homeWinProb * 100}%` }}
            />
            <div
              className="h-full bg-blue-400"
              style={{ width: `${prediction.awayWinProb * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Live win probability update */}
      {(isLive || isFinished) && (
        <div className="mt-4 pt-3 border-t border-white/5">
          <div className="text-[10px] text-slate-500 mb-1">AI 赛前预测</div>
          <div className="flex items-center gap-2 text-[10px] font-mono">
            <span className="text-[#00E599]">{home.nameCN} {(prediction.homeWinProb * 100).toFixed(0)}%</span>
            <span className="text-slate-600">—</span>
            <span className="text-blue-400">{away.nameCN} {(prediction.awayWinProb * 100).toFixed(0)}%</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}

/** Polling hook for live data */
export function useLivePolling<T>(
  fetcher: () => Promise<T | null>,
  intervalMs: number = 30_000
): { data: T | null; error: string | null } {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const poll = async () => {
      try {
        const result = await fetcher();
        if (active) {
          setData(result);
          setError(null);
        }
      } catch (err: any) {
        if (active) setError(err.message);
      }
    };

    poll();
    const id = setInterval(poll, intervalMs);
    return () => { active = false; clearInterval(id); };
  }, [intervalMs]);

  return { data, error };
}
