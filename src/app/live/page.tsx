'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { LiveMatchCard } from '@/components/LiveMatchCard';
import { BracketWheel } from '@/components/BracketWheel';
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

// ============================================================
// REAL World Cup 2026 match results (as of 2026-07-05)
// Source: FIFA.com / AS.com / ESPN
// ============================================================

interface RealMatch {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number | null;
  awayScore: number | null;
  status: LiveMatchData['status'];
  stage: string;
  venue: string;
  date: string;
  minute?: number;
}

const REAL_MATCHES: RealMatch[] = [
  // ── Round of 16 (已完成) ──
  {
    id: 'r16-1', homeTeamId: 'mar', awayTeamId: 'can', homeScore: 3, awayScore: 0,
    status: 'finished', stage: '16强', venue: 'AT&T Stadium, Dallas', date: '2026-07-04T20:00:00Z',
  },
  {
    id: 'r16-2', homeTeamId: 'fra', awayTeamId: 'par', homeScore: 1, awayScore: 0,
    status: 'finished', stage: '16强', venue: 'MetLife Stadium, New York', date: '2026-07-04T16:00:00Z',
  },

  // ── Round of 16 (即将进行) ──
  {
    id: 'r16-3', homeTeamId: 'bra', awayTeamId: 'nor', homeScore: null, awayScore: null,
    status: 'scheduled', stage: '16强', venue: 'SoFi Stadium, Los Angeles', date: '2026-07-05T20:00:00Z',
  },
  {
    id: 'r16-4', homeTeamId: 'mex', awayTeamId: 'eng', homeScore: null, awayScore: null,
    status: 'scheduled', stage: '16强', venue: 'Arrowhead Stadium, Kansas City', date: '2026-07-05T16:00:00Z',
  },
  {
    id: 'r16-5', homeTeamId: 'por', awayTeamId: 'esp', homeScore: null, awayScore: null,
    status: 'scheduled', stage: '16强', venue: 'MetLife Stadium, New York', date: '2026-07-06T20:00:00Z',
  },
  {
    id: 'r16-6', homeTeamId: 'usa', awayTeamId: 'bel', homeScore: null, awayScore: null,
    status: 'scheduled', stage: '16强', venue: 'AT&T Stadium, Dallas', date: '2026-07-06T16:00:00Z',
  },
  {
    id: 'r16-7', homeTeamId: 'arg', awayTeamId: 'egy', homeScore: null, awayScore: null,
    status: 'scheduled', stage: '16强', venue: 'SoFi Stadium, Los Angeles', date: '2026-07-07T20:00:00Z',
  },
  {
    id: 'r16-8', homeTeamId: 'sui', awayTeamId: 'col', homeScore: null, awayScore: null,
    status: 'scheduled', stage: '16强', venue: 'Arrowhead Stadium, Kansas City', date: '2026-07-07T16:00:00Z',
  },

  // ── Round of 32 (已完成，精选) ──
  {
    id: 'r32-1', homeTeamId: 'can', awayTeamId: 'rsa', homeScore: 1, awayScore: 0,
    status: 'finished', stage: '32强', venue: 'BMO Field, Toronto', date: '2026-07-01T20:00:00Z',
  },
  {
    id: 'r32-2', homeTeamId: 'bra', awayTeamId: 'jpn', homeScore: 2, awayScore: 1,
    status: 'finished', stage: '32强', venue: 'SoFi Stadium, Los Angeles', date: '2026-07-01T16:00:00Z',
  },
  {
    id: 'r32-3', homeTeamId: 'par', awayTeamId: 'ger', homeScore: 1, awayScore: 1,
    status: 'finished', stage: '32强', venue: 'MetLife Stadium, New York', date: '2026-07-01T12:00:00Z',
  },
  {
    id: 'r32-4', homeTeamId: 'mar', awayTeamId: 'ned', homeScore: 1, awayScore: 1,
    status: 'finished', stage: '32强', venue: 'AT&T Stadium, Dallas', date: '2026-06-30T20:00:00Z',
  },
  {
    id: 'r32-5', homeTeamId: 'nor', awayTeamId: 'civ', homeScore: 2, awayScore: 1,
    status: 'finished', stage: '32强', venue: 'Arrowhead Stadium, Kansas City', date: '2026-06-30T16:00:00Z',
  },
  {
    id: 'r32-6', homeTeamId: 'fra', awayTeamId: 'swe', homeScore: 3, awayScore: 0,
    status: 'finished', stage: '32强', venue: 'MetLife Stadium, New York', date: '2026-06-30T12:00:00Z',
  },
  {
    id: 'r32-7', homeTeamId: 'mex', awayTeamId: 'ecu', homeScore: 2, awayScore: 0,
    status: 'finished', stage: '32强', venue: 'Estadio Azteca, Mexico City', date: '2026-06-29T20:00:00Z',
  },
  {
    id: 'r32-8', homeTeamId: 'eng', awayTeamId: 'cod', homeScore: 2, awayScore: 1,
    status: 'finished', stage: '32强', venue: 'Arrowhead Stadium, Kansas City', date: '2026-06-29T16:00:00Z',
  },
  {
    id: 'r32-9', homeTeamId: 'bel', awayTeamId: 'sen', homeScore: 3, awayScore: 2,
    status: 'finished', stage: '32强', venue: 'AT&T Stadium, Dallas', date: '2026-06-29T12:00:00Z',
  },
  {
    id: 'r32-10', homeTeamId: 'usa', awayTeamId: 'bih', homeScore: 2, awayScore: 0,
    status: 'finished', stage: '32强', venue: 'SoFi Stadium, Los Angeles', date: '2026-06-28T20:00:00Z',
  },
  {
    id: 'r32-11', homeTeamId: 'esp', awayTeamId: 'aut', homeScore: 3, awayScore: 0,
    status: 'finished', stage: '32强', venue: 'MetLife Stadium, New York', date: '2026-06-28T16:00:00Z',
  },
  {
    id: 'r32-12', homeTeamId: 'por', awayTeamId: 'cro', homeScore: 2, awayScore: 1,
    status: 'finished', stage: '32强', venue: 'Arrowhead Stadium, Kansas City', date: '2026-06-28T12:00:00Z',
  },
  {
    id: 'r32-13', homeTeamId: 'sui', awayTeamId: 'alg', homeScore: 2, awayScore: 0,
    status: 'finished', stage: '32强', venue: 'BMO Field, Toronto', date: '2026-06-27T20:00:00Z',
  },
  {
    id: 'r32-14', homeTeamId: 'egy', awayTeamId: 'aus', homeScore: 1, awayScore: 1,
    status: 'finished', stage: '32强', venue: 'AT&T Stadium, Dallas', date: '2026-06-27T16:00:00Z',
  },
  {
    id: 'r32-15', homeTeamId: 'arg', awayTeamId: 'cpv', homeScore: 3, awayScore: 2,
    status: 'finished', stage: '32强', venue: 'MetLife Stadium, New York', date: '2026-06-27T12:00:00Z',
  },
  {
    id: 'r32-16', homeTeamId: 'col', awayTeamId: 'gha', homeScore: 1, awayScore: 0,
    status: 'finished', stage: '32强', venue: 'SoFi Stadium, Los Angeles', date: '2026-06-26T20:00:00Z',
  },
];

