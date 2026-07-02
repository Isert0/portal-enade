// src/components/RankingCard.js
import { createElement, formatXP } from '../utils/helpers.js';

export class RankingCard {
  static render(entry, position, isCurrentUser = false) {
    const card = createElement('div', ['ranking-card', isCurrentUser ? 'current-user' : '']);
    const medalEmoji = position === 1 ? '🥇' : position === 2 ? '🥈' : position === 3 ? '🥉' : '';
    card.innerHTML = `
      <div class="ranking-position">${medalEmoji || `#${position}`}</div>
      <img src="${entry.photo || 'https://via.placeholder.com/40'}" alt="${entry.name}" class="ranking-avatar">
      <div class="ranking-info">
        <span class="ranking-name">${entry.name} ${isCurrentUser ? '(Você)' : ''}</span>
        <span class="ranking-course">${entry.course || ''}</span>
      </div>
      <div class="ranking-xp">⚡ ${formatXP(entry.xp)}</div>
      <div class="ranking-league" style="color:${entry.leagueColor || '#8B8B8B'}">${entry.league || ''}</div>
    `;
    return card;
  }
}