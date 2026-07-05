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
  <b>Elo Ratings · Dixon-Coles Poisson · Monte Carlo · AI Analysis</b><br/>
  Predict every match, bracket, and champion of the 2026 FIFA World Cup with math and code.
</p>

<p align="center">
  <a href="https://worldcup-predictor-tan-xi.vercel.app"><b>🔮 Live Demo</b></a> ·
  <a href="#-how-it-works"><b>📊 How It Works</b></a> ·
  <a href="#-features"><b>✨ Features</b></a> ·
  <a href="#-quick-start"><b>🚀 Quick Start</b></a> ·
  <a href="#-contributing"><b>🤝 Contributing</b></a>
</p>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎲 **Monte Carlo Simulation** | 20,000 full-tournament runs from current round to final |
| 📊 **Real Results + Prediction** | Locked-in real scores for completed matches, algorithm for future ones |
| 🏟️ **Bracket Wheel** | Interactive concentric ring wheel — drag to rotate, 32→16→QF→SF→🏆 center |
| ⚡ **Live Scores** | 18 real knockout match results with dates and auto-refresh |
| 🏟️ **Knockout Bracket** | Real R16 bracket — green for finished (with scores), grey for scheduled |
| 🚨 **Upset Detection** | 4-rule engine auto-detects giant-killings |
| 🔮 **AI Analysis** | Claude API tactical breakdown (optional) |
| 📱 **Responsive** | Mobile / tablet / desktop |
| 🌐 **SEO** | OG images + JSON-LD + sitemap + robots.txt |

## 📊 How It Works

```
FIFA Rankings → Elo Ratings → Dixon-Coles Poisson (xG) → Monte Carlo (20K×) → Champion %
                                                              ↓
                                                      Completed = real result
                                                      Future = algorithm prediction
```

1. **Elo Ratings** — Team strength from FIFA rankings, dynamically updated each simulated match
2. **Dixon-Coles Poisson** — Bivariate Poisson distribution for score probabilities, correcting for 0-0/1-1 draw inflation
3. **Monte Carlo Simulation** — 20,000 independent tournament runs from current state
4. **Real Result Fusion** — Completed matches locked in with real scores; only simulate future rounds

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router + Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 + Framer Motion |
| Visualization | D3.js + SVG |
| AI | Claude API (Haiku 4.5) |
| Hosting | Vercel |

## 🚀 Quick Start

```bash
git clone https://github.com/Jokeyou/worldcup-predictor.git
cd worldcup-predictor
npm install
npm run dev
# → http://localhost:3000
```

### Environment Variables (optional)

```bash
ANTHROPIC_API_KEY=sk-ant-...    # AI tactical analysis
FOOTBALL_DATA_API_KEY=xxx       # Live match data
```

Everything works without them — AI falls back to template previews, scores use built-in real data.

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Homepage (Hero + featured matches)
│   ├── bracket/page.tsx            # Knockout bracket + predictions
│   ├── live/page.tsx               # Live scores + bracket wheel
│   ├── share/page.tsx              # My prediction + share
│   ├── teams/page.tsx              # Team analysis
│   ├── methodology/page.tsx        # Model explainer
│   ├── api/predict/route.ts        # Prediction API
│   └── api/analyze/route.ts        # AI analysis API
├── components/
│   ├── BracketWheel.tsx            # Circular bracket wheel
│   ├── BracketView.tsx             # Knockout bracket panel
│   ├── Hero.tsx                    # Champion prediction hero
│   ├── MatchCard.tsx               # Match prediction card
│   ├── LiveMatchCard.tsx           # Live score card
│   └── AppNav.tsx                  # Navigation with active state
└── lib/
    ├── prediction/
    │   ├── elo.ts                  # Elo rating system
    │   ├── poisson.ts              # Dixon-Coles Poisson model
    │   ├── simulation.ts           # Monte Carlo engine
    │   └── upset.ts                # Upset detection
    ├── data/
    │   ├── teams.ts                # 48-team database
    │   └── results.ts              # Real match results
    └── api/espn.ts                 # ESPN + football-data.org client
```

## 🤝 Contributing

> **Let the world's most beautiful game unfold in code.**
>
> Whether you're into React, D3, statistics, football analytics, or just love the World Cup —
> **there's a place for you here.**

| Area | Who | What |
|------|-----|------|
| 🎨 **Frontend/UX** | React/D3 devs | Wheel animation, bracket interactions, mobile UX |
| 📊 **Data/Algorithms** | Data scientists | Refine Poisson params, integrate live APIs, calibrate Elo |
| 🎨 **Visual Design** | Designers | Dark theme polish, wheel colors, card redesign |
| 📝 **Content** | Football fans | Team data verification, translations, tactics write-ups |
| 🔧 **Engineering** | Full-stack/DevOps | CI/CD, perf optimization, WebSocket live scores |
| 📣 **Outreach** | Sharers | Reddit/HN/Product Hunt, tutorials, feature requests |

```bash
# 1. Fork this repo
# 2. Create your feature branch
git checkout -b feature/amazing-feature

# 3. Commit your changes
git commit -m 'feat: add amazing feature'

# 4. Push
git push origin feature/amazing-feature

# 5. Open a Pull Request
```

## 🗺️ Roadmap

- [x] Monte Carlo engine (20K runs)
- [x] Dixon-Coles Poisson model
- [x] Knockout bracket + predictions
- [x] Real result fusion
- [x] Circular bracket wheel (drag to rotate)
- [x] Live scores (18 real knockout matches)
- [x] Upset detection engine
- [x] AI analysis (Claude API)
- [x] SEO (OG/sitemap/JSON-LD)
- [x] Mobile responsive
- [ ] football-data.org live API
- [ ] WebSocket real-time scores
- [ ] User accounts + saved predictions
- [ ] Post-tournament accuracy tracking
- [ ] Bayesian hierarchical model
- [ ] i18n (EN/ES/AR/FR)

## 📄 License

MIT — do whatever you want.

---

<p align="center">
  <sub>⚽ Not affiliated with FIFA. For entertainment only. No gambling advice. Data: FIFA.com / AS.com / ESPN.</sub>
</p>
