'use client';

import { motion } from 'framer-motion';
import type { UpsetAlert, UpsetBadge as UpsetBadgeType } from '@/lib/prediction/upset';

/** Single badge chip */
export function BadgeChip({ badge }: { badge: UpsetBadgeType }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ${badge.color}`}
    >
      <span>{badge.emoji}</span>
      <span>{badge.label}</span>
    </span>
  );
}

/** Full upset alert card — shows in match detail */
export function UpsetAlertCard({ alert, compact }: { alert: UpsetAlert; compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex items-center gap-2">
        {alert.badges.map((b, i) => (
          <BadgeChip key={i} badge={b} />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl p-4 border ${
        alert.severity === 'high'
          ? 'bg-red-500/5 border-red-500/20'
          : alert.severity === 'medium'
          ? 'bg-amber-500/5 border-amber-500/20'
          : 'bg-blue-500/5 border-blue-500/20'
      }`}
    >
      <div className="flex items-center gap-2 mb-2">
        {alert.badges.map((b, i) => (
          <BadgeChip key={i} badge={b} />
        ))}
      </div>
      <p className="text-sm text-slate-300 leading-relaxed">{alert.reason}</p>
      <div className="flex gap-3 mt-2 text-xs text-slate-500">
        <span>Elo 差: {alert.eloDiff}</span>
        <span>冷门概率: {(alert.underdogWinProb * 100).toFixed(1)}%</span>
      </div>
    </motion.div>
  );
}

/** Compact inline upset indicator for match lists */
export function UpsetDot({ severity }: { severity: UpsetAlert['severity'] }) {
  if (severity === 'none') return null;

  const colors = {
    high: 'bg-red-500',
    medium: 'bg-amber-500',
    low: 'bg-blue-500',
  };

  return (
    <span
      className={`inline-block w-2 h-2 rounded-full ${colors[severity]} animate-pulse`}
      title={severity === 'high' ? '爆冷预警' : severity === 'medium' ? '潜在冷门' : '值得关注'}
    />
  );
}
