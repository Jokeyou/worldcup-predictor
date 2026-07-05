<p align="right">
  <b>🌐 <a href="./README.md">中文</a> | <a href="./README_EN.md">English</a></b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/World%20Cup-2026-gold?style=for-the-badge" alt="World Cup 2026" />
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/Simulations-20,000-00E599?style=for-the-badge" alt="20,000 Simulations" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge" alt="MIT License" />
</p>

<h1 align="center">🏆 World Cup 2026 AI Predictor</h1>

<p align="center">
  <b>Elo 评分 · Dixon-Coles Poisson · 蒙特卡洛模拟 · AI 战术分析</b><br/>
  用数学和代码预测 2026 世界杯每一场比赛、淘汰赛路径和最终冠军
</p>

<p align="center">
  <a href="https://worldcup-predictor-tan-xi.vercel.app"><b>🔮 在线体验</b></a> ·
  <a href="#-怎么工作的"><b>📊 原理</b></a> ·
  <a href="#-功能"><b>✨ 功能</b></a> ·
  <a href="#-快速开始"><b>🚀 5分钟跑起来</b></a> ·
  <a href="#-一起开发"><b>🤝 参与共建</b></a>
</p>

---

## ✨ 功能

| 功能 | 说明 |
|------|------|
| 🎲 **蒙特卡洛模拟** | 20,000 次全量赛事模拟，从当前轮次到决赛 |
| 📊 **真实赛果融合** | 已结束场次锁定真实比分，未开始场次用算法预测 |
| 🏟️ **淘汰赛轮盘** | 同心圆环可拖拽旋转，32强→16强→8强→半决赛→中心🏆 |
| ⚡ **实时比分** | 18 场淘汰赛真实赛果 + 赛程时间 + 自动刷新 |
| 🏟️ **淘汰赛对阵** | 真实 R16 对阵面板，绿色=已结束显示比分，灰色=待踢预测概率 |
| 🚨 **爆冷检测** | 4 级规则引擎自动识别冷门 |
| 🔮 **AI 分析** | Claude API 战术解读（可选接入） |
| 📱 **响应式** | 手机/平板/桌面全适配 |
| 🌐 **SEO** | OG 图片 + JSON-LD + sitemap + robots.txt |

## 📊 怎么工作的

```
FIFA 排名 → Elo 评分 → Dixon-Coles Poisson (xG) → 蒙特卡洛 20,000 次 → 夺冠概率
                                                        ↓
                                                  已结束=真实赛果
                                                  未开始=算法预测
```

1. **Elo 评分** — 基于 FIFA 排名校准，每场模拟后动态更新
2. **Dixon-Coles Poisson** — 双变量 Poisson 分布模拟比分，修正足球 0-0/1-1 平局膨胀
3. **蒙特卡洛模拟** — 从当前轮次出发，完整淘汰赛路径 20,000 次独立运行
4. **真实赛果融合** — 已结束场次用真实比分锁定，只模拟未来比赛

## 🏗️ 技术栈

| 层 | 技术 |
|------|------|
| 框架 | Next.js 16 (App Router + Turbopack) |
| 语言 | TypeScript |
| 样式 | Tailwind CSS 4 + Framer Motion |
| 可视化 | D3.js + SVG |
| AI | Claude API (Haiku 4.5) |
| 部署 | Vercel |

## 🚀 快速开始

```bash
git clone https://github.com/Jokeyou/worldcup-predictor.git
cd worldcup-predictor
npm install
npm run dev
# → http://localhost:3000
```

### 环境变量（可选）

```bash
ANTHROPIC_API_KEY=sk-ant-...    # Claude AI 战术分析
FOOTBALL_DATA_API_KEY=xxx       # 实时比分数据
```

不设置也能跑——AI 分析退化为模板预测，比分用内置真实赛果数据。

## 📁 项目结构

