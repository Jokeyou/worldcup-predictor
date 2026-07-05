import { SharePredictor } from '@/components/SharePredictor';

export const metadata = {
  title: '🔮 我的世界杯预测 — 生成分享图',
  description: '选出你的淘汰赛冠军，一键生成预测分享图，跟朋友PK谁的预测更准！',
};

export default function SharePage() {
  return (
    <main className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 py-12 w-full">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">🔮 你的世界杯预测</h1>
        <p className="text-slate-400">
          选出每轮晋级的球队，生成一张精美的预测分享图，发到朋友圈/虎扑/微博！
        </p>
      </div>
      <SharePredictor />
    </main>
  );
}
