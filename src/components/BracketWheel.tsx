'use client';

import React, { useRef, useState, useEffect } from 'react';
import { getTeam } from '@/lib/data/teams';
import { REAL_RESULTS, R16_PAIRS } from '@/lib/data/results';

const SIZE = 760;
const cx = SIZE / 2, cy = SIZE / 2;

// Ring config: [outerR, innerR, label, count]
const RING_DEFS = [
  { outerR: 350, innerR: 310, label: '32强', count: 16 },
  { outerR: 290, innerR: 250, label: '16强', count: 8 },
  { outerR: 230, innerR: 190, label: '8强', count: 4 },
  { outerR: 170, innerR: 135, label: '半决赛', count: 2 },
];
const CENTER_R = 52;

// R32 matches (counter-clockwise around the wheel)
const R32_MATCHES = [
  ['mex','ecu'],['eng','cod'],['can','rsa'],['mar','ned'],
  ['bra','jpn'],['nor','civ'],['par','ger'],['fra','swe'],
  ['por','cro'],['esp','aut'],['usa','bih'],['bel','sen'],
  ['arg','cpv'],['egy','aus'],['sui','alg'],['col','gha'],
];

function getResult(h: string, a: string) {
  return REAL_RESULTS.find(r =>
    (r.homeTeamId === h && r.awayTeamId === a) || (r.homeTeamId === a && r.awayTeamId === h)
  );
}

// ── Arc path helper ──
function arcPath(innerR: number, outerR: number, startDeg: number, endDeg: number) {
  const s = (startDeg - 90) * Math.PI / 180;
  const e = (endDeg - 90) * Math.PI / 180;
  const x1o = cx + Math.cos(s) * outerR, y1o = cy + Math.sin(s) * outerR;
  const x2o = cx + Math.cos(e) * outerR, y2o = cy + Math.sin(e) * outerR;
  const x2i = cx + Math.cos(e) * innerR, y2i = cy + Math.sin(e) * innerR;
  const x1i = cx + Math.cos(s) * innerR, y1i = cy + Math.sin(s) * innerR;
  return `M ${x1o} ${y1o} A ${outerR} ${outerR} 0 0 1 ${x2o} ${y2o} L ${x2i} ${y2i} A ${innerR} ${innerR} 0 0 0 ${x1i} ${y1i} Z`;
}

// ── Match slot on the ring ──
function ArcSlot({ innerR, outerR, startDeg, endDeg, homeId, awayId, homeScore, awayScore, isFinished, winnerId, fontSize }:
  { innerR: number; outerR: number; startDeg: number; endDeg: number; homeId?: string; awayId?: string; homeScore?: number; awayScore?: number; isFinished: boolean; winnerId?: string; fontSize: number }) {

  const midR = (innerR + outerR) / 2;
  const midDeg = (startDeg + endDeg) / 2;
  const rad = (midDeg - 90) * Math.PI / 180;
  const mx = cx + Math.cos(rad) * midR;
  const my = cy + Math.sin(rad) * midR;
  const spanDeg = endDeg - startDeg;
  const home = homeId ? getTeam(homeId) : null;
  const away = awayId ? getTeam(awayId) : null;

  // Rotate text to follow arc tangent
  const textAngle = midDeg;

  return (
    <g>
      {/* Arc background */}
      <path d={arcPath(innerR, outerR, startDeg, endDeg)}
        fill={isFinished ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.03)'}
        stroke={isFinished ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.08)'}
        strokeWidth={1} />

      {/* Line 1: flags */}
      <text x={mx} y={my - 9} textAnchor="middle" dominantBaseline="central"
        fontSize={fontSize + 2}>
        {home?.flag || '⚽'}
        <tspan fill="#4A5568" fontSize={fontSize - 2}>  VS  </tspan>
        {away?.flag || '⚽'}
      </text>

      {/* Line 2: country names */}
      <text x={mx} y={my + 1} textAnchor="middle" dominantBaseline="central"
        fill="#D1D5DB" fontSize={fontSize} fontWeight="normal"
        fontFamily="system-ui, -apple-system, PingFang SC, sans-serif">
        {home?.nameCN || '待定'}
        <tspan fill="#4A5568" fontSize={fontSize - 2}> VS </tspan>
        {away?.nameCN || '待定'}
      </text>

      {/* Line 3: score (finished) or blank */}
      <text x={mx} y={my + 11} textAnchor="middle" dominantBaseline="central"
        fill={isFinished ? '#FFD700' : 'transparent'}
        fontSize={fontSize + 1} fontWeight="bold" fontFamily="system-ui, monospace">
        {isFinished && homeScore !== undefined ? `${homeScore} - ${awayScore}` : ''}
      </text>
    </g>
  );
}

