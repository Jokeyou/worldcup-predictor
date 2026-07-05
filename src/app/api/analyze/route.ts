import { NextRequest, NextResponse } from 'next/server';
import { getTeam } from '@/lib/data/teams';
import { predictMatch } from '@/lib/prediction/simulation';
import { LRUCache } from '@/lib/cache';

// Typed cache for analysis results
const analysisCache = new LRUCache<{ analysis: string; poweredByAI: boolean }>(200, 60 * 60 * 1000);

export const dynamic = 'force-dynamic';

// ============================================================
// Analysis templates (fallback when no API key)
// ============================================================

const ANALYSIS_TEMPLATES: Record<string, string[]> = {
  classic_rivalry: [
    '历史交锋战绩接近，双方都拥有世界级攻击线，中场控制权将决定比赛走势。',
    '两队在世界杯舞台上多次相遇，心理优势此消彼长。定位球和反击效率将是胜负手。',
  ],
  favorite_underdog: [
    '纸面实力差距明显，强队在控球率和射门次数上有绝对优势。但弱队的密集防守+快速反击可能制造冷门。',
    '强队需警惕"大热必死"的魔咒。弱队若能坚守60分钟不失球，比赛悬念将持续到最后。',
  ],
  close_match: [
    '势均力敌的较量！两队Elo评分接近，预期进球差距不到0.2。任意一名球星的灵光一现即可改变战局。',
    '战术博弈是这场比赛的看点。高位逼抢 vs 控球渗透，谁先犯错谁就可能付出代价。',
  ],
  knockout: [
    '淘汰赛的残酷性在于没有第二次机会。双方都会选择更稳健的开局，比赛可能进入加时甚至点球。',
    '经验在淘汰赛阶段尤为关键。老将的心理素质和年轻球员的冲击力将在这场比赛中直接对话。',
  ],
};

function generateTemplateAnalysis(
  homeName: string, awayName: string,
  homeElo: number, awayElo: number,
  homeXg: number, awayXg: number,
  stage: string
): string {
  const eloDiff = Math.abs(homeElo - awayElo);
  const favorite = homeElo > awayElo ? homeName : awayName;
  const underdog = homeElo > awayElo ? awayName : homeName;

  let template: string[];
  if (stage !== 'group' && eloDiff < 100) {
    template = ANALYSIS_TEMPLATES.knockout;
  } else if (eloDiff > 200) {
    template = ANALYSIS_TEMPLATES.favorite_underdog;
  } else if (eloDiff > 80) {
    template = ANALYSIS_TEMPLATES.close_match;
  } else {
    template = ANALYSIS_TEMPLATES.classic_rivalry;
  }

  const pick = template[Math.floor(Math.random() * template.length)];

  const sections = [
    `**📊 数据维度：**`,
    `- Elo 评分差距：**${eloDiff} 分**（${favorite} 占优）`,
    `- 预期进球：**${homeXg.toFixed(1)} — ${awayXg.toFixed(1)}**`,
    `- 比赛节奏：${eloDiff > 150 ? '控球压制型' : '开放对攻型'}`,
    ``,
    `**⚡ 关键因素：**`,
    eloDiff > 150
      ? `${favorite} 需警惕 ${underdog} 的定位球战术和快速反击。`
      : '双方可能选择稳健开局，下半场前15分钟是关键窗口。',
    ``,
    `**🎯 战术看点：**`,
    pick,
  ];

  return sections.join('\n');
}

// ============================================================
// GET /api/analyze?home=<id>&away=<id>&stage=<stage>
// ============================================================

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const homeId = searchParams.get('home');
  const awayId = searchParams.get('away');
  const stage = searchParams.get('stage') || 'group';

  if (!homeId || !awayId) {
    return NextResponse.json(
      { success: false, error: 'Missing home/away team IDs' },
      { status: 400 }
    );
  }

  const home = getTeam(homeId);
  const away = getTeam(awayId);
  if (!home || !away) {
    return NextResponse.json(
      { success: false, error: 'Team not found' },
      { status: 404 }
    );
  }

  const cacheKey = `analysis:${homeId}:${awayId}:${stage}`;

  try {
    const result = await analysisCache.getOrCompute(cacheKey, async () => {
      const pred = predictMatch(homeId, awayId, stage);
      const anthropicKey = process.env.ANTHROPIC_API_KEY;

      let analysis: string;
      let poweredByAI = false;

      if (anthropicKey) {
        try {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 15_000); // 15s timeout

          const res = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-api-key': anthropicKey,
              'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify({
              model: 'claude-haiku-4-5-20251001',
              max_tokens: 400,
              messages: [{
                role: 'user',
                content: `你是世界杯足球分析专家。用中文简洁分析这场比赛（100-150字）：

${home.nameCN}(${home.name}) vs ${away.nameCN}(${away.name})
Elo：${home.eloRating} vs ${away.eloRating}
FIFA排名：#${home.fifaRanking} vs #${away.fifaRanking}
预期进球：${pred.expectedGoals.home.toFixed(1)} — ${pred.expectedGoals.away.toFixed(1)}
核心球员：${home.keyPlayers.join('、')} vs ${away.keyPlayers.join('、')}
比赛阶段：${stage}

从战术、球员对位、历史交锋心理层面分析，给出专业预测。`,
              }],
            }),
            signal: controller.signal,
          });

          clearTimeout(timeout);

          if (res.ok) {
            const data = await res.json();
            const text = data.content?.[0]?.text;
            if (text?.trim()) {
              analysis = text.trim();
              poweredByAI = true;
            } else {
              throw new Error('Empty response');
            }
          } else {
            throw new Error(`API error: ${res.status}`);
          }
        } catch (aiErr) {
          analysis = generateTemplateAnalysis(
            home.nameCN, away.nameCN,
            home.eloRating, away.eloRating,
            pred.expectedGoals.home, pred.expectedGoals.away,
            stage
          );
        }
      } else {
        analysis = generateTemplateAnalysis(
          home.nameCN, away.nameCN,
          home.eloRating, away.eloRating,
          pred.expectedGoals.home, pred.expectedGoals.away,
          stage
        );
      }

      return { analysis, poweredByAI };
    });

    const pred = predictMatch(homeId, awayId, stage);

    return NextResponse.json({
      success: true,
      analysis: result.analysis,
      prediction: pred,
      teams: { home, away },
      poweredByAI: result.poweredByAI,
      cached: true,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
