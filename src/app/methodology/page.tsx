export const metadata = {
  title: '🧬 预测方法论 — World Cup 2026 AI Predictor',
};

export default function MethodologyPage() {
  return (
    <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-12 w-full">
      <h1 className="text-3xl font-bold mb-2">🧬 预测方法论</h1>
      <p className="text-slate-400 mb-10">我们如何预测2026世界杯？透明、可复现、开源</p>

      <div className="space-y-8">
        <Step
          num={1}
          title="Elo 评分系统"
          desc="每支球队被分配一个 Elo 评分（基于历史国际比赛结果校准）。主队获得 +100 分主场优势。预期胜率 = 1 / (1 + 10^(-ΔElo/400))。"
          formula="E_A = 1 / (1 + 10^(-(R_A - R_B + 100) / 400))"
        />

        <Step
          num={2}
          title="预期进球 (xG)"
          desc="Elo 差异映射为预期进球：每 100 Elo 分 ≈ +0.15 xG 优势。均势队各约 1.3 xG。"
          formula="xG_home = 1.3 + ΔElo/100 × 0.15"
        />

        <Step
          num={3}
          title="Dixon-Coles 双变量 Poisson"
          desc="独立 Poisson 模型的改进版。加入低比分相关性修正（τ因子），更好地捕捉 0-0、1-0、0-1、1-1 的概率，消除独立 Poisson 对低比分比赛的系统性高估。"
          formula="P(h,a) = τ(h,a) × Poisson(h|λ_H) × Poisson(a|λ_A)"
        />

        <Step
          num={4}
          title="蒙特卡洛模拟"
          desc="对全部 104 场比赛进行 10,000 次全量模拟。每轮小组赛随机模拟比分，淘汰赛加时/点球采用 Elo 偏向随机模型。统计每支球队到达各阶段的频率得出概率。"
          formula="P(champion) = 夺冠次数 / 10,000"
        />

        <Step
          num={5}
          title="AI 分析增强"
          desc="在统计模型基础上，接入 LLM（Claude/GPT）分析历史交锋记录、战术风格、伤停信息，生成可读的赛前分析报告。AI 不改变概率数值，仅提供叙事层。"
          formula="最终输出 = 统计概率 + AI 叙事"
        />
      </div>

      <div className="card-glass p-6 mt-12">
        <h2 className="font-bold mb-3">⚠️ 免责声明</h2>
        <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
          <li>本网站仅供娱乐和学术研究目的，不构成任何博彩建议</li>
          <li>足球比赛存在大量不可预测因素（伤病、红牌、天气等），模型无法完全捕捉</li>
          <li>历史数据不保证未来结果</li>
          <li>项目完全开源，欢迎在 GitHub 上贡献和审查</li>
        </ul>
      </div>
    </main>
  );
}

function Step({ num, title, desc, formula }: { num: number; title: string; desc: string; formula: string }) {
  return (
    <div className="card-glass p-6">
      <div className="flex items-start gap-4">
        <div className="w-8 h-8 rounded-full bg-[#00E599]/10 flex items-center justify-center text-[#00E599] font-bold text-sm shrink-0">
          {num}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg mb-2">{title}</h3>
          <p className="text-sm text-slate-400 mb-3">{desc}</p>
          <div className="bg-black/30 rounded-lg px-4 py-2.5 font-mono text-sm text-[#00E599] overflow-x-auto">
            {formula}
          </div>
        </div>
      </div>
    </div>
  );
}
