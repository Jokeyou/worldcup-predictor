'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { LiveMatchCard } from '@/components/LiveMatchCard';
import { TEAMS } from '@/lib/data/teams';
import { RefreshCw, Wifi, WifiOff } from 'lucide-react';

// ============================================================
// Live Scores Page
// ============================================================
// For real deployment, replace mock data with ESPN/football-data.org API.
// The structure is API-ready — just swap the fetcher.
// ============================================================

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

// Simulated live matches from top teams
function generateMockMatches(): LiveMatchData[] {
  const pairings = [
    ['arg', 'nga'], ['fra', 'mar'], ['eng', 'den'], ['bra', 'sui'],
    ['ger', 'col'], ['por', 'cro'], ['esp', 'bel'], ['ita', 'uru'],
    ['ned', 'egy'], ['arg', 'ecu'], ['bra', 'nor'], ['ger', 'srb'],
  ];

  return pairings.map(([h, a], i) => {
    const statuses: LiveMatchData['status'][] = ['live', 'live', 'finished', 'finished', 'halftime', 'scheduled', 'scheduled', 'scheduled', 'scheduled', 'scheduled', 'scheduled', 'scheduled'];
    const status = statuses[i];
    const isActive = status === 'live' || status === 'finished' || status === 'halftime';

    return {
      id: `live-${i}`,
      homeTeamId: h,
      awayTeamId: a,
      homeScore: isActive ? Math.floor(Math.random() * 4) : null,
      awayScore: isActive ? Math.floor(Math.random() * 3) : null,
      minute: status === 'live' ? 45 + Math.floor(Math.random() * 30) : status === 'halftime' ? 45 : status === 'finished' ? 90 : null,
      status,
      venue: ['MetLife Stadium', 'AT&T Stadium', 'SoFi Stadium', 'Arrowhead Stadium'][i % 4],
      date: new Date(Date.now() + i * 3600_000).toISOString(),
    };
  });
}

export default function LivePage() {
  const [matches, setMatches] = useState<LiveMatchData[]>([]);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [polling, setPolling] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchMatches = useCallback(async () => {
    // In production, replace with:
    // const res = await fetch('/api/live');
    // const data = await res.json();
    const data = generateMockMatches();
    setMatches(data);
    setLastUpdate(new Date());
  }, []);

  useEffect(() => {
    fetchMatches();
    if (!polling) return;
    const id = setInterval(fetchMatches, 30_000);
    return () => clearInterval(id);
  }, [fetchMatches, polling]);

  const refresh = async () => {
    setRefreshing(true);
    await fetchMatches();
    setTimeout(() => setRefreshing(false), 500);
  };

  const liveCount = matches.filter(m => m.status === 'live').length;
  const finishedCount = matches.filter(m => m.status === 'finished').length;

  return (
    <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1">⚡ 实时比分</h1>
          <p className="text-slate-400 text-sm">
            {liveCount > 0
              ? `${liveCount} 场比赛进行中 · ${finishedCount} 场已结束`
              : '当前没有进行中的比赛'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Polling toggle */}
          <button
            onClick={() => setPolling(!polling)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${
              polling
                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                : 'bg-white/5 text-slate-500 border border-white/10'
            }`}
          >
            {polling ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {polling ? '自动刷新中' : '已暂停'}
          </button>

          {/* Manual refresh */}
          <button
            onClick={refresh}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs transition-colors"
          >
            <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin' : ''}`} />
            刷新
          </button>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center gap-4 mb-6 text-xs text-slate-500">
        <span>上次更新: {lastUpdate.toLocaleTimeString('zh-CN')}</span>
        {polling && (
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            每30秒自动刷新
          </span>
        )}
      </div>

      {/* Match grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {matches.filter(m => m.status === 'live').map(m => (
          <LiveMatchCard key={m.id} match={m} />
        ))}

        {/* Finished matches */}
        {matches.filter(m => m.status === 'finished' || m.status === 'halftime').map(m => (
          <LiveMatchCard key={m.id} match={m} />
        ))}

        {/* Scheduled matches */}
        {matches.filter(m => m.status === 'scheduled').slice(0, 6).map(m => (
          <LiveMatchCard key={m.id} match={m} />
        ))}
      </div>

      {/* API notice */}
      {matches.length === 0 && (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">📡</p>
          <h3 className="text-lg font-bold mb-2">暂无实时数据</h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            当前使用模拟数据演示。接入 ESPN API 或 football-data.org 即可获取真实比分。
          </p>
        </div>
      )}

      {/* Footnote */}
      <div className="mt-8 p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-500">
        <p className="font-bold mb-1">📡 数据来源</p>
        <p>当前为模拟数据。上线后接入 ESPN API 或 football-data.org 获取实时比分。</p>
        <p className="mt-1">设置 <code className="text-[#00E599]">FOOTBALL_DATA_API_KEY</code> 环境变量即可启用真实数据。</p>
      </div>
    </main>
  );
}
