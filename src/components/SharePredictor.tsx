'use client';

import { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { toPng } from 'html-to-image';
import { TEAMS, getTeam } from '@/lib/data/teams';
import { Share2, Download, RotateCcw, Trophy } from 'lucide-react';

type BracketPick = {
  r32: string[];    // 16 winners from R32
  r16: string[];    // 8 winners
  qf: string[];     // 4 winners
  sf: string[];     // 2 winners
  champion: string; // 1 winner
};

const EMPTY_PICKS: BracketPick = {
  r32: Array(16).fill(''),
  r16: Array(8).fill(''),
  qf: Array(4).fill(''),
  sf: Array(2).fill(''),
  champion: '',
};

// Top 8 teams as default R32 participants for quick pick
const DEFAULT_R32: string[] = [
  'arg', 'ned', 'fra', 'usa', 'eng', 'mar', 'bra', 'nor',
  'ger', 'col', 'por', 'cro', 'esp', 'bel', 'ita', 'uru',
];

export function SharePredictor() {
  const [picks, setPicks] = useState<BracketPick>(EMPTY_PICKS);
  const [generating, setGenerating] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const selectWinner = useCallback((round: keyof BracketPick, index: number, teamId: string) => {
    setPicks(prev => {
      const next = { ...prev };
      if (round === 'champion') {
        next.champion = teamId;
      } else {
        const arr = [...prev[round] as string[]];
        arr[index] = teamId;
        (next as any)[round] = arr;
      }
      return next;
    });
  }, []);

  const reset = () => setPicks(EMPTY_PICKS);

  const generateImage = async () => {
    if (!cardRef.current) return;
    setGenerating(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        quality: 0.95,
        pixelRatio: 2,
        backgroundColor: '#0A0E17',
      });
      setImageUrl(dataUrl);
    } catch (err) {
      console.error('Failed to generate image:', err);
    }
    setGenerating(false);
  };

  const download = () => {
    if (!imageUrl) return;
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = 'worldcup-2026-my-prediction.png';
    a.click();
  };

  const share = async () => {
    if (!imageUrl) return;
    if (navigator.share) {
      const blob = await (await fetch(imageUrl)).blob();
      const file = new File([blob], 'prediction.png', { type: 'image/png' });
      await navigator.share({
        title: '我的 2026 世界杯预测',
        text: '来看看我的世界杯淘汰赛预测！你觉得谁会是冠军？',
        files: [file],
      });
    }
  };

  const champion = getTeam(picks.champion);

  // R32 participants: use top 16 Elo teams
  const r32Teams = DEFAULT_R32;

  return (
    <div className="space-y-6">
      {/* Interactive Bracket Picker */}
      <div className="card-glass p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">🔮 你的淘汰赛预测</h3>
          <button onClick={reset} className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors">
            <RotateCcw className="w-3 h-3" /> 重置
          </button>
        </div>

        {/* Round of 32 */}
        <RoundSection title="32强 (16场)" matchCount={8} highlight>
          {Array.from({ length: 8 }).map((_, i) => {
            const h = r32Teams[i * 2];
            const a = r32Teams[i * 2 + 1];
            const winner = picks.r32[i];
            return (
              <MatchSlot
                key={`r32-${i}`}
                home={h} away={a}
                selected={winner}
                onSelect={(id) => selectWinner('r32', i, id)}
              />
            );
          })}
        </RoundSection>

        {/* Round of 16 */}
        <RoundSection title="16强 (8场)" matchCount={4}>
          {Array.from({ length: 4 }).map((_, i) => {
            const h = picks.r32[i * 2];
            const a = picks.r32[i * 2 + 1];
            const winner = picks.r16[i];
            return (
              <MatchSlot
                key={`r16-${i}`}
                home={h} away={a}
                selected={winner}
                onSelect={(id) => selectWinner('r16', i, id)}
              />
            );
          })}
        </RoundSection>

        {/* Quarter-finals */}
        <RoundSection title="1/4决赛 (4场)" matchCount={2}>
          {Array.from({ length: 2 }).map((_, i) => {
            const h = picks.r16[i * 2];
            const a = picks.r16[i * 2 + 1];
            const winner = picks.qf[i];
            return (
              <MatchSlot
                key={`qf-${i}`}
                home={h} away={a}
                selected={winner}
                onSelect={(id) => selectWinner('qf', i, id)}
              />
            );
          })}
        </RoundSection>

        {/* Semi-finals */}
        <RoundSection title="半决赛 (2场)" matchCount={1}>
          {Array.from({ length: 1 }).map((_, i) => {
            const h = picks.qf[i * 2];
            const a = picks.qf[i * 2 + 1];
            const winner = picks.sf[i];
            return (
              <MatchSlot
                key={`sf-${i}`}
                home={h} away={a}
                selected={winner}
                onSelect={(id) => selectWinner('sf', i, id)}
              />
            );
          })}
        </RoundSection>

        {/* Final */}
        <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-[#FFD700]/10 to-[#B8960C]/10 border border-[#FFD700]/20">
          <div className="text-xs text-[#FFD700] font-bold mb-3 text-center">🏆 决赛</div>
          <div className="flex items-center justify-center gap-4">
            {picks.sf[0] && picks.sf[1] ? (
              <>
                <button
                  onClick={() => selectWinner('champion', 0, picks.sf[0])}
                  className={`flex flex-col items-center gap-1 p-3 rounded-lg transition-all ${
                    picks.champion === picks.sf[0] ? 'bg-[#FFD700]/20 ring-1 ring-[#FFD700] scale-110' : 'hover:bg-white/5'
                  }`}
                >
                  <span className="text-2xl">{getTeam(picks.sf[0])?.flag}</span>
                  <span className="text-xs font-bold">{getTeam(picks.sf[0])?.nameCN}</span>
                </button>
                <span className="text-lg font-bold text-slate-500">VS</span>
                <button
                  onClick={() => selectWinner('champion', 0, picks.sf[1])}
                  className={`flex flex-col items-center gap-1 p-3 rounded-lg transition-all ${
                    picks.champion === picks.sf[1] ? 'bg-[#FFD700]/20 ring-1 ring-[#FFD700] scale-110' : 'hover:bg-white/5'
                  }`}
                >
                  <span className="text-2xl">{getTeam(picks.sf[1])?.flag}</span>
                  <span className="text-xs font-bold">{getTeam(picks.sf[1])?.nameCN}</span>
                </button>
              </>
            ) : (
              <span className="text-sm text-slate-500">请先完成半决赛选择</span>
            )}
          </div>
          {champion && (
            <div className="text-center mt-3">
              <span className="text-lg">🏆</span>
              <span className="ml-2 font-bold text-[#FFD700]">{champion.flag} {champion.nameCN} — 你的冠军！</span>
            </div>
          )}
        </div>

        {/* Generate Button */}
        <button
          onClick={generateImage}
          disabled={!picks.champion || generating}
          className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#B8960C] text-black font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >
          {generating ? '⏳ 生成中...' : '📸 生成预测分享图'}
        </button>
      </div>

      {/* Generated Image Result */}
      {imageUrl && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-glass p-4 text-center"
        >
          <img src={imageUrl} alt="预测分享图" className="rounded-lg mx-auto max-w-full" />
          <div className="flex justify-center gap-3 mt-4">
            <button onClick={download} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00E599] text-black font-bold text-sm">
              <Download className="w-4 h-4" /> 下载图片
            </button>
            <button onClick={share} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 text-sm hover:bg-white/20 transition-colors">
              <Share2 className="w-4 h-4" /> 分享
            </button>
          </div>
        </motion.div>
      )}

      {/* Hidden card for image generation */}
      <div className="fixed left-[-9999px] top-0" ref={cardRef}>
        <ShareCardImage picks={picks} />
      </div>
    </div>
  );
}

