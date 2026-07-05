'use client';

import { getTeam } from '@/lib/data/teams';
import { REAL_RESULTS, R16_PAIRS } from '@/lib/data/results';
import { predictMatch } from '@/lib/prediction/simulation';

// Build complete R32 bracket from real results
function getR32Slot(idx: number): { home: string; away: string; hs: number; as: number; winner: string } | null {
  const r = REAL_RESULTS.filter(x => x.stage === 'r32');
  if (idx < r.length) {
    const m = r[idx];
    return { home: m.homeTeamId, away: m.awayTeamId, hs: m.homeScore, as: m.awayScore, winner: m.winner };
  }
  return null;
}

// Match slot component
function MatchSlot({ homeId, awayId, hs, as, isFinished, winnerId, small }: {
  homeId?: string; awayId?: string;
  hs?: number; as?: number;
  isFinished: boolean; winnerId?: string;
  small?: boolean;
}) {
  const home = homeId ? getTeam(homeId) : null;
  const away = awayId ? getTeam(awayId) : null;
  const isHomeWinner = winnerId && winnerId === homeId;
  const isAwayWinner = winnerId && winnerId === awayId;
  const size = small ? 'text-[9px]' : 'text-[10px]';
  const flagSize = small ? 'text-xs' : 'text-sm';

  return (
    <div className={`flex items-center gap-1.5 px-2 py-1.5 rounded border min-w-[140px] ${
      isFinished
        ? 'bg-emerald-500/5 border-emerald-500/20'
        : 'bg-white/[0.02] border-white/5'
    }`}>
      <div className={`flex-1 text-right ${isHomeWinner ? 'font-bold' : ''}`}>
        <span className={size}>{home?.flag} {home?.nameCN || '待定'}</span>
      </div>
      <div className={`text-center font-mono font-bold ${small ? 'text-xs w-8' : 'text-sm w-10'} ${
        isFinished ? 'text-white' : 'text-slate-600'
      }`}>
        {isFinished && hs !== undefined ? `${hs}-${as}` : (homeId ? 'VS' : '—')}
      </div>
      <div className={`flex-1 ${isAwayWinner ? 'font-bold' : ''}`}>
        <span className={size}>{away?.flag} {away?.nameCN || '待定'}</span>
      </div>
    </div>
  );
}

function SvgConnector({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const midX = (x1 + x2) / 2;
  return (
    <path
      d={`M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`}
      fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={1}
    />
  );
}

export function BracketWheel() {
  // R32 slots
  const r32Slots = Array.from({ length: 16 }, (_, i) => getR32Slot(i));

  // Pair R32 winners → R16 matches
  const r16Matches = R16_PAIRS.map(([h, a]) => {
    const real = REAL_RESULTS.find(r =>
      r.stage === 'r16' &&
      ((r.homeTeamId === h && r.awayTeamId === a) || (r.homeTeamId === a && r.awayTeamId === h))
    );
    return { homeId: h, awayId: a, hs: real?.homeScore, as: real?.awayScore, winner: real?.winner, finished: !!real };
  });

  // QF slots (8 → 4)
  const qfSlots = Array.from({ length: 4 }, () => ({ finished: false }));

  // SF slots
  const sfSlots = Array.from({ length: 2 }, () => ({ finished: false }));

  const svgW = 800;
  const svgH = 560;
  const colW = 130;
  const startX = 10;

  return (
    <div className="overflow-x-auto">
      <div className="relative min-w-[820px]">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox={`0 0 ${svgW} ${svgH}`} preserveAspectRatio="xMidYMid meet">
          {/* Draw connector lines between rounds — simplified */}
        </svg>

        <div className="relative flex items-stretch gap-3 py-4" style={{ minHeight: 520 }}>
          {/* R32 Column */}
          <div className="flex flex-col justify-between gap-1 flex-shrink-0" style={{ width: 148 }}>
            <div className="text-xs text-slate-500 font-bold text-center mb-1">32强 · 单场淘汰</div>
            {r32Slots.map((slot, i) => (
              <div key={i} className="flex items-center gap-1">
                <span className="text-[9px] text-slate-600 w-4 text-right">{i + 1}</span>
                {slot ? (
                  <MatchSlot
                    homeId={slot.home} awayId={slot.away}
                    hs={slot.hs} as={slot.as}
                    isFinished={true} winnerId={slot.winner}
                    small
                  />
                ) : (
                  <div className="text-[10px] text-slate-600 px-2">—</div>
                )}
              </div>
            ))}
          </div>

          {/* R16 Column */}
          <div className="flex flex-col justify-around flex-shrink-0" style={{ width: 148 }}>
            <div className="text-xs text-slate-500 font-bold text-center mb-1">16强 · 单场淘汰</div>
            <div className="flex flex-col gap-2">
              {r16Matches.map((m, i) => (
                <MatchSlot
                  key={i}
                  homeId={m.homeId} awayId={m.awayId}
                  hs={m.hs} as={m.as}
                  isFinished={m.finished} winnerId={m.winner}
                  small
                />
              ))}
            </div>
          </div>

          {/* QF Column */}
          <div className="flex flex-col justify-around flex-shrink-0" style={{ width: 140 }}>
            <div className="text-xs text-slate-500 font-bold text-center mb-1">8强 · 单场淘汰</div>
            <div className="flex flex-col gap-6">
              {qfSlots.map((_, i) => (
                <div key={i} className="rounded border border-white/5 bg-white/[0.01] px-3 py-3 text-center">
                  <span className="text-xs text-slate-600">待定</span>
                </div>
              ))}
            </div>
          </div>

          {/* SF Column */}
          <div className="flex flex-col justify-around flex-shrink-0" style={{ width: 130 }}>
            <div className="text-xs text-slate-500 font-bold text-center mb-1">4强 · 半决赛</div>
            <div className="flex flex-col gap-10">
              {sfSlots.map((_, i) => (
                <div key={i} className="rounded border border-white/5 bg-white/[0.01] px-3 py-3 text-center">
                  <span className="text-xs text-slate-600">待定</span>
                </div>
              ))}
            </div>
          </div>

          {/* Final + Trophy */}
          <div className="flex flex-col justify-center items-center flex-shrink-0 gap-4" style={{ width: 120 }}>
            <div className="text-xs text-[#FFD700] font-bold text-center mb-1">🏆 决赛</div>
            <div className="rounded border border-[#FFD700]/20 bg-[#FFD700]/5 px-4 py-3 text-center">
              <span className="text-xs text-[#FFD700]">冠军之争</span>
            </div>
            <div className="text-6xl mt-2">🏆</div>
            <div className="text-[10px] text-[#FFD700] font-bold">FIFA World Cup</div>
          </div>
        </div>
      </div>
    </div>
  );
}
