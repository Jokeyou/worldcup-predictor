// ============================================================
// 🏆 World Cup 2026 — 48 Team Database
// FIFA Rankings as of June 2026 | Elo ratings derived
// ============================================================

import { Team } from '@/lib/types';

export const TEAMS: Team[] = [
  // ===== GROUP A =====
  { id: 'mex', name: 'Mexico', nameCN: '墨西哥', fifaCode: 'MEX', group: 'A', fifaRanking: 14, eloRating: 1850, confederation: 'CONCACAF', flag: '🇲🇽', keyPlayers: ['Santiago Giménez', 'Edson Álvarez'], stats: { attack: 75, defense: 65, midfield: 72, experience: 82, form: 78 } },
  { id: 'can', name: 'Canada', nameCN: '加拿大', fifaCode: 'CAN', group: 'A', fifaRanking: 48, eloRating: 1680, confederation: 'CONCACAF', flag: '🇨🇦', keyPlayers: ['Alphonso Davies', 'Jonathan David'], stats: { attack: 72, defense: 58, midfield: 65, experience: 45, form: 74 } },
  { id: 'ned', name: 'Netherlands', nameCN: '荷兰', fifaCode: 'NED', group: 'A', fifaRanking: 7, eloRating: 1950, confederation: 'UEFA', flag: '🇳🇱', keyPlayers: ['Virgil van Dijk', 'Frenkie de Jong'], stats: { attack: 82, defense: 85, midfield: 84, experience: 80, form: 82 } },
  { id: 'egy', name: 'Egypt', nameCN: '埃及', fifaCode: 'EGY', group: 'A', fifaRanking: 35, eloRating: 1720, confederation: 'CAF', flag: '🇪🇬', keyPlayers: ['Mohamed Salah', 'Omar Marmoush'], stats: { attack: 72, defense: 62, midfield: 65, experience: 70, form: 72 } },

  // ===== GROUP B =====
  { id: 'arg', name: 'Argentina', nameCN: '阿根廷', fifaCode: 'ARG', group: 'B', fifaRanking: 1, eloRating: 2110, confederation: 'CONMEBOL', flag: '🇦🇷', keyPlayers: ['Lionel Messi', 'Lautaro Martínez'], stats: { attack: 94, defense: 82, midfield: 90, experience: 95, form: 96 } },
  { id: 'nga', name: 'Nigeria', nameCN: '尼日利亚', fifaCode: 'NGA', group: 'B', fifaRanking: 30, eloRating: 1740, confederation: 'CAF', flag: '🇳🇬', keyPlayers: ['Victor Osimhen', 'Ademola Lookman'], stats: { attack: 80, defense: 62, midfield: 68, experience: 65, form: 75 } },
  { id: 'ukr', name: 'Ukraine', nameCN: '乌克兰', fifaCode: 'UKR', group: 'B', fifaRanking: 24, eloRating: 1790, confederation: 'UEFA', flag: '🇺🇦', keyPlayers: ['Mykhailo Mudryk', 'Artem Dovbyk'], stats: { attack: 74, defense: 70, midfield: 72, experience: 55, form: 76 } },
  { id: 'ven', name: 'Venezuela', nameCN: '委内瑞拉', fifaCode: 'VEN', group: 'B', fifaRanking: 47, eloRating: 1640, confederation: 'CONMEBOL', flag: '🇻🇪', keyPlayers: ['Salomón Rondón', 'Yangel Herrera'], stats: { attack: 62, defense: 60, midfield: 58, experience: 55, form: 68 } },

  // ===== GROUP C =====
  { id: 'fra', name: 'France', nameCN: '法国', fifaCode: 'FRA', group: 'C', fifaRanking: 2, eloRating: 2090, confederation: 'UEFA', flag: '🇫🇷', keyPlayers: ['Kylian Mbappé', 'Aurélien Tchouaméni'], stats: { attack: 95, defense: 85, midfield: 88, experience: 90, form: 93 } },
  { id: 'usa', name: 'United States', nameCN: '美国', fifaCode: 'USA', group: 'C', fifaRanking: 12, eloRating: 1820, confederation: 'CONCACAF', flag: '🇺🇸', keyPlayers: ['Christian Pulisic', 'Giovanni Reyna'], stats: { attack: 76, defense: 70, midfield: 75, experience: 70, form: 78 } },
  { id: 'sen', name: 'Senegal', nameCN: '塞内加尔', fifaCode: 'SEN', group: 'C', fifaRanking: 18, eloRating: 1780, confederation: 'CAF', flag: '🇸🇳', keyPlayers: ['Sadio Mané', 'Nicolas Jackson'], stats: { attack: 78, defense: 75, midfield: 72, experience: 72, form: 76 } },
  { id: 'svn', name: 'Slovenia', nameCN: '斯洛文尼亚', fifaCode: 'SVN', group: 'C', fifaRanking: 58, eloRating: 1620, confederation: 'UEFA', flag: '🇸🇮', keyPlayers: ['Benjamin Šeško', 'Jan Oblak'], stats: { attack: 60, defense: 68, midfield: 58, experience: 40, form: 70 } },

  // ===== GROUP D =====
  { id: 'eng', name: 'England', nameCN: '英格兰', fifaCode: 'ENG', group: 'D', fifaRanking: 4, eloRating: 2060, confederation: 'UEFA', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', keyPlayers: ['Jude Bellingham', 'Harry Kane'], stats: { attack: 90, defense: 82, midfield: 92, experience: 85, form: 90 } },
  { id: 'per', name: 'Peru', nameCN: '秘鲁', fifaCode: 'PER', group: 'D', fifaRanking: 33, eloRating: 1700, confederation: 'CONMEBOL', flag: '🇵🇪', keyPlayers: ['Gianluca Lapadula', 'Pedro Aquino'], stats: { attack: 65, defense: 62, midfield: 60, experience: 65, form: 66 } },
  { id: 'mar', name: 'Morocco', nameCN: '摩洛哥', fifaCode: 'MAR', group: 'D', fifaRanking: 13, eloRating: 1830, confederation: 'CAF', flag: '🇲🇦', keyPlayers: ['Achraf Hakimi', 'Brahim Díaz'], stats: { attack: 78, defense: 80, midfield: 76, experience: 75, form: 82 } },
  { id: 'den', name: 'Denmark', nameCN: '丹麦', fifaCode: 'DEN', group: 'D', fifaRanking: 21, eloRating: 1820, confederation: 'UEFA', flag: '🇩🇰', keyPlayers: ['Rasmus Højlund', 'Christian Eriksen'], stats: { attack: 74, defense: 76, midfield: 78, experience: 75, form: 74 } },

  // ===== GROUP E =====
  { id: 'bra', name: 'Brazil', nameCN: '巴西', fifaCode: 'BRA', group: 'E', fifaRanking: 5, eloRating: 2070, confederation: 'CONMEBOL', flag: '🇧🇷', keyPlayers: ['Vinícius Júnior', 'Rodrygo'], stats: { attack: 93, defense: 80, midfield: 88, experience: 85, form: 88 } },
  { id: 'sui', name: 'Switzerland', nameCN: '瑞士', fifaCode: 'SUI', group: 'E', fifaRanking: 17, eloRating: 1810, confederation: 'UEFA', flag: '🇨🇭', keyPlayers: ['Granit Xhaka', 'Manuel Akanji'], stats: { attack: 70, defense: 78, midfield: 74, experience: 78, form: 74 } },
  { id: 'alg', name: 'Algeria', nameCN: '阿尔及利亚', fifaCode: 'ALG', group: 'E', fifaRanking: 37, eloRating: 1700, confederation: 'CAF', flag: '🇩🇿', keyPlayers: ['Riyad Mahrez', 'Amine Gouiri'], stats: { attack: 72, defense: 62, midfield: 68, experience: 70, form: 72 } },
  { id: 'nor', name: 'Norway', nameCN: '挪威', fifaCode: 'NOR', group: 'E', fifaRanking: 44, eloRating: 1710, confederation: 'UEFA', flag: '🇳🇴', keyPlayers: ['Erling Haaland', 'Martin Ødegaard'], stats: { attack: 88, defense: 65, midfield: 75, experience: 45, form: 82 } },

  // ===== GROUP F =====
  { id: 'ger', name: 'Germany', nameCN: '德国', fifaCode: 'GER', group: 'F', fifaRanking: 10, eloRating: 1940, confederation: 'UEFA', flag: '🇩🇪', keyPlayers: ['Jamal Musiala', 'Florian Wirtz'], stats: { attack: 86, defense: 78, midfield: 88, experience: 82, form: 86 } },
  { id: 'col', name: 'Colombia', nameCN: '哥伦比亚', fifaCode: 'COL', group: 'F', fifaRanking: 9, eloRating: 1880, confederation: 'CONMEBOL', flag: '🇨🇴', keyPlayers: ['Luis Díaz', 'James Rodríguez'], stats: { attack: 82, defense: 72, midfield: 76, experience: 78, form: 85 } },
  { id: 'srb', name: 'Serbia', nameCN: '塞尔维亚', fifaCode: 'SRB', group: 'F', fifaRanking: 32, eloRating: 1750, confederation: 'UEFA', flag: '🇷🇸', keyPlayers: ['Dušan Vlahović', 'Sergej Milinković-Savić'], stats: { attack: 76, defense: 65, midfield: 72, experience: 60, form: 72 } },
  { id: 'mls', name: 'Malaysia', nameCN: '马来西亚', fifaCode: 'MLS', group: 'F', fifaRanking: 138, eloRating: 1420, confederation: 'AFC', flag: '🇲🇾', keyPlayers: ['Arif Aiman'], stats: { attack: 45, defense: 35, midfield: 42, experience: 30, form: 52 } },

  // ===== GROUP G =====
  { id: 'por', name: 'Portugal', nameCN: '葡萄牙', fifaCode: 'POR', group: 'G', fifaRanking: 6, eloRating: 1990, confederation: 'UEFA', flag: '🇵🇹', keyPlayers: ['Cristiano Ronaldo', 'Bruno Fernandes'], stats: { attack: 88, defense: 82, midfield: 86, experience: 92, form: 86 } },
  { id: 'cro', name: 'Croatia', nameCN: '克罗地亚', fifaCode: 'CRO', group: 'G', fifaRanking: 8, eloRating: 1920, confederation: 'UEFA', flag: '🇭🇷', keyPlayers: ['Luka Modrić', 'Joško Gvardiol'], stats: { attack: 78, defense: 82, midfield: 88, experience: 90, form: 78 } },
  { id: 'mls2', name: 'Costa Rica', nameCN: '哥斯达黎加', fifaCode: 'CRC', group: 'G', fifaRanking: 52, eloRating: 1600, confederation: 'CONCACAF', flag: '🇨🇷', keyPlayers: ['Keylor Navas', 'Jewison Bennette'], stats: { attack: 55, defense: 62, midfield: 52, experience: 72, form: 60 } },
  { id: 'uzb', name: 'Uzbekistan', nameCN: '乌兹别克斯坦', fifaCode: 'UZB', group: 'G', fifaRanking: 61, eloRating: 1550, confederation: 'AFC', flag: '🇺🇿', keyPlayers: ['Eldor Shomurodov'], stats: { attack: 55, defense: 52, midfield: 50, experience: 40, form: 62 } },

  // ===== GROUP H =====
  { id: 'esp', name: 'Spain', nameCN: '西班牙', fifaCode: 'ESP', group: 'H', fifaRanking: 3, eloRating: 2080, confederation: 'UEFA', flag: '🇪🇸', keyPlayers: ['Lamine Yamal', 'Pedri'], stats: { attack: 92, defense: 84, midfield: 93, experience: 82, form: 94 } },
  { id: 'bel', name: 'Belgium', nameCN: '比利时', fifaCode: 'BEL', group: 'H', fifaRanking: 11, eloRating: 1900, confederation: 'UEFA', flag: '🇧🇪', keyPlayers: ['Kevin De Bruyne', 'Jérémy Doku'], stats: { attack: 84, defense: 72, midfield: 85, experience: 85, form: 76 } },
  { id: 'jpn', name: 'Japan', nameCN: '日本', fifaCode: 'JPN', group: 'H', fifaRanking: 15, eloRating: 1830, confederation: 'AFC', flag: '🇯🇵', keyPlayers: ['Kaoru Mitoma', 'Takefusa Kubo'], stats: { attack: 76, defense: 72, midfield: 80, experience: 72, form: 82 } },
  { id: 'cmr', name: 'Cameroon', nameCN: '喀麦隆', fifaCode: 'CMR', group: 'H', fifaRanking: 42, eloRating: 1630, confederation: 'CAF', flag: '🇨🇲', keyPlayers: ['André Onana', 'Vincent Aboubakar'], stats: { attack: 65, defense: 58, midfield: 62, experience: 70, form: 64 } },

  // ===== GROUP I =====
  { id: 'ita', name: 'Italy', nameCN: '意大利', fifaCode: 'ITA', group: 'I', fifaRanking: 16, eloRating: 1880, confederation: 'UEFA', flag: '🇮🇹', keyPlayers: ['Nicolò Barella', 'Gianluigi Donnarumma'], stats: { attack: 78, defense: 88, midfield: 82, experience: 80, form: 82 } },
  { id: 'ecu', name: 'Ecuador', nameCN: '厄瓜多尔', fifaCode: 'ECU', group: 'I', fifaRanking: 26, eloRating: 1760, confederation: 'CONMEBOL', flag: '🇪🇨', keyPlayers: ['Moisés Caicedo', 'Piero Hincapié'], stats: { attack: 68, defense: 70, midfield: 72, experience: 55, form: 74 } },
  { id: 'pol', name: 'Poland', nameCN: '波兰', fifaCode: 'POL', group: 'I', fifaRanking: 28, eloRating: 1770, confederation: 'UEFA', flag: '🇵🇱', keyPlayers: ['Robert Lewandowski', 'Piotr Zieliński'], stats: { attack: 76, defense: 65, midfield: 68, experience: 82, form: 70 } },
  { id: 'aus', name: 'Australia', nameCN: '澳大利亚', fifaCode: 'AUS', group: 'I', fifaRanking: 23, eloRating: 1720, confederation: 'AFC', flag: '🇦🇺', keyPlayers: ['Harry Souttar', 'Riley McGree'], stats: { attack: 62, defense: 65, midfield: 60, experience: 60, form: 72 } },

  // ===== GROUP J =====
  { id: 'uru', name: 'Uruguay', nameCN: '乌拉圭', fifaCode: 'URU', group: 'J', fifaRanking: 19, eloRating: 1860, confederation: 'CONMEBOL', flag: '🇺🇾', keyPlayers: ['Federico Valverde', 'Darwin Núñez'], stats: { attack: 82, defense: 78, midfield: 80, experience: 85, form: 82 } },
  { id: 'kor', name: 'South Korea', nameCN: '韩国', fifaCode: 'KOR', group: 'J', fifaRanking: 22, eloRating: 1780, confederation: 'AFC', flag: '🇰🇷', keyPlayers: ['Son Heung-min', 'Kim Min-jae'], stats: { attack: 78, defense: 72, midfield: 74, experience: 78, form: 76 } },
  { id: 'aut', name: 'Austria', nameCN: '奥地利', fifaCode: 'AUT', group: 'J', fifaRanking: 25, eloRating: 1800, confederation: 'UEFA', flag: '🇦🇹', keyPlayers: ['David Alaba', 'Konrad Laimer'], stats: { attack: 72, defense: 74, midfield: 76, experience: 68, form: 78 } },
  { id: 'jam', name: 'Jamaica', nameCN: '牙买加', fifaCode: 'JAM', group: 'J', fifaRanking: 55, eloRating: 1570, confederation: 'CONCACAF', flag: '🇯🇲', keyPlayers: ['Michail Antonio', 'Leon Bailey'], stats: { attack: 62, defense: 48, midfield: 50, experience: 45, form: 62 } },

  // ===== GROUP K =====
  { id: 'sau', name: 'Saudi Arabia', nameCN: '沙特阿拉伯', fifaCode: 'KSA', group: 'K', fifaRanking: 56, eloRating: 1580, confederation: 'AFC', flag: '🇸🇦', keyPlayers: ['Salem Al-Dawsari', 'Firas Al-Buraikan'], stats: { attack: 58, defense: 55, midfield: 52, experience: 65, form: 60 } },
  { id: 'rus', name: 'Russia', nameCN: '俄罗斯', fifaCode: 'RUS', group: 'K', fifaRanking: 34, eloRating: 1760, confederation: 'UEFA', flag: '🇷🇺', keyPlayers: ['Aleksandr Golovin', 'Arsen Zakharyan'], stats: { attack: 70, defense: 68, midfield: 72, experience: 65, form: 72 } },
  { id: 'par', name: 'Paraguay', nameCN: '巴拉圭', fifaCode: 'PAR', group: 'K', fifaRanking: 50, eloRating: 1620, confederation: 'CONMEBOL', flag: '🇵🇾', keyPlayers: ['Miguel Almirón', 'Julio Enciso'], stats: { attack: 62, defense: 60, midfield: 58, experience: 60, form: 66 } },
  { id: 'gre', name: 'Greece', nameCN: '希腊', fifaCode: 'GRE', group: 'K', fifaRanking: 51, eloRating: 1650, confederation: 'UEFA', flag: '🇬🇷', keyPlayers: ['Anastasios Bakasetas', 'Vangelis Pavlidis'], stats: { attack: 60, defense: 70, midfield: 62, experience: 58, form: 68 } },

  // ===== GROUP L =====
  { id: 'civ', name: 'Ivory Coast', nameCN: '科特迪瓦', fifaCode: 'CIV', group: 'L', fifaRanking: 38, eloRating: 1710, confederation: 'CAF', flag: '🇨🇮', keyPlayers: ['Sébastien Haller', 'Franck Kessié'], stats: { attack: 74, defense: 65, midfield: 70, experience: 68, form: 76 } },
  { id: 'irn', name: 'Iran', nameCN: '伊朗', fifaCode: 'IRN', group: 'L', fifaRanking: 20, eloRating: 1760, confederation: 'AFC', flag: '🇮🇷', keyPlayers: ['Mehdi Taremi', 'Saman Ghoddos'], stats: { attack: 70, defense: 72, midfield: 65, experience: 75, form: 78 } },
  { id: 'wal', name: 'Wales', nameCN: '威尔士', fifaCode: 'WAL', group: 'L', fifaRanking: 29, eloRating: 1740, confederation: 'UEFA', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', keyPlayers: ['Brennan Johnson', 'Neco Williams'], stats: { attack: 68, defense: 65, midfield: 66, experience: 62, form: 70 } },
  { id: 'chi', name: 'Chile', nameCN: '智利', fifaCode: 'CHI', group: 'L', fifaRanking: 40, eloRating: 1680, confederation: 'CONMEBOL', flag: '🇨🇱', keyPlayers: ['Alexis Sánchez', 'Ben Brereton'], stats: { attack: 65, defense: 62, midfield: 62, experience: 78, form: 64 } },
];

export const getTeam = (id: string): Team | undefined => TEAMS.find(t => t.id === id);
export const getTeamsByGroup = (group: string): Team[] => TEAMS.filter(t => t.group === group);
export const GROUPS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
export const TOP_TEAMS = TEAMS.filter(t => t.eloRating >= 1900).sort((a, b) => b.eloRating - a.eloRating);
