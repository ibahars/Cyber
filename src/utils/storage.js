const STORAGE_KEY = "cybet_players";

export function getPlayer(studentNumber) {
  const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  return all[studentNumber] || {
    points: 0,
    badges: [],
    completedLevels: [],
    unlockedLevels: [1],
  };
}

export function savePlayer(studentNumber, data) {
  const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  all[studentNumber] = data;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function addResult(studentNumber, levelId, score, badge) {
  const player = getPlayer(studentNumber);
  player.points = (player.points || 0) + score;
  if (badge && !player.badges.includes(badge)) {
    player.badges.push(badge);
  }
  if (!player.completedLevels.includes(levelId)) {
    player.completedLevels.push(levelId);
  }
  savePlayer(studentNumber, player);
  return player;
}

export function unlockLevel(studentNumber, levelId) {
  const player = getPlayer(studentNumber);
  if (!player.unlockedLevels) player.unlockedLevels = [1];
  if (!player.unlockedLevels.includes(levelId)) {
    player.unlockedLevels.push(levelId);
  }
  savePlayer(studentNumber, player);
}