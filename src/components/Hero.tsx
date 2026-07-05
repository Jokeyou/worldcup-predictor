'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TEAMS } from '@/lib/data/teams';
import { runTournamentSimulation, getTopContenders } from '@/lib/prediction/simulation';
import { formatProbability } from '@/lib/utils';
import type { TournamentSimulation } from '@/lib/types';

export function Hero() {
  const [sim, setSim] = useState<TournamentSimulation | null>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Use precomputed simulation data (consistent with bracket page & API)
    fetch('/data/simulation.json')
      .then(r => r.json())
      .then(data => {
        setSim(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback: run fresh simulation
        const result = runTournamentSimulation((pct) => setProgress(pct));
        setSim(result);
        setLoading(false);
      });
  }, []);

  const contenders = useMemo(() => (sim ? getTopContenders(sim, 8) : []), [sim]);
  const maxProb = contenders[0]?.prob || 0.15;

  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00E599]/10 border border-[#00E599]/20 text-[#00E599] text-sm mb-6">
            <span className="live-dot w-2 h-2 rounded-full bg-[#00E599]" />
            蒙特卡洛 {loading ? '模拟中...' : `${sim?.simulations?.toLocaleString() || '10,000'} 次模拟完成`}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            <span className="bg-gradient-to-r from-[#FFD700] via-white to-[#00E599] bg-clip-text text-transparent">
              AI 预测 2026 世界杯冠军
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
            Elo 评分 × Dixon-Coles Poisson × 蒙特卡洛 20,000 次模拟，AI 辅助分析 48 支球队夺冠概率
          </p>
        </motion.div>

        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center gap-4 py-12">
            <div className="w-64 h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00E599] to-[#FFD700] rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="text-sm text-slate-500">正在运行 {sim?.simulations || 10000} 次模拟...</p>
          </div>
        )}

        {/* Top contenders */}
        {!loading && contenders.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {contenders.map((team, i) => (
              <motion.div
                key={team.teamId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className={`card-glass p-5 relative overflow-hidden ${
                  i === 0 ? 'ring-1 ring-[#FFD700]/30' : ''
                }`}
              >
                {i === 0 && (
                  <div className="absolute top-2 right-3 text-[#FFD700] text-lg">👑</div>
                )}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{team.flag}</span>
                  <div>
                    <p className="font-bold">{team.nameCN}</p>
                    <p className="text-xs text-slate-500">{team.name}</p>
                  </div>
                </div>

                <div className="flex items-end gap-2 mb-2">
                  <span className="text-2xl font-bold text-[#FFD700] count-up">
                    {formatProbability(team.prob)}
                  </span>
                  <span className="text-xs text-slate-500 mb-1">夺冠概率</span>
                </div>

                {/* Probability bar */}
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="prob-bar h-full rounded-full bg-gradient-to-r from-[#00E599] to-[#FFD700]"
                    style={{ '--bar-width': `${(team.prob / maxProb) * 100}%` } as React.CSSProperties}
                  />
                </div>

                {/* Mini stats */}
                <div className="flex gap-3 mt-3 text-xs text-slate-500">
                  <span>Elo: {TEAMS.find(t => t.id === team.teamId)?.eloRating || '—'}</span>
                  <span>FIFA #{TEAMS.find(t => t.id === team.teamId)?.fifaRanking || '—'}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-3 mt-10"
        >
          <a
            href="/bracket"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#B8960C] text-black font-semibold hover:opacity-90 transition-opacity"
          >
            🔮 查看淘汰赛预测
          </a>
          <a
            href="/teams"
            className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-colors"
          >
            ⚽ 球队深度分析
          </a>
        </motion.div>
      </div>
    </section>
  );
}
