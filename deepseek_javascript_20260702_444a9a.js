// src/pages/DashboardPage.js
import { Router } from '../utils/Router.js';
import { GamificationService } from '../services/GamificationService.js';
import { ProgressBar } from '../components/ProgressBar.js';
import { MissionCard } from '../components/MissionCard.js';
import { AchievementCard } from '../components/AchievementCard.js';
import { RankingCard } from '../components/RankingCard.js';
import { Button } from '../components/Button.js';
import { createElement, timeAgo } from '../utils/helpers.js';

export class DashboardPage {
  static render(user, dataService) {
    const main = document.getElementById('main-content');
    const levelInfo = GamificationService.getLevelInfo(user.xp);
    const league = GamificationService.getLeague(user.xp);
    const missions = dataService.getDailyMissions();
    const achievements = dataService.getUserAchievements(user.id);
    const ranking = dataService.getRanking('general').slice(0, 5);
    const userRank = dataService.getRanking('general').findIndex(r => r.id === user.id) + 1;

    main.innerHTML = `
      <div class="page dashboard-page">
        <!-- Cabeçalho -->
        <div class="dashboard-header">
          <div class="dashboard-welcome">
            <h1>Olá, ${user.name}! 👋</h1>
            <p class="dashboard-date">${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          </div>
          <div class="dashboard-streak">
            <span class="streak-flame">🔥</span>
            <span class="streak-count">${user.streak}</span>
            <span class="streak-label">dias</span>
          </div>
        </div>

        <!-- Cards de status -->
        <div class="dashboard-stats">
          <div class="stat-card">
            <div class="stat-icon">⚡</div>
            <div class="stat-value">${user.xp}</div>
            <div class="stat-label">XP Total</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">⭐</div>
            <div class="stat-value">Nível ${levelInfo.level}</div>
            <div class="stat-label">${league.name}</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🎯</div>
            <div class="stat-value">${user.accuracy}%</div>
            <div class="stat-label">Precisão</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📝</div>
            <div class="stat-value">${user.questionsAnswered}</div>
            <div class="stat-label">Questões</div>
          </div>
        </div>

        <!-- Barra de progresso -->
        <div class="dashboard-level-progress">
          <div class="level-info">
            <span>Nível ${levelInfo.level}</span>
            <span>${user.xp} / ${levelInfo.nextLevelXP} XP</span>
            <span>Nível ${levelInfo.level + 1}</span>
          </div>
          ${ProgressBar.render(user.xp - levelInfo.currentLevelXP, levelInfo.nextLevelXP - levelInfo.currentLevelXP, {
            height: '16px',
            color: '#58CC02',
            showLabel: false,
            animated: true,
          }).outerHTML}
        </div>

        <!-- Botão continuar -->
        <div class="dashboard-continue">
          <button class="btn btn-primary btn-large btn-continue" data-route="question">
            🎯 Continuar Missão
          </button>
        </div>

        <!-- Grid inferior -->
        <div class="dashboard-grid">
          <!-- Missões diárias -->
          <div class="dashboard-section">
            <h2 class="section-title">📋 Missões Diárias</h2>
            <div class="missions-list">
              ${missions.map(m => MissionCard.render(m).outerHTML).join('')}
            </div>
          </div>

          <!-- Ranking resumido -->
          <div class="dashboard-section">
            <h2 class="section-title">🏆 Ranking</h2>
            <div class="ranking-mini">
              <div class="ranking-mini-user">
                ${RankingCard.render({ ...user, league: league.name, leagueColor: league.color }, userRank, true).outerHTML}
              </div>
              ${ranking.map((r, i) => RankingCard.render(r, i + 1, r.id === user.id).outerHTML).join('')}
            </div>
            <button class="btn btn-secondary btn-full" data-route="ranking">Ver Ranking Completo</button>
          </div>

          <!-- Conquistas recentes -->
          <div class="dashboard-section">
            <h2 class="section-title">🌟 Conquistas Recentes</h2>
            <div class="achievements-mini">
              ${achievements.slice(0, 3).map(a => AchievementCard.render(a, true).outerHTML).join('')}
              ${achievements.length === 0 ? '<p class="empty-state">Nenhuma conquista ainda. Continue resolvendo questões!</p>' : ''}
            </div>
          </div>
        </div>
      </div>
    `;

    // Event listeners
    main.querySelectorAll('[data-route]').forEach(btn => {
      btn.addEventListener('click', () => Router.navigate(btn.dataset.route));
    });
  }
}