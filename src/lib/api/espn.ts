// ============================================================
// ⚡ ESPN API + Live Data Fetcher
// ============================================================

const ESPN_BASE = 'https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world';
const FOOTBALL_DATA_BASE = 'https://api.football-data.org/v4';

// Cache for 30 seconds
let scoreboardCache: { data: any; timestamp: number } | null = null;

export async function fetchLiveScoreboard() {
  const now = Date.now();
  if (scoreboardCache && now - scoreboardCache.timestamp < 30_000) {
    return scoreboardCache.data;
  }

  try {
    const res = await fetch(`${ESPN_BASE}/scoreboard`, { next: { revalidate: 30 } });
    if (!res.ok) throw new Error(`ESPN API error: ${res.status}`);
    const data = await res.json();
    scoreboardCache = { data, timestamp: now };
    return data;
  } catch (err) {
    console.error('Failed to fetch scoreboard:', err);
    return null;
  }
}

export async function fetchMatchSummary(matchId: string) {
  try {
    const res = await fetch(`${ESPN_BASE}/summary?event=${matchId}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchTeamInfo(teamId: string) {
  try {
    const res = await fetch(`${ESPN_BASE}/teams/${teamId}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

// football-data.org (needs API key in env)
export async function fetchWorldCupMatches() {
  const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(`${FOOTBALL_DATA_BASE}/competitions/WC/matches`, {
      headers: { 'X-Auth-Token': apiKey },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchWorldCupStandings() {
  const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(`${FOOTBALL_DATA_BASE}/competitions/WC/standings`, {
      headers: { 'X-Auth-Token': apiKey },
      next: { revalidate: 120 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