```
src/
├── app/
│   ├── page.tsx                    # 首页 Hero + 热门预测
│   ├── bracket/page.tsx            # 淘汰赛对阵 + 预测
│   ├── live/page.tsx               # 实时比分 + 轮盘图
│   ├── share/page.tsx              # 我的预测 + 分享
│   ├── teams/page.tsx              # 球队分析
│   ├── methodology/page.tsx        # 模型原理
│   ├── api/predict/route.ts        # 预测 API
│   └── api/analyze/route.ts        # AI 分析 API
├── components/
│   ├── BracketWheel.tsx            # 淘汰赛圆盘轮盘图
│   ├── BracketView.tsx             # 淘汰赛对阵面板
│   ├── Hero.tsx                    # 首页冠军预测
│   ├── MatchCard.tsx               # 比赛预测卡片
│   ├── LiveMatchCard.tsx           # 实时比分卡片
│   ├── AppNav.tsx                  # 导航栏（路由高亮）
│   └── MobileNav.tsx               # 移动端汉堡菜单
└── lib/
    ├── prediction/
    │   ├── elo.ts                  # Elo 评分系统
    │   ├── poisson.ts              # Dixon-Coles Poisson 模型
    │   ├── simulation.ts           # 蒙特卡洛引擎
    │   └── upset.ts                # 爆冷检测
    ├── data/
    │   ├── teams.ts                # 48 队数据库
    │   └── results.ts              # 真实赛果数据
    ├── api/espn.ts                 # ESPN + football-data.org
    ├── cache.ts                    # LRU 缓存
    ├── types.ts                    # TypeScript 类型
    └── utils.ts                    # 工具函数
scripts/
├── precompute.mjs                  # 预计算模拟 → public/data/simulation.json
promo/                              # 推广文案（虎扑/知乎/Reddit）
```

## 🤝 一起开发！

> **让 2026 世界杯的每一场比赛，都在代码里提前上演。**
>
> 这个项目不只是一堆算法——我们用数学和代码，让足球的魅力在数据中重现。
> 无论你擅长 React、D3、统计学、足球分析，还是单纯热爱世界杯——
> **这里都有你的位置。**

项目还很早期，**非常欢迎贡献代码、数据、设计或想法**。

### 你可以参与的方向

| 方向 | 适合谁 | 做什么 |
|------|--------|--------|
| 🎨 **前端/交互** | React/D3.js 开发者 | 轮盘图动效、淘汰赛树交互、移动端适配、动画细节 |
| 📊 **数据/算法** | 数据科学家/足球分析师 | 优化 Poisson 模型参数、接入真实 API、校准 Elo 评分 |
| 🎨 **视觉设计** | 设计师 | 暗色主题深化、轮盘配色、比分卡片优化 |
| 📝 **内容** | 足球迷/写作者 | 球队数据校对、中文名翻译、战术描述 |
| 🔧 **工程** | 全栈/DevOps | CI/CD、性能优化、WebSocket 实时推送 |
| 📣 **传播** | 爱分享的人 | B站/小红书/虎扑宣传、写教程、提 feature request |

### 贡献流程

```bash
# 1. Fork 本仓库
# 2. 创建功能分支
git checkout -b feature/amazing-feature

# 3. 提交改动
git commit -m 'feat: add amazing feature'

# 4. 推送
git push origin feature/amazing-feature

# 5. 提交 Pull Request
```

## 🗺️ 路线图

- [x] 蒙特卡洛模拟引擎 (20,000 次)
- [x] Dixon-Coles Poisson 模型
- [x] 淘汰赛对阵面板 + 预测
- [x] 真实赛果融合（已结束锁定真实比分）
- [x] 淘汰赛圆盘轮盘图（可拖拽旋转）
- [x] 实时比分页（18 场真实淘汰赛数据）
- [x] 爆冷检测引擎
- [x] AI 战术分析（Claude API）
- [x] SEO 优化（OG/sitemap/JSON-LD）
- [x] 移动端响应式
- [ ] football-data.org 实时 API 接入
- [ ] WebSocket 实时比分推送
- [ ] 用户账号 + 保存预测
- [ ] 赛后准确率追踪（预测 vs 实际）
- [ ] 贝叶斯分层模型
- [ ] 多语言 (EN/ES/AR)

## 📄 License

MIT — 随意使用、修改、分发。

---

<p align="center">
  <sub>⚽ 与 FIFA 无关。仅供娱乐参考，不构成博彩建议。数据来源：FIFA.com / AS.com / ESPN。</sub>
</p>
