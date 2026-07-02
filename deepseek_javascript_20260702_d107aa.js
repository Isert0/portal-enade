// src/services/GamificationService.js
import { calculateLevel, xpForNextLevel } from '../utils/helpers.js';

export class GamificationService {
  static getLevelInfo(xp) {
    const level = calculateLevel(xp);
    const currentLevelXP = Math.pow(level - 1, 2) * 100;
    const nextLevelXP = Math.pow(level, 2) * 100;
    const progress = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
    return {
      level,
      currentXP: xp,
      nextLevelXP,
      currentLevelXP,
      progress: Math.min(100, Math.max(0, progress)),
    };
  }

  static getLeague(xp) {
    if (xp >= 10000) return { name: 'Diamante', color: '#1CB0F6', icon: '💎' };
    if (xp >= 5000) return { name: 'Platina', color: '#58CC02', icon: '🛡️' };
    if (xp >= 2500) return { name: 'Ouro', color: '#FFD700', icon: '🥇' };
    if (xp >= 1000) return { name: 'Prata', color: '#C0C0C0', icon: '🥈' };
    if (xp >= 500) return { name: 'Bronze', color: '#CD7F32', icon: '🥉' };
    return { name: 'Ferro', color: '#8B8B8B', icon: '⚙️' };
  }

  static calculateQuestionXP(difficulty, isCorrect) {
    if (!isCorrect) return 0;
    const baseXP = { easy: 10, medium: 20, hard: 30 };
    return baseXP[difficulty] || 15;
  }
}