/** Share card image template (rendered off-screen, captured to PNG) */
function ShareCardImage({ picks }: { picks: BracketPick }) {
  const champion = getTeam(picks.champion);
  const finalists = picks.sf.filter(Boolean).map(id => getTeam(id)).filter(Boolean);

  return (
    <div className="bg-[#0A0E17] text-white p-8 w-[600px] font-sans">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">🏆</div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-[#FFD700] to-[#00E599] bg-clip-text text-transparent">
          我的 2026 世界杯预测
        </h1>
        <p className="text-sm text-slate-500 mt-1">worldcup-ai-predictor.vercel.app</p>
      </div>

      {/* Champion */}
      {champion && (
        <div className="bg-gradient-to-r from-[#FFD700]/20 to-[#B8960C]/10 rounded-xl p-5 text-center mb-4 border border-[#FFD700]/30">
          <div className="text-sm text-[#FFD700] mb-2">👑 我的冠军</div>
          <div className="text-5xl mb-2">{champion.flag}</div>
          <div className="text-xl font-bold">{champion.nameCN}</div>
          <div className="text-sm text-slate-400">{champion.name}</div>
        </div>
      )}

      {/* Bracket path */}
      <div className="space-y-3">
        <div className="text-xs text-slate-500 font-bold mb-2">晋级路径</div>

        {([
          { label: '32强 → 16强', picks: picks.r32 },
          { label: '16强 → 8强', picks: picks.r16 },
          { label: '8强 → 半决赛', picks: picks.qf },
          { label: '半决赛 → 决赛', picks: picks.sf },
        ]).map(({ label, picks: roundPicks }) => {
          const ids = roundPicks.filter(Boolean);
          if (ids.length === 0) return null;
          return (
            <div key={label} className="flex items-center gap-2">
              <span className="text-xs text-slate-500 w-24 text-right shrink-0">{label}</span>
              <div className="flex gap-1 flex-wrap">
                {ids.map(id => {
                  const t = getTeam(id);
                  return t ? (
                    <span key={id} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 text-xs">
                      {t.flag} {t.nameCN}
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-white/10 text-center text-xs text-slate-500">
        <p>🏆 World Cup 2026 AI Predictor</p>
        <p className="mt-1">基于 Elo + Dixon-Coles Poisson + 蒙特卡洛模拟 | 仅供娱乐</p>
      </div>
    </div>
  );
}

/** A single match slot: two teams, click to pick winner */
function MatchSlot({ home, away, selected, onSelect }: {
  home: string; away: string;
  selected: string;
  onSelect: (id: string) => void;
}) {
  const homeTeam = getTeam(home);
  const awayTeam = getTeam(away);

  return (
    <div className="flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-white/5 transition-colors">
      {/* Home */}
      <button
        onClick={() => onSelect(home)}
        disabled={!home}
        className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-all flex-1 ${
          selected === home ? 'bg-[#00E599]/20 ring-1 ring-[#00E599]/50 font-bold' : 'hover:bg-white/5'
        }`}
      >
        <span className="text-base">{homeTeam?.flag || '❓'}</span>
        <span className="truncate">{homeTeam?.nameCN || '待定'}</span>
        {selected === home && <span className="text-[#00E599] text-xs ml-auto">✓</span>}
      </button>

      <span className="text-[10px] text-slate-600 font-mono">VS</span>

      {/* Away */}
      <button
        onClick={() => onSelect(away)}
        disabled={!away}
        className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-all flex-1 ${
          selected === away ? 'bg-[#00E599]/20 ring-1 ring-[#00E599]/50 font-bold' : 'hover:bg-white/5'
        }`}
      >
        <span className="text-base">{awayTeam?.flag || '❓'}</span>
        <span className="truncate">{awayTeam?.nameCN || '待定'}</span>
        {selected === away && <span className="text-[#00E599] text-xs ml-auto">✓</span>}
      </button>
    </div>
  );
}

/** Wraps a group of matches for one round */
function RoundSection({ title, matchCount, children, highlight }: {
  title: string; matchCount: number; children: React.ReactNode; highlight?: boolean;
}) {
  const [expanded, setExpanded] = useState(!highlight);
  return (
    <div className="mt-3">
      <button
        onClick={() => setExpanded(!expanded)}
        className={`flex items-center justify-between w-full text-xs font-bold py-2 ${
          highlight ? 'text-[#FFD700]' : 'text-slate-400'
        }`}
      >
        <span>{title}</span>
        <span className="text-[10px]">{expanded ? '收起 ▲' : '展开 ▼'}</span>
      </button>
      {expanded && <div className="space-y-0.5">{children}</div>}
    </div>
  );
}
