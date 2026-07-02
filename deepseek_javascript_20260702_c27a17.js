// src/pages/HomePage.js
import { Router } from '../utils/Router.js';
import { Button } from '../components/Button.js';

export class HomePage {
  static render() {
    const main = document.getElementById('main-content');
    main.innerHTML = `
      <div class="page home-page">
        <div class="home-hero">
          <div class="home-hero-content">
            <h1 class="home-title">Prepare-se para o <span class="text-green">ENADE</span></h1>
            <p class="home-subtitle">De forma divertida e gamificada. Resolva questões, ganhe XP e suba no ranking!</p>
            <div class="home-cta">
              <button class="btn btn-primary btn-large" data-route="dashboard">
                🚀 Começar Agora
              </button>
              <button class="btn btn-secondary btn-large" data-route="question">
                📝 Resolver Questões
              </button>
            </div>
          </div>
          <div class="home-hero-image">
            <div class="home-mascot">🦉</div>
          </div>
        </div>
        <div class="home-features">
          <div class="feature-card">
            <span class="feature-icon">📚</span>
            <h3>+200 Questões</h3>
            <p>Banco completo com questões do ENADE</p>
          </div>
          <div class="feature-card">
            <span class="feature-icon">⚡</span>
            <h3>Ganhe XP</h3>
            <p>Sistema de gamificação com níveis e ligas</p>
          </div>
          <div class="feature-card">
            <span class="feature-icon">🏆</span>
            <h3>Ranking</h3>
            <p>Compare seu desempenho com outros estudantes</p>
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