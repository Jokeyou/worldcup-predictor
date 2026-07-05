# Reddit — r/soccer post

## Title: I built an AI-powered World Cup 2026 predictor — 20,000 Monte Carlo simulations, Dixon-Coles model, open source

**Demo**: https://worldcup-ai-predictor.vercel.app
**GitHub**: [link]

---

I wanted to see if I could build something more rigorous than "Argentina are favorites because Messi." So I spent a few weeks building a full mathematical prediction engine for the 2026 World Cup.

**How it works:**

1. **Elo Ratings** — calibrated from FIFA rankings, updated dynamically within each simulation run (K=20 group stage, K=30 knockout)
2. **Dixon-Coles Bivariate Poisson** — corrects for the well-known under-prediction of 0-0 and 1-1 draws in standard Poisson models (the ρ parameter)
3. **Monte Carlo (20,000 runs)** — full tournament simulation with FIFA's actual 48-team bracket template, complete tiebreaker chain, and Elo-difference-weighted penalty shootouts

**Key features:**
- 🏟️ Interactive bracket — click any match for AI tactical analysis (Claude)
- ⚡ Live scores dashboard (ESPN/football-data.org ready)
- 🔮 Build-your-own bracket challenge + export as image
- 🚨 Upset detection — multi-rule engine flags potential giant-killings
- 📱 Mobile responsive

**What the model currently says (top 5):**

| # | Team | Win % |
|---|------|-------|
| 1 | 🇦🇷 Argentina | ~21% |
| 2 | 🇫🇷 France | ~19% |
| 3 | 🇪🇸 Spain | ~17% |
| 4 | 🇧🇷 Brazil | ~16% |
| 5 | 🏴󠁧󠁢󠁥󠁮󠁧󠁿 England | ~14% |

The top 5 account for ~87% of championship probability. The remaining 13% is spread across 43 teams — the math says upsets are real.

**Tech stack**: Next.js 16, TypeScript, Tailwind CSS, D3.js, Claude API

I'll post a "predictions vs reality" retrospective after the tournament. Would love feedback from anyone with sports analytics / football modeling experience.

---

---

# Reddit — r/worldcup (shorter version)

## Title: Open-source World Cup 2026 prediction engine — Elo + Dixon-Coles + 20K Monte Carlo sims

Built a free, open-source World Cup predictor. Not "vibes-based" — it's running a Dixon-Coles bivariate Poisson model + 20,000 Monte Carlo tournament simulations following FIFA's actual 48-team bracket.

🔗 https://worldcup-ai-predictor.vercel.app

You can:
- See championship odds for all 48 teams
- Click through the knockout bracket for AI tactical previews
- Build your own bracket and export as an image
- Watch live scores (mock data until tournament starts)

All code on GitHub — would love issues/PRs from the football analytics community.

---

---

# Product Hunt — Launch Copy

## Tagline
🏆 AI-powered World Cup 2026 predictions — 20,000 Monte Carlo sims meet Claude AI analysis

## Description
World Cup 2026 AI Predictor combines three mathematical models (Elo ratings, Dixon-Coles bivariate Poisson, and Monte Carlo simulation) with Claude AI to predict every match, bracket path, and the eventual champion of the 48-team FIFA World Cup.

**Why it's different:**
Most prediction sites use basic Elo or just vibes. We run a full Dixon-Coles bivariate Poisson model — the same approach used in academic football analytics — with 20,000 independent tournament simulations that respect FIFA's actual bracket template and tiebreaker rules.

**What you can do:**
- 🎲 See live championship odds updated with each simulation run
- 🏟️ Explore the interactive knockout bracket with match-level AI analysis
- ⚡ Track live scores (ESPN integration ready)
- 🔮 Build your bracket challenge and export as a shareable image
- 🚨 Get upset alerts when the model detects potential giant-killings
- 📊 Dive into team profiles with radar chart comparisons

**Tech:** Next.js 16 · TypeScript · D3.js · Claude API · Tailwind CSS

**Open source:** GitHub link in the first comment 👇

## Topics
Sports, AI, Data Visualization, Open Source, Football, World Cup, Analytics

## First Comment
Hey Product Hunt! 👋

I built this because I wanted a mathematically rigorous answer to "who's going to win the 2026 World Cup?" — not just pundit takes.

The prediction engine runs three layers:
1. Elo ratings calibrated from FIFA rankings
2. Dixon-Coles bivariate Poisson for match score probabilities
3. 20,000 Monte Carlo tournament simulations

Everything is open source (MIT). The AI analysis uses Claude, the live scores will connect to football-data.org when the tournament starts, and you can build/export your own bracket prediction.

Would love feedback from the PH community — especially anyone with sports data or football analytics experience!

Repo: [GitHub link]
Live: https://worldcup-ai-predictor.vercel.app
