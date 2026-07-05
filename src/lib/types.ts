// ============================================================
// 🏆 World Cup 2026 AI Predictor — Core Types
// ============================================================

export interface Team {
  id: string;
  name: string;
  nameCN: string;
  fifaCode: string;
  group: string;
  fifaRanking: number;
  eloRating: number;
  confederation: 'UEFA' | 'CONMEBOL' | 'CONCACAF' | 'CAF' | 'AFC' | 'OFC';
  flag: string; // emoji
  stats: TeamStats;
  keyPlayers: string[];
}

export interface TeamStats {
  attack: number;    // 0-100
  defense: number;   // 0-100
  midfield: number;  // 0-100
  experience: number; // 0-100
  form: number;      // 0-100 (recent results)
}

export interface Match {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  date: string;
  stage: MatchStage;
  group?: string;
  status: 'scheduled' | 'live' | 'finished';
  homeScore?: number;
  awayScore?: number;
  venue: string;
  city: string;
}

export type MatchStage =
  | 'group'
  | 'round_of_32'
  | 'round_of_16'
  | 'quarter_final'
  | 'semi_final'
  | 'third_place'
  | 'final';

export interface MatchPrediction {
  matchId: string;
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  expectedGoals: {
    home: number;
    away: number;
  };
  mostLikelyScore: string;
  confidence: number; // 0-1
  aiAnalysis?: string;
}

export interface TournamentSimulation {
  simulations: number;
  championProbs: Record<string, number>;      // teamId → probability
  finalProbs: Record<string, number>;          // teamId → probability
  semiFinalProbs: Record<string, number>;
  quarterFinalProbs: Record<string, number>;
  roundOf16Probs: Record<string, number>;
  groupStageProbs: Record<string, number>;     // advance from group
  bracket: SimulatedBracket;
}

export interface SimulatedBracket {
  rounds: BracketRound[];
}

export interface BracketRound {
  name: string;
  matches: BracketMatch[];
}

export interface BracketMatch {
  id: string;
  homeTeamId: string | null;
  awayTeamId: string | null;
  homeWinProb?: number;
  awayWinProb?: number;
  winner?: string;
}

export interface TeamAnalysis {
  teamId: string;
  strengths: string[];
  weaknesses: string[];
  keyPlayer: string;
  playingStyle: string;
  tournamentOutlook: string;
}

export interface EspnMatchData {
  id: string;
  date: string;
  status: { type: { name: string } };
  competitions: Array<{
    competitors: Array<{
      id: string;
      uid: string;
      team: { abbreviation: string; displayName: string };
      score: string;
      winner?: boolean;
    }>;
  }>;
}

// Live match state for WebSocket/polling
export interface LiveMatchState {
  matchId: string;
  minute: number;
  homeScore: number;
  awayScore: number;
  events: MatchEvent[];
  possession: { home: number; away: number };
  shots: { home: number; away: number };
}

export interface MatchEvent {
  type: 'goal' | 'card_yellow' | 'card_red' | 'substitution' | 'var';
  minute: number;
  team: 'home' | 'away';
  player: string;
  detail?: string;
}
