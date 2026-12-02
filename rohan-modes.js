const STORAGE_KEY = 'eternal-destiny-rohan-modes-v1';

export const ROHAN_MODES = Object.freeze([
  { id: 'story', title: 'Modo História', description: 'Campanhas das nove partes e progressão original.', status: 'Disponível' },
  { id: 'versus', title: 'Modo Versus', description: 'Confronto local com lutadores desbloqueados pelas campanhas.', status: 'Disponível' },
  { id: 'multiplayer', title: 'Modo Multiplayer', description: 'Escolha Rankeada, Versus ou Torneio e conecte-se por código e senha.', status: 'Rede local' },
  { id: 'ranked', title: 'Modo Ranqueado', description: 'Duelo online com pontuação registrada no perfil.', status: 'Rede local' },
  { id: 'tournament', title: 'Modo Torneio', description: 'Partida online de torneio em uma sala de rede.', status: 'Rede local' },
  { id: 'party', title: 'Party Game', description: 'Desafios rápidos de reação e observação.', status: 'Disponível' },
  { id: 'beat-em-up', title: "Beat 'em Up", description: 'Ondas de inimigos e chefes em arenas locais.', status: 'Local' },
  { id: 'stealth', title: 'Modo Furtividade', description: 'Objetivos secretos e áreas de detecção.', status: 'Jogável' },
  { id: 'tower-defense', title: 'Tower Defense', description: 'Defesa por ondas com habilidades dos aliados.', status: 'Jogável' },
  { id: 'race', title: 'Corridas', description: 'Percursos inspirados na Steel Ball Run.', status: 'Jogável' },
  { id: 'challenges', title: 'Desafios Multiplayer', description: 'Missões cooperativas ou competitivas.', status: 'Servidor necessário' },
  { id: 'training', title: 'Estúdio do Rohan', description: 'Escolha o inimigo e ajuste a inteligência da IA.', status: 'Disponível' },
  { id: 'chronicles', title: 'Crônicas do Rohan', description: 'Histórico local, perfil e temporadas do jogador.', status: 'Local' },
]);

const defaultProfile = () => ({
  playerName: 'Jogador Local',
  score: 1000,
  wins: 0,
  losses: 0,
  rankedScore: 1000,
  rankedMatches: 0,
  rankedWins: 0,
  rankedLosses: 0,
  defeatedRohan: false,
  rohanUnlocked: false,
  mostUsed: {},
  history: [],
  season: 'Temporada 1',
  seasonStartedAt: new Date().toISOString(),
});

export function loadRohanProfile(storage = globalThis.localStorage) {
  try {
    const raw = JSON.parse(storage?.getItem(STORAGE_KEY));
    if (!raw || typeof raw !== 'object') return defaultProfile();
    const history = Array.isArray(raw.history) ? raw.history.slice(-100) : [];
    const rankedEntries = history.filter((entry) => entry?.mode === 'ranked');
    const rankedWins = rankedEntries.filter((entry) => entry.result === 'VITÓRIA').length;
    const rankedLosses = rankedEntries.filter((entry) => entry.result === 'DERROTA').length;
    return {
      ...defaultProfile(),
      ...raw,
      rankedScore: Number.isFinite(raw.rankedScore) ? Math.max(0, raw.rankedScore) : Math.max(0, 1000 + rankedWins * 25 - rankedLosses * 15),
      rankedMatches: Number.isFinite(raw.rankedMatches) ? Math.max(0, raw.rankedMatches) : rankedEntries.length,
      rankedWins: Number.isFinite(raw.rankedWins) ? Math.max(0, raw.rankedWins) : rankedWins,
      rankedLosses: Number.isFinite(raw.rankedLosses) ? Math.max(0, raw.rankedLosses) : rankedLosses,
      mostUsed: raw.mostUsed && typeof raw.mostUsed === 'object' ? raw.mostUsed : {},
      history,
    };
  } catch {
    return defaultProfile();
  }
}

export function saveRohanProfile(profile, storage = globalThis.localStorage) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Persistent data is optional; gameplay remains available.
  }
}

export function recordRohanMatch(profile, result, mode = 'versus', opponent = 'ROHAN') {
  const won = result === 'win';
  profile.wins += won ? 1 : 0;
  profile.losses += won ? 0 : 1;
  profile.score = Math.max(0, profile.score + (won ? 25 : -15));
  if (mode === 'ranked') {
    profile.rankedMatches = (profile.rankedMatches || 0) + 1;
    profile.rankedWins = (profile.rankedWins || 0) + (won ? 1 : 0);
    profile.rankedLosses = (profile.rankedLosses || 0) + (won ? 0 : 1);
    profile.rankedScore = Math.max(0, (profile.rankedScore ?? profile.score) + (won ? 25 : -15));
  }
  if (opponent === 'ROHAN' && won) {
    profile.defeatedRohan = true;
    profile.rohanUnlocked = true;
  }
  profile.history.unshift({
    at: new Date().toISOString(),
    result: won ? 'VITÓRIA' : 'DERROTA',
    mode,
    opponent,
  });
  profile.history = profile.history.slice(0, 100);
  return profile;
}

export function getRohanWinRate(profile) {
  const total = profile.wins + profile.losses;
  return total === 0 ? 0 : Math.round((profile.wins / total) * 100);
}