function generateMatchData(): LiveMatchData[] {
  return REAL_MATCHES.map(m => ({
    id: m.id, homeTeamId: m.homeTeamId, awayTeamId: m.awayTeamId,
    homeScore: m.homeScore, awayScore: m.awayScore,
    status: m.status, venue: m.venue, date: m.date,
    minute: m.status === 'finished' ? 90 : m.status === 'live' ? (m.minute || 65) : null,
  }));
}

export default function LivePage() {
  const [matches, setMatches] = useState<LiveMatchData[]>([]);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [polling, setPolling] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchMatches = useCallback(async () => {
    // In production, replace with:
    // const res = await fetch('/api/live');
    // const data = await res.json();
    const data = generateMatchData();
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

      {/* 🏟️ 淘汰赛对阵轮盘 */}
      <BracketWheel />

      {/* Status bar */}
      <div className="flex items-center gap-4 mb-6 text-xs text-slate-500">
        <span>上次更新: {lastUpdate ? lastUpdate.toLocaleTimeString('zh-CN') : '加载中…'}</span>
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
            比赛数据加载失败，请刷新页面重试。
          </p>
        </div>
      )}

      {/* Footnote */}
      <div className="mt-8 p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-500">
        <p className="font-bold mb-1">📡 数据来源</p>
        <p>32强 + 16强部分场次为真实赛果（来源：FIFA.com / AS.com / ESPN）。</p>
        <p>其余场次及未来轮次为 Elo 评分 + Dixon-Coles Poisson 模型预测，仅供娱乐参考，不构成博彩建议。</p>
        <p className="mt-1">接入 <code className="text-[#00E599]">FOOTBALL_DATA_API_KEY</code> 可获取实时比分推送。</p>
      </div>
    </main>
  );
}
