import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatProbability(p: number): string {
  return (p * 100).toFixed(1) + '%';
}

export function formatElo(elo: number): string {
  return elo.toLocaleString();
}

export function probabilityColor(p: number): string {
  if (p >= 0.15) return 'text-green-400';
  if (p >= 0.08) return 'text-yellow-400';
  if (p >= 0.03) return 'text-orange-400';
  return 'text-slate-500';
}

export function probabilityBg(p: number): string {
  if (p >= 0.15) return 'bg-green-500';
  if (p >= 0.08) return 'bg-yellow-500';
  if (p >= 0.03) return 'bg-orange-500';
  return 'bg-slate-600';
}

export function stageLabel(stage: string): string {
  const map: Record<string, string> = {
    group: '小组赛',
    round_of_32: '32强',
    round_of_16: '16强',
    quarter_final: '1/4决赛',
    semi_final: '半决赛',
    third_place: '季军赛',
    final: '🏆 决赛',
  };
  return map[stage] || stage;
}
