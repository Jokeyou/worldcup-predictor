<p align="center">
  <img src="https://img.shields.io/badge/World%20Cup-2026-gold?style=for-the-badge" alt="World Cup 2026" />
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/Simulations-20,000-00E599?style=for-the-badge" alt="20,000 Simulations" />
</p>

<h1 align="center">🏆 World Cup 2026 AI Predictor</h1>

<p align="center">
  <b>Elo Ratings · Dixon-Coles Poisson · Monte Carlo · AI Analysis</b><br/>
  Predict every match, bracket, and champion of the 2026 FIFA World Cup —<br/>
  powered by 20,000 Monte Carlo simulations and AI deep analysis.
</p>

<p align="center">
  <a href="https://worldcup-ai-predictor.vercel.app"><b>🔮 Live Demo</b></a> ·
  <a href="#-how-it-works"><b>📊 How It Works</b></a> ·
  <a href="#-features"><b>✨ Features</b></a> ·
  <a href="#-quick-start"><b>🚀 Quick Start</b></a>
</p>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎲 **Monte Carlo Simulation** | 20,000 full-tournament simulations covering all possible bracket paths |
| 📊 **Elo + Dixon-Coles Model** | Elo ratings calibrated from FIFA rankings, Dixon-Coles bivariate Poisson for score probabilities |
| 🏟️ **Interactive Bracket** | Click any match to see win probabilities, expected goals, and AI tactical analysis |
| ⚡ **Live Scores** | Real-time match scores with auto-refresh (ESPN / football-data.org integration ready) |
| 🔮 **Bracket Challenge** | Build your own bracket prediction and export as a shareable image |
| 🚨 **Upset Alerts** | Multi-rule upset detection engine — highlights potential giant-killings |
| 🤖 **AI Analysis** | Claude-powered tactical breakdown for any match (with graceful template fallback) |
| 📱 **Responsive** | Mobile-first design with hamburger nav, touch-friendly interactions |
| 🌐 **SEO Optimized** | OG images, JSON-LD structured data, sitemap, robots.txt |

## 📊 How It Works

```
FIFA Rankings → Elo Ratings → Dixon-Coles Poisson (xG) → Monte Carlo (20,000×) → Champion %
                                                              ↓
                                                         AI Analysis (Claude)
```

1. **Elo Ratings** — Team strength calibrated from FIFA rankings, updated dynamically through each simulated match (K=20 group stage, K=30 knockout)

2. **Dixon-Coles Poisson** — Bivariate Poisson distribution models expected goals and score probabilities, accounting for the empirical 0-0/1-1 draw inflation in football

3. **Monte Carlo Simulation** — 20,000 independent tournament runs:
   - 12 groups × 6 matches each (group stage)
   - FIFA 48-team knockout bracket template
   - Full tiebreaker chain (points → GD → GF → H2H → fair play → drawing of lots)
   - Dynamic Elo updates within each simulation

4. **AI Analysis** — Claude API provides tactical previews: playing styles, key player matchups, historical context, and strategic outlook

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 + Framer Motion |
| Visualization | D3.js, Recharts |
| AI | Claude API (Haiku 4.5) |
| Data | ESPN API / football-data.org |
| Export | html-to-image (share cards) |

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/worldcup-predictor.git
cd worldcup-predictor

# Install
npm install

# Run dev server
npm run dev
# → http://localhost:3000
```

### Environment Variables

```bash
# Optional — enables AI analysis with Claude
ANTHROPIC_API_KEY=sk-ant-...

# Optional — enables live match data
FOOTBALL_DATA_API_KEY=your_api_key
```

Without API keys, the app still works fully — AI analysis falls back to template-based previews, and live scores use mock data.

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx               # Homepage (Hero + featured matches)
│   ├── bracket/page.tsx        # Interactive bracket tree
│   ├── live/page.tsx           # Live scores dashboard
│   ├── share/page.tsx          # Bracket challenge + export
│   ├── teams/page.tsx          # Team profiles + radar comparison
│   ├── methodology/page.tsx    # Model explainer
│   ├── api/
│   │   ├── analyze/route.ts    # AI analysis endpoint (Claude)
│   │   └── predict/route.ts    # Simulation + prediction endpoint
│   ├── sitemap.ts              # Dynamic sitemap
│   ├── robots.ts               # Robots.txt
│   └── opengraph-image.tsx     # OG image generation
├── components/
│   ├── BracketView.tsx         # Interactive bracket + AI panel
│   ├── Hero.tsx                # Landing hero with top contenders
│   ├── MatchCard.tsx           # Match prediction card
│   ├── LiveMatchCard.tsx       # Live score card with polling
│   ├── MobileNav.tsx           # Responsive hamburger menu
│   ├── SharePredictor.tsx      # Bracket challenge builder
│   ├── TeamRadar.tsx           # Radar chart comparison
│   ├── UpsetBadge.tsx          # Upset alert badges
│   └── StructuredData.tsx      # JSON-LD SEO
└── lib/
    ├── prediction/
    │   ├── elo.ts              # Elo rating system
    │   ├── poisson.ts          # Dixon-Coles bivariate Poisson
    │   ├── simulation.ts       # Monte Carlo engine (20K runs)
    │   └── upset.ts            # Upset detection algorithm
    ├── api/espn.ts             # ESPN + football-data.org client
    ├── data/teams.ts           # 48-team database
    ├── cache.ts                # LRU cache with TTL + dedup
    ├── types.ts                # TypeScript types
    └── utils.ts                # Formatting utilities
```

## 🔬 Model Details

### Dixon-Coles Bivariate Poisson

The model extends the basic Poisson with a dependence parameter ρ (rho) that corrects for the empirical excess of low-scoring draws (0-0, 1-1) in football:

```
P(X=x, Y=y) = τ(x,y) · Poisson(x|λ_home) · Poisson(y|λ_away)
```

Where τ adjusts for the correlation between team scores. Expected goals λ are derived from Elo differences using a calibrated log-linear model.

### Monte Carlo Engine

- **20,000 simulations** (up from 10,000 per data scientist recommendation)
- **FIFA 48-team bracket** with correct pairing rules
- **Host advantage**: +50 Elo for USA/Canada/Mexico (neutral venue otherwise)
- **Penalty shootouts**: Elo-difference-weighted probability model
- **Dynamic Elo**: K=20 group stage, K=30 knockout — Elo updates within each simulation run

## 🗺️ Roadmap

- [x] Monte Carlo simulation engine
- [x] Dixon-Coles Poisson model
- [x] Interactive bracket tree
- [x] AI analysis (Claude API)
- [x] Live scores page
- [x] Upset detection engine
- [x] Bracket challenge + image export
- [x] SEO optimization
- [x] Mobile responsive
- [ ] Real match data integration (football-data.org)
- [ ] User accounts + saved predictions
- [ ] Real-time WebSocket live scores
- [ ] Historical accuracy tracking

## 📄 License

MIT — see [LICENSE](LICENSE) file.

---

<p align="center">
  <sub>⚽ Not affiliated with FIFA. For entertainment purposes only. No gambling advice.</sub>
</p>
