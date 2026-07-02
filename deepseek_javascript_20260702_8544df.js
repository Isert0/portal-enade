// src/components/AchievementCard.js
import { createElement } from '../utils/helpers.js';

export class AchievementCard {
  static render(achievement, unlocked = false) {
    const card = createElement('div', ['achievement-card', unlocked ? 'unlocked' : 'locked']);
    card.innerHTML = `
      <div class="achievement-icon">${unlocked ? achievement.icon : '🔒'}</div>
      <div class="achievement-info">
        <h4 class="achievement-name">${achievement.name}</h4>
        <p class="achievement-description">${achievement.description}</p>
      </div>
      ${unlocked ? `<span class="achievement-xp">+${achievement.xpReward} XP</span>` : ''}
    `;
    return card;
  }
}