export function BracketWheel() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const lastAngle = useRef(0);

  // Auto-rotate slowly
  useEffect(() => {
    if (!autoRotate || dragging) return;
    const id = setInterval(() => setRotation(r => r + 0.15), 50);
    return () => clearInterval(id);
  }, [autoRotate, dragging]);

  // Drag
  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    setAutoRotate(false);
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left - cx;
    const y = e.clientY - rect.top - cy;
    lastAngle.current = Math.atan2(y, x) * 180 / Math.PI - rotation;
  };

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => {
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = e.clientX - rect.left - cx;
      const y = e.clientY - rect.top - cy;
      setRotation(Math.atan2(y, x) * 180 / Math.PI - lastAngle.current);
    };
    const onUp = () => { setDragging(false); setTimeout(() => setAutoRotate(true), 2000); };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [dragging]);

  return (
    <div className="overflow-hidden mb-8">
      <div className="card-glass p-4 flex flex-col items-center">
        <div className="flex items-center justify-between w-full mb-3">
          <h3 className="text-sm font-bold text-slate-300">🏟️ 淘汰赛轮盘</h3>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-emerald-500/30 border border-emerald-500/50" /> 已结束</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-white/5 border border-white/10" /> 待踢</span>
            <button onClick={() => { setAutoRotate(!autoRotate); setRotation(0); }}
              className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 transition-colors">
              {autoRotate ? '⏸ 暂停旋转' : '▶ 自动旋转'}
            </button>
          </div>
        </div>

        <svg ref={svgRef} viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="w-full max-w-[760px] cursor-grab active:cursor-grabbing touch-none select-none"
          onPointerDown={onPointerDown}
        >
          {/* Defs */}
          <defs>
            <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A2436" />
              <stop offset="100%" stopColor="#0A0E17" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Background */}
          <rect width={SIZE} height={SIZE} fill="url(#bgGrad)" rx={16} />

          <g transform={`rotate(${rotation}, ${cx}, ${cy})`}>
            {/* ── Ring guides ── */}
            {RING_DEFS.map((ring) => (
              <g key={ring.label}>
                <circle cx={cx} cy={cy} r={ring.outerR} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={1} />
                <circle cx={cx} cy={cy} r={ring.innerR} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={1} />
                {/* Ring label */}
                <text x={cx + ring.outerR + 8} y={cy - 4} fill="#475569" fontSize={10} fontWeight={600}
                  fontFamily="system-ui, PingFang SC, sans-serif">{ring.label}</text>
              </g>
            ))}

            {/* ── Radial lines ── */}
            {Array.from({ length: 16 }).map((_, i) => {
              const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
              return (
                <line key={i} x1={cx} y1={cy}
                  x2={cx + Math.cos(a) * RING_DEFS[0].outerR} y2={cy + Math.sin(a) * RING_DEFS[0].outerR}
                  stroke="rgba(255,255,255,0.03)" strokeWidth={0.5} />
              );
            })}

            {/* ── R32 (outermost ring) ── */}
            {R32_MATCHES.map(([h, a], i) => {
              const step = 360 / 16;
              const r = getResult(h, a);
              return (
                <ArcSlot key={`r32-${i}`}
                  innerR={RING_DEFS[0].innerR} outerR={RING_DEFS[0].outerR}
                  startDeg={i * step} endDeg={(i + 1) * step}
                  homeId={h} awayId={a}
                  homeScore={r?.homeScore} awayScore={r?.awayScore}
                  isFinished={!!r} winnerId={r?.winner}
                  fontSize={10} />
              );
            })}

            {/* ── R16 ── */}
            {R16_PAIRS.map(([h, a], i) => {
              const step = 360 / 8;
              const startDeg = i * step + step / 4; // offset to align with R32 pairs
              const r = getResult(h, a);
              return (
                <ArcSlot key={`r16-${i}`}
                  innerR={RING_DEFS[1].innerR} outerR={RING_DEFS[1].outerR}
                  startDeg={startDeg} endDeg={startDeg + step / 2}
                  homeId={h} awayId={a}
                  homeScore={r?.homeScore} awayScore={r?.awayScore}
                  isFinished={!!r} winnerId={r?.winner}
                  fontSize={11} />
              );
            })}

            {/* ── QF (8强) TBD ── */}
            {Array.from({ length: 4 }).map((_, i) => {
              const step = 360 / 4;
              return (
                <ArcSlot key={`qf-${i}`}
                  innerR={RING_DEFS[2].innerR} outerR={RING_DEFS[2].outerR}
                  startDeg={i * step + step / 4} endDeg={i * step + step * 3 / 4}
                  isFinished={false} fontSize={11} />
              );
            })}

            {/* ── SF (半决赛) TBD ── */}
            {Array.from({ length: 2 }).map((_, i) => {
              const step = 360 / 2;
              return (
                <ArcSlot key={`sf-${i}`}
                  innerR={RING_DEFS[3].innerR} outerR={RING_DEFS[3].outerR}
                  startDeg={i * step + step / 6} endDeg={i * step + step * 5 / 6}
                  isFinished={false} fontSize={13} />
              );
            })}

            {/* ── Center: Trophy ── */}
            <circle cx={cx} cy={cy} r={CENTER_R + 4}
              fill="rgba(255,215,0,0.06)" stroke="rgba(255,215,0,0.3)" strokeWidth={1.5} />
            <circle cx={cx} cy={cy} r={CENTER_R - 2}
              fill="rgba(255,215,0,0.04)" stroke="rgba(255,215,0,0.15)" strokeWidth={0.5} />
            <text x={cx} y={cy - 10} textAnchor="middle" fontSize={40} filter="url(#glow)">🏆</text>
            <text x={cx} y={cy + 22} textAnchor="middle" fill="#FFD700" fontSize={11} fontWeight={700}
              fontFamily="system-ui, -apple-system, PingFang SC, sans-serif">FIFA WORLD CUP</text>
            <text x={cx} y={cy + 38} textAnchor="middle" fill="#8899AA" fontSize={9}
              fontFamily="system-ui, monospace">2026</text>
          </g>
        </svg>

        <div className="flex items-center gap-6 mt-2 text-xs text-slate-600">
          <span>🖱️ 拖拽旋转</span>
          <span>🏆 中心奖杯</span>
          <span>🟢 绿色=已结束</span>
        </div>
      </div>
    </div>
  );
}
