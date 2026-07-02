// src/pages/RankingPage.js
import { Router } from '../utils/Router.js';
import { RankingCard } from '../components/RankingCard.js';
import { GamificationService } from '../services/GamificationService.js';

export class RankingPage {
  static render(params, dataService) {
    const main = document.getElementById('main-content');
    const filter = params.filter || 'general';
    const ranking = dataService.getRanking(filter);
    const currentUser = dataService.getCurrentUser();
    const userPosition = ranking.findIndex(r => r.id === currentUser.id) + 1;

    main.innerHTML = `
      <div class="page ranking-page">
        <div class="ranking-header">
          <h1>🏆 Ranking</h1>
          <div class="ranking-filters">
            <button class="btn ${filter === 'general' ? 'btn-primary' : 'btn-secondary'} filter-btn" data-filter="general">Geral</button>
            <button class="btn ${filter === 'course' ? 'btn-primary' : 'btn-secondary'} filter-btn" data-filter="course">Curso</button>
            <button class="btn ${filter === 'semester' ? 'btn-primary' : 'btn-secondary'} filter-btn" data-filter="semester">Semestre</button>
          </div>
          <div class="ranking-league-info">
            <span>Sua Liga: ${GamificationService.getLeague(currentUser.xp).icon} ${GamificationService.getLeague(currentUser.xp).name}</span>
          </div>
        </div>

        <!-- Posição do usuário -->
        <div class="ranking-user-position">
          <h3>Sua Posição</h3>
          ${RankingCard.render({ ...currentUser, league: GamificationService.getLeague(currentUser.xp).name, leagueColor: GamificationService.getLeague(currentUser.xp).color }, userPosition || ranking.length, true).outerHTML}
        </div>

        <!-- Top 20 -->
        <div class="ranking-list">
          <h3>Top 20</h3>
          ${ranking.slice(0, 20).map((r, i) => RankingCard.render(r, i + 1, r.id === currentUser.id).outerHTML).join('')}
        </div>
      </div>
    `;

    // Event listeners para filtros
    main.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Router.navigate(`ranking?filter=${btn.dataset.filter}`);
      });
    });
  }
}