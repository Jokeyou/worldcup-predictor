'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEAMS, GROUPS, getTeamsByGroup } from '@/lib/data/teams';
import { TeamRadar } from '@/components/TeamRadar';
import { runTournamentSimulation, getTopContenders } from '@/lib/prediction/simulation';
import { formatProbability } from '@/lib/utils';
import { Search, ChevronDown } from 'lucide-react';

export default function TeamsPage() {
  const [search, setSearch] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);
  const [compareTeam, setCompareTeam] = useState<string | null>(null);
  const [sim, setSim] = useState(() => {
    if (typeof window !== 'undefined') {
      const s = sessionStorage.getItem('hero_sim');
      return s ? JSON.parse(s) : null;
    }
    return null;
  });

  const filtered = TEAMS.filter(t => {
    if (selectedGroup && t.group !== selectedGroup) return false;
    if (search) {
      const q = search.toLowerCase();
      return t.name.toLowerCase().includes(q) || t.nameCN.includes(q) || t.fifaCode.toLowerCase().includes(q);
    }
    return true;
  });

  const selected = TEAMS.find(t => t.id === selectedTeam);
  const compare = TEAMS.find(t => t.id === compareTeam);

  return (
    <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
      <h1 className="text-3xl font-bold mb-2">⚽ 球队深度分析</h1>
      <p className="text-slate-400 mb-8">48支球队详细数据、雷达图对比、夺冠概率</p>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="搜索球队..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#00E599]/50 outline-none text-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          <button
            onClick={() => setSelectedGroup(null)}
            className={`px-3 py-2 rounded-lg text-xs whitespace-nowrap ${!selectedGroup ? 'bg-[#00E599] text-black font-bold' : 'bg-white/5 hover:bg-white/10'}`}
          >
            全部
          </button>
          {GROUPS.map(g => (
            <button
              key={g}
              onClick={() => setSelectedGroup(g)}
              className={`px-3 py-2 rounded-lg text-xs whitespace-nowrap ${selectedGroup === g ? 'bg-[#00E599] text-black font-bold' : 'bg-white/5 hover:bg-white/10'}`}
            >
              {g}组
            </button>
          ))}
        </div>
      </div>

      {/* Team Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mb-12">
        {filtered.map(team => {
          const prob = sim?.championProbs?.[team.id] || 0;
          return (
            <motion.button
              key={team.id}
              layout
              onClick={() => setSelectedTeam(selectedTeam === team.id ? null : team.id)}
              className={`card-glass p-4 text-left transition-all ${
                selectedTeam === team.id ? 'ring-1 ring-[#00E599]/50' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{team.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-bold truncate">{team.nameCN}</div>
                  <div className="text-xs text-slate-500">{team.name} · FIFA #{team.fifaRanking}</div>
                </div>
                {prob > 0 && (
                  <div className="text-right">
                    <div className="text-xs text-[#FFD700] font-mono font-bold">{formatProbability(prob)}</div>
                    <div className="text-[10px] text-slate-600">夺冠</div>
                  </div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Team Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="card-glass p-6 sm:p-8 mb-8"
          >
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left: Team Info */}
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-5xl">{selected.flag}</span>
                  <div>
                    <h2 className="text-2xl font-bold">{selected.nameCN}</h2>
                    <p className="text-slate-400">{selected.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs text-slate-500">FIFA 排名</div>
                    <div className="text-xl font-bold">#{selected.fifaRanking}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs text-slate-500">Elo 评分</div>
                    <div className="text-xl font-bold">{selected.eloRating}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs text-slate-500">小组</div>
                    <div className="text-xl font-bold">{selected.group} 组</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs text-slate-500">足联</div>
                    <div className="text-xl font-bold">{selected.confederation}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <h3 className="font-bold mb-2">⭐ 核心球员</h3>
                  <div className="flex flex-wrap gap-2">
                    {selected.keyPlayers.map(p => (
                      <span key={p} className="px-3 py-1 rounded-full bg-[#FFD700]/10 text-[#FFD700] text-xs">{p}</span>
                    ))}
                  </div>
                </div>

                {/* Compare selector */}
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">对比球队</label>
                  <select
                    value={compareTeam || ''}
                    onChange={e => setCompareTeam(e.target.value || null)}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm outline-none"
                  >
                    <option value="">选择对比球队...</option>
                    {TEAMS.filter(t => t.id !== selected.id).map(t => (
                      <option key={t.id} value={t.id}>{t.flag} {t.nameCN} ({t.name})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Right: Radar Chart */}
              <div className="flex flex-col items-center">
                <h3 className="font-bold mb-2 self-start">📊 能力雷达图</h3>
                <TeamRadar team={selected} compareTeam={compare} size={320} />
                <div className="flex gap-4 mt-2 text-xs text-slate-500">
                  <span>进攻</span><span>防守</span><span>中场</span><span>经验</span><span>状态</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
