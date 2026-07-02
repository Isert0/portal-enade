// src/utils/helpers.js
export function createElement(tag, classes = [], attributes = {}, innerHTML = '') {
  const el = document.createElement(tag);
  if (classes.length) el.classList.add(...classes);
  Object.entries(attributes).forEach(([key, val]) => el.setAttribute(key, val));
  if (innerHTML) el.innerHTML = innerHTML;
  return el;
}

export function formatXP(xp) {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}k`;
  return xp.toString();
}

export function calculateLevel(xp) {
  // Fórmula: nível baseado em XP (exponencial)
  return Math.floor(1 + Math.sqrt(xp / 100));
}

export function xpForNextLevel(xp) {
  const currentLevel = calculateLevel(xp);
  return Math.pow(currentLevel, 2) * 100;
}

export function timeAgo(dateString) {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return 'Agora mesmo';
  if (diffHours < 24) return `${diffHours}h atrás`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d atrás`;
}

export function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}