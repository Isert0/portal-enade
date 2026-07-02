// src/components/MissionCard.js
import { createElement } from '../utils/helpers.js';
import { ProgressBar } from './ProgressBar.js';

export class MissionCard {
  static render(mission) {
    const card = createElement('div', ['mission-card']);
    const progress = mission.current / mission.target;
    card.innerHTML = `
      <div class="mission-header">
        <span class="mission-icon">${mission.icon}</span>
        <span class="mission-title">${mission.title}</span>
      </div>
      <p class="mission-description">${mission.description}</p>
      <div class="mission-progress">
        ${ProgressBar.render(mission.current, mission.target, {
          height: '10px',
          color: '#58CC02',
          showLabel: true,
          label: `${mission.current}/${mission.target}`,
        }).outerHTML}
      </div>
      <div class="mission-reward">Recompensa: +${mission.xpReward} XP</div>
    `;
    return card;
  }
}