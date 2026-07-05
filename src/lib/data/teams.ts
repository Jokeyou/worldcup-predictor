// ============================================================
// 🏆 World Cup 2026 — 48 Teams (REAL qualifying teams + groups)
// Source: FIFA.com, AS.com, ESPN | Updated: 2026-07-05
// ============================================================

import { Team } from '@/lib/types';

export const TEAMS: Team[] = [
  // ===== GROUP A =====
  { id: 'mex', name: 'Mexico', nameCN: '墨西哥', fifaCode: 'MEX', group: 'A', fifaRanking: 14, eloRating: 1850, confederation: 'CONCACAF', flag: '🇲🇽', keyPlayers: ['Santiago Giménez', 'Edson Álvarez'], stats: { attack: 78, defense: 68, midfield: 74, experience: 82, form: 80 } },
  { id: 'rsa', name: 'South Africa', nameCN: '南非', fifaCode: 'RSA', group: 'A', fifaRanking: 57, eloRating: 1580, confederation: 'CAF', flag: '🇿🇦', keyPlayers: ['Percy Tau', 'Lyle Foster'], stats: { attack: 62, defense: 58, midfield: 60, experience: 60, form: 72 } },
  { id: 'kor', name: 'South Korea', nameCN: '韩国', fifaCode: 'KOR', group: 'A', fifaRanking: 22, eloRating: 1760, confederation: 'AFC', flag: '🇰🇷', keyPlayers: ['Son Heung-min', 'Lee Kang-in'], stats: { attack: 76, defense: 68, midfield: 72, experience: 78, form: 74 } },
  { id: 'cze', name: 'Czechia', nameCN: '捷克', fifaCode: 'CZE', group: 'A', fifaRanking: 36, eloRating: 1700, confederation: 'UEFA', flag: '🇨🇿', keyPlayers: ['Patrik Schick', 'Tomáš Souček'], stats: { attack: 68, defense: 66, midfield: 70, experience: 65, form: 66 } },

  // ===== GROUP B =====
  { id: 'sui', name: 'Switzerland', nameCN: '瑞士', fifaCode: 'SUI', group: 'B', fifaRanking: 17, eloRating: 1820, confederation: 'UEFA', flag: '🇨🇭', keyPlayers: ['Granit Xhaka', 'Manuel Akanji'], stats: { attack: 72, defense: 78, midfield: 76, experience: 78, form: 80 } },
  { id: 'can', name: 'Canada', nameCN: '加拿大', fifaCode: 'CAN', group: 'B', fifaRanking: 48, eloRating: 1680, confederation: 'CONCACAF', flag: '🇨🇦', keyPlayers: ['Alphonso Davies', 'Jonathan David'], stats: { attack: 72, defense: 58, midfield: 65, experience: 45, form: 78 } },
  { id: 'bih', name: 'Bosnia & Herzegovina', nameCN: '波黑', fifaCode: 'BIH', group: 'B', fifaRanking: 63, eloRating: 1600, confederation: 'UEFA', flag: '🇧🇦', keyPlayers: ['Edin Džeko', 'Miralem Pjanić'], stats: { attack: 65, defense: 58, midfield: 66, experience: 72, form: 60 } },
  { id: 'qat', name: 'Qatar', nameCN: '卡塔尔', fifaCode: 'QAT', group: 'B', fifaRanking: 53, eloRating: 1560, confederation: 'AFC', flag: '🇶🇦', keyPlayers: ['Akram Afif', 'Almoez Ali'], stats: { attack: 62, defense: 52, midfield: 58, experience: 55, form: 55 } },

  // ===== GROUP C =====
  { id: 'bra', name: 'Brazil', nameCN: '巴西', fifaCode: 'BRA', group: 'C', fifaRanking: 5, eloRating: 2070, confederation: 'CONMEBOL', flag: '🇧🇷', keyPlayers: ['Vinícius Júnior', 'Rodrygo'], stats: { attack: 94, defense: 80, midfield: 88, experience: 85, form: 90 } },
  { id: 'mar', name: 'Morocco', nameCN: '摩洛哥', fifaCode: 'MAR', group: 'C', fifaRanking: 13, eloRating: 1850, confederation: 'CAF', flag: '🇲🇦', keyPlayers: ['Achraf Hakimi', 'Brahim Díaz'], stats: { attack: 80, defense: 82, midfield: 78, experience: 75, form: 88 } },
  { id: 'sco', name: 'Scotland', nameCN: '苏格兰', fifaCode: 'SCO', group: 'C', fifaRanking: 39, eloRating: 1680, confederation: 'UEFA', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', keyPlayers: ['Andy Robertson', 'Scott McTominay'], stats: { attack: 66, defense: 68, midfield: 65, experience: 62, form: 68 } },
  { id: 'hai', name: 'Haiti', nameCN: '海地', fifaCode: 'HAI', group: 'C', fifaRanking: 86, eloRating: 1450, confederation: 'CONCACAF', flag: '🇭🇹', keyPlayers: ['Frantzdy Pierrot', 'Carlens Arcus'], stats: { attack: 50, defense: 42, midfield: 45, experience: 35, form: 52 } },

  // ===== GROUP D =====
  { id: 'usa', name: 'United States', nameCN: '美国', fifaCode: 'USA', group: 'D', fifaRanking: 12, eloRating: 1840, confederation: 'CONCACAF', flag: '🇺🇸', keyPlayers: ['Christian Pulisic', 'Giovanni Reyna'], stats: { attack: 78, defense: 72, midfield: 76, experience: 70, form: 82 } },
  { id: 'aus', name: 'Australia', nameCN: '澳大利亚', fifaCode: 'AUS', group: 'D', fifaRanking: 26, eloRating: 1720, confederation: 'AFC', flag: '🇦🇺', keyPlayers: ['Nestory Irankunda', 'Garang Kuol'], stats: { attack: 68, defense: 65, midfield: 65, experience: 62, form: 72 } },
  { id: 'par', name: 'Paraguay', nameCN: '巴拉圭', fifaCode: 'PAR', group: 'D', fifaRanking: 50, eloRating: 1620, confederation: 'CONMEBOL', flag: '🇵🇾', keyPlayers: ['Miguel Almirón', 'Julio Enciso'], stats: { attack: 64, defense: 62, midfield: 60, experience: 62, form: 68 } },
  { id: 'tur', name: 'Türkiye', nameCN: '土耳其', fifaCode: 'TUR', group: 'D', fifaRanking: 41, eloRating: 1720, confederation: 'UEFA', flag: '🇹🇷', keyPlayers: ['Hakan Çalhanoğlu', 'Arda Güler'], stats: { attack: 74, defense: 65, midfield: 75, experience: 62, form: 72 } },

  // ===== GROUP E =====
  { id: 'ger', name: 'Germany', nameCN: '德国', fifaCode: 'GER', group: 'E', fifaRanking: 10, eloRating: 1960, confederation: 'UEFA', flag: '🇩🇪', keyPlayers: ['Jamal Musiala', 'Florian Wirtz'], stats: { attack: 88, defense: 78, midfield: 88, experience: 82, form: 88 } },
  { id: 'civ', name: 'Ivory Coast', nameCN: '科特迪瓦', fifaCode: 'CIV', group: 'E', fifaRanking: 38, eloRating: 1720, confederation: 'CAF', flag: '🇨🇮', keyPlayers: ['Sébastien Haller', 'Franck Kessié'], stats: { attack: 75, defense: 66, midfield: 72, experience: 68, form: 78 } },
  { id: 'ecu', name: 'Ecuador', nameCN: '厄瓜多尔', fifaCode: 'ECU', group: 'E', fifaRanking: 31, eloRating: 1740, confederation: 'CONMEBOL', flag: '🇪🇨', keyPlayers: ['Moisés Caicedo', 'Piero Hincapié'], stats: { attack: 70, defense: 72, midfield: 74, experience: 58, form: 74 } },
  { id: 'cuw', name: 'Curaçao', nameCN: '库拉索', fifaCode: 'CUW', group: 'E', fifaRanking: 80, eloRating: 1400, confederation: 'CONCACAF', flag: '🇨🇼', keyPlayers: ['Leandro Bacuna', 'Rangelo Janga'], stats: { attack: 48, defense: 40, midfield: 45, experience: 40, form: 55 } },

  // ===== GROUP F =====
  { id: 'ned', name: 'Netherlands', nameCN: '荷兰', fifaCode: 'NED', group: 'F', fifaRanking: 7, eloRating: 1960, confederation: 'UEFA', flag: '🇳🇱', keyPlayers: ['Virgil van Dijk', 'Frenkie de Jong'], stats: { attack: 84, defense: 85, midfield: 84, experience: 82, form: 86 } },
  { id: 'jpn', name: 'Japan', nameCN: '日本', fifaCode: 'JPN', group: 'F', fifaRanking: 18, eloRating: 1800, confederation: 'AFC', flag: '🇯🇵', keyPlayers: ['Takefusa Kubo', 'Kaoru Mitoma'], stats: { attack: 78, defense: 72, midfield: 80, experience: 75, form: 82 } },
  { id: 'swe', name: 'Sweden', nameCN: '瑞典', fifaCode: 'SWE', group: 'F', fifaRanking: 27, eloRating: 1750, confederation: 'UEFA', flag: '🇸🇪', keyPlayers: ['Alexander Isak', 'Viktor Gyökeres'], stats: { attack: 80, defense: 72, midfield: 72, experience: 68, form: 78 } },
  { id: 'tun', name: 'Tunisia', nameCN: '突尼斯', fifaCode: 'TUN', group: 'F', fifaRanking: 45, eloRating: 1620, confederation: 'CAF', flag: '🇹🇳', keyPlayers: ['Anis Ben Slimane', 'Hannibal Mejbri'], stats: { attack: 60, defense: 62, midfield: 65, experience: 60, form: 58 } },

  // ===== GROUP G =====
  { id: 'bel', name: 'Belgium', nameCN: '比利时', fifaCode: 'BEL', group: 'G', fifaRanking: 3, eloRating: 2020, confederation: 'UEFA', flag: '🇧🇪', keyPlayers: ['Kevin De Bruyne', 'Jérémy Doku'], stats: { attack: 88, defense: 78, midfield: 90, experience: 88, form: 84 } },
  { id: 'egy', name: 'Egypt', nameCN: '埃及', fifaCode: 'EGY', group: 'G', fifaRanking: 35, eloRating: 1740, confederation: 'CAF', flag: '🇪🇬', keyPlayers: ['Mohamed Salah', 'Omar Marmoush'], stats: { attack: 76, defense: 65, midfield: 68, experience: 72, form: 78 } },
  { id: 'irn', name: 'Iran', nameCN: '伊朗', fifaCode: 'IRN', group: 'G', fifaRanking: 20, eloRating: 1760, confederation: 'AFC', flag: '🇮🇷', keyPlayers: ['Mehdi Taremi', 'Saman Ghoddos'], stats: { attack: 70, defense: 72, midfield: 65, experience: 75, form: 72 } },
  { id: 'nzl', name: 'New Zealand', nameCN: '新西兰', fifaCode: 'NZL', group: 'G', fifaRanking: 94, eloRating: 1480, confederation: 'OFC', flag: '🇳🇿', keyPlayers: ['Chris Wood', 'Sarpreet Singh'], stats: { attack: 55, defense: 50, midfield: 52, experience: 55, form: 58 } },

  // ===== GROUP H =====
  { id: 'esp', name: 'Spain', nameCN: '西班牙', fifaCode: 'ESP', group: 'H', fifaRanking: 8, eloRating: 2000, confederation: 'UEFA', flag: '🇪🇸', keyPlayers: ['Lamine Yamal', 'Pedri'], stats: { attack: 90, defense: 82, midfield: 92, experience: 78, form: 92 } },
  { id: 'cpv', name: 'Cape Verde', nameCN: '佛得角', fifaCode: 'CPV', group: 'H', fifaRanking: 65, eloRating: 1520, confederation: 'CAF', flag: '🇨🇻', keyPlayers: ['Ryan Mendes', 'Jamiro Monteiro'], stats: { attack: 58, defense: 55, midfield: 56, experience: 48, form: 65 } },
  { id: 'uru', name: 'Uruguay', nameCN: '乌拉圭', fifaCode: 'URU', group: 'H', fifaRanking: 15, eloRating: 1860, confederation: 'CONMEBOL', flag: '🇺🇾', keyPlayers: ['Federico Valverde', 'Darwin Núñez'], stats: { attack: 82, defense: 78, midfield: 80, experience: 82, form: 76 } },
  { id: 'ksa', name: 'Saudi Arabia', nameCN: '沙特阿拉伯', fifaCode: 'KSA', group: 'H', fifaRanking: 56, eloRating: 1580, confederation: 'AFC', flag: '🇸🇦', keyPlayers: ['Salem Al-Dawsari', 'Firas Al-Buraikan'], stats: { attack: 58, defense: 55, midfield: 52, experience: 65, form: 60 } },

  // ===== GROUP I =====
  { id: 'fra', name: 'France', nameCN: '法国', fifaCode: 'FRA', group: 'I', fifaRanking: 2, eloRating: 2100, confederation: 'UEFA', flag: '🇫🇷', keyPlayers: ['Kylian Mbappé', 'Aurélien Tchouaméni'], stats: { attack: 95, defense: 85, midfield: 88, experience: 90, form: 94 } },
  { id: 'nor', name: 'Norway', nameCN: '挪威', fifaCode: 'NOR', group: 'I', fifaRanking: 44, eloRating: 1740, confederation: 'UEFA', flag: '🇳🇴', keyPlayers: ['Erling Haaland', 'Martin Ødegaard'], stats: { attack: 90, defense: 66, midfield: 78, experience: 45, form: 85 } },
  { id: 'sen', name: 'Senegal', nameCN: '塞内加尔', fifaCode: 'SEN', group: 'I', fifaRanking: 19, eloRating: 1780, confederation: 'CAF', flag: '🇸🇳', keyPlayers: ['Sadio Mané', 'Nicolas Jackson'], stats: { attack: 78, defense: 74, midfield: 72, experience: 72, form: 74 } },
  { id: 'irq', name: 'Iraq', nameCN: '伊拉克', fifaCode: 'IRQ', group: 'I', fifaRanking: 68, eloRating: 1500, confederation: 'AFC', flag: '🇮🇶', keyPlayers: ['Aymen Hussein', 'Zidane Iqbal'], stats: { attack: 52, defense: 45, midfield: 48, experience: 40, form: 52 } },

  // ===== GROUP J =====
  { id: 'arg', name: 'Argentina', nameCN: '阿根廷', fifaCode: 'ARG', group: 'J', fifaRanking: 1, eloRating: 2120, confederation: 'CONMEBOL', flag: '🇦🇷', keyPlayers: ['Lionel Messi', 'Lautaro Martínez'], stats: { attack: 94, defense: 82, midfield: 90, experience: 95, form: 92 } },
  { id: 'alg', name: 'Algeria', nameCN: '阿尔及利亚', fifaCode: 'ALG', group: 'J', fifaRanking: 37, eloRating: 1700, confederation: 'CAF', flag: '🇩🇿', keyPlayers: ['Riyad Mahrez', 'Amine Gouiri'], stats: { attack: 72, defense: 62, midfield: 68, experience: 70, form: 72 } },
  { id: 'aut', name: 'Austria', nameCN: '奥地利', fifaCode: 'AUT', group: 'J', fifaRanking: 25, eloRating: 1800, confederation: 'UEFA', flag: '🇦🇹', keyPlayers: ['David Alaba', 'Konrad Laimer'], stats: { attack: 74, defense: 74, midfield: 78, experience: 68, form: 76 } },
  { id: 'jor', name: 'Jordan', nameCN: '约旦', fifaCode: 'JOR', group: 'J', fifaRanking: 71, eloRating: 1460, confederation: 'AFC', flag: '🇯🇴', keyPlayers: ['Musa Al-Taamari', 'Yazan Al-Naimat'], stats: { attack: 52, defense: 48, midfield: 50, experience: 45, form: 55 } },

  // ===== GROUP K =====
  { id: 'col', name: 'Colombia', nameCN: '哥伦比亚', fifaCode: 'COL', group: 'K', fifaRanking: 9, eloRating: 1900, confederation: 'CONMEBOL', flag: '🇨🇴', keyPlayers: ['Luis Díaz', 'James Rodríguez'], stats: { attack: 84, defense: 74, midfield: 78, experience: 80, form: 86 } },
  { id: 'por', name: 'Portugal', nameCN: '葡萄牙', fifaCode: 'POR', group: 'K', fifaRanking: 6, eloRating: 2000, confederation: 'UEFA', flag: '🇵🇹', keyPlayers: ['Cristiano Ronaldo', 'Bruno Fernandes'], stats: { attack: 88, defense: 82, midfield: 86, experience: 92, form: 84 } },
  { id: 'cod', name: 'DR Congo', nameCN: '刚果(金)', fifaCode: 'COD', group: 'K', fifaRanking: 60, eloRating: 1560, confederation: 'CAF', flag: '🇨🇩', keyPlayers: ['Yannick Bolasie', 'Chancel Mbemba'], stats: { attack: 60, defense: 58, midfield: 56, experience: 58, form: 62 } },
  { id: 'uzb', name: 'Uzbekistan', nameCN: '乌兹别克斯坦', fifaCode: 'UZB', group: 'K', fifaRanking: 61, eloRating: 1540, confederation: 'AFC', flag: '🇺🇿', keyPlayers: ['Eldor Shomurodov'], stats: { attack: 55, defense: 50, midfield: 50, experience: 40, form: 58 } },

  // ===== GROUP L =====
  { id: 'eng', name: 'England', nameCN: '英格兰', fifaCode: 'ENG', group: 'L', fifaRanking: 4, eloRating: 2060, confederation: 'UEFA', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', keyPlayers: ['Jude Bellingham', 'Harry Kane'], stats: { attack: 92, defense: 82, midfield: 90, experience: 85, form: 88 } },
  { id: 'cro', name: 'Croatia', nameCN: '克罗地亚', fifaCode: 'CRO', group: 'L', fifaRanking: 11, eloRating: 1900, confederation: 'UEFA', flag: '🇭🇷', keyPlayers: ['Luka Modrić', 'Joško Gvardiol'], stats: { attack: 78, defense: 82, midfield: 88, experience: 90, form: 76 } },
  { id: 'gha', name: 'Ghana', nameCN: '加纳', fifaCode: 'GHA', group: 'L', fifaRanking: 62, eloRating: 1600, confederation: 'CAF', flag: '🇬🇭', keyPlayers: ['Mohammed Kudus', 'Thomas Partey'], stats: { attack: 68, defense: 58, midfield: 66, experience: 62, form: 66 } },
  { id: 'pan', name: 'Panama', nameCN: '巴拿马', fifaCode: 'PAN', group: 'L', fifaRanking: 54, eloRating: 1540, confederation: 'CONCACAF', flag: '🇵🇦', keyPlayers: ['Ismael Díaz', 'Aníbal Godoy'], stats: { attack: 52, defense: 50, midfield: 52, experience: 48, form: 58 } },
];

export const getTeam = (id: string): Team | undefined => TEAMS.find(t => t.id === id);
export const getTeamsByGroup = (group: string): Team[] => TEAMS.filter(t => t.group === group);
export const GROUPS = ['A','B','C','D','E','F','G','H','I','J','K','L'];
export const TOP_TEAMS = TEAMS.filter(t => t.eloRating >= 1900).sort((a, b) => b.eloRating - a.eloRating);
