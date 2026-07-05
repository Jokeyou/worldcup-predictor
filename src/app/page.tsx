'use client';

import { Hero } from '@/components/Hero';
import { MatchCard } from '@/components/MatchCard';
import { TEAMS, GROUPS, getTeamsByGroup } from '@/lib/data/teams';
import { predictMatch } from '@/lib/prediction/simulation';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, Target, Zap } from 'lucide-react';
import type { Match } from '@/lib/types';

// Real R16 matches (completed + scheduled as of July 5, 2026)
const FEATURED_MATCHES: Match[] = [
  { id: 'r16-1', homeTeamId: 'mar', awayTeamId: 'can', homeScore: 3, awayScore: 0, date: '2026-07-04T20:00:00Z', stage: 'round_of_16', status: 'finished', venue: 'AT&T Stadium', city: 'Dallas' },
  { id: 'r16-2', homeTeamId: 'fra', awayTeamId: 'par', homeScore: 1, awayScore: 0, date: '2026-07-04T16:00:00Z', stage: 'round_of_16', status: 'finished', venue: 'MetLife Stadium', city: 'New York' },
  { id: 'r16-3', homeTeamId: 'bra', awayTeamId: 'nor', date: '2026-07-05T20:00:00Z', stage: 'round_of_16', status: 'scheduled', venue: 'SoFi Stadium', city: 'Los Angeles' },
  { id: 'r16-4', homeTeamId: 'mex', awayTeamId: 'eng', date: '2026-07-05T16:00:00Z', stage: 'round_of_16', status: 'scheduled', venue: 'Arrowhead Stadium', city: 'Kansas City' },
];

const FEATURES = [
  { icon: Trophy, title: '蒙特卡洛模拟', desc: '10,000次全量赛事模拟，覆盖所有可能对阵路径' },
  { icon: TrendingUp, title: 'Elo + Poisson', desc: '基于国际足球历史数据训练的 Dixon-Coles 双变量 Poisson 模型' },
  { icon: Target, title: '历史数据驱动', desc: 'FIFA 官方排名 + 国际赛事历史数据校准 Elo 评分体系' },
  { icon: Zap, title: 'AI 辅助分析', desc: 'LLM 深度战术解读，解读每场关键对决（可接入 Claude API）' },
];

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-glass p-5"
            >
              <f.icon className="w-8 h-8 text-[#00E599] mb-3" />
              <h3 className="font-bold mb-1">{f.title}</h3>
              <p className="text-sm text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Matches */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">🔥 热门预测比赛</h2>
          <a href="/bracket" className="text-sm text-[#00E599] hover:underline">查看完整对阵 →</a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURED_MATCHES.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </section>

      {/* Method teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="card-glass p-6 sm:p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">🧬 我们的方法论</h2>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-sm text-slate-400 mb-6">
            <span className="px-3 py-1 rounded-full bg-white/5">FIFA 世界排名</span>
            <span>→</span>
            <span className="px-3 py-1 rounded-full bg-white/5">Elo 评分系统</span>
            <span>→</span>
            <span className="px-3 py-1 rounded-full bg-white/5">预期进球 xG</span>
            <span>→</span>
            <span className="px-3 py-1 rounded-full bg-white/5">Dixon-Coles Poisson</span>
            <span>→</span>
            <span className="px-3 py-1 rounded-full bg-[#00E599]/10 text-[#00E599]">蒙特卡洛 10,000 次</span>
          </div>
          <a href="/methodology" className="text-sm text-[#00E599] hover:underline">了解更多 →</a>
        </div>
      </section>
    </main>
  );
}
