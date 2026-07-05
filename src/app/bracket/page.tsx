import { BracketView } from '@/components/BracketView';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '🏆 淘汰赛对阵预测 — World Cup 2026 AI Predictor',
  description: '交互式淘汰赛对阵图，蒙特卡洛模拟预测每轮晋级概率，点击查看 AI 分析',
};

export default function BracketPage() {
  return (
    <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">🏆 淘汰赛对阵预测</h1>
        <p className="text-slate-400">
          基于 Elo 评分 + Dixon-Coles Poisson 模型的蒙特卡洛 {20_000} 次模拟，预测每轮比赛晋级概率
        </p>
        <p className="text-sm text-slate-500 mt-1">
          💡 点击任意比赛查看 AI 深度分析 & 爆冷预警
        </p>
      </div>
      <BracketView />
    </main>
  );
}
