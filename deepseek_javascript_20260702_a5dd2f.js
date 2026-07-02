// src/components/Sidebar.js
import { Router } from '../utils/Router.js';
import { createElement } from '../utils/helpers.js';

export class Sidebar {
  static render() {
    const sidebar = document.getElementById('sidebar');
    sidebar.innerHTML = `
      <div class="sidebar-menu">
        <button class="sidebar-item active" data-route="dashboard">
          <span class="sidebar-icon">🏠</span>
          <span class="sidebar-label">Dashboard</span>
        </button>
        <button class="sidebar-item" data-route="question">
          <span class="sidebar-icon">📝</span>
          <span class="sidebar-label">Questões</span>
        </button>
        <button class="sidebar-item" data-route="ranking">
          <span class="sidebar-icon">🏆</span>
          <span class="sidebar-label">Ranking</span>
        </button>
        <button class="sidebar-item" data-route="profile">
          <span class="sidebar-icon">👤</span>
          <span class="sidebar-label">Perfil</span>
        </button>
      </div>
    `;

    // Event listeners
    sidebar.querySelectorAll('.sidebar-item').forEach(item => {
      item.addEventListener('click', () => {
        sidebar.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        Router.navigate(item.dataset.route);
      });
    });

    // Atualiza item ativo com base na rota atual
    window.addEventListener('hashchange', () => {
      const route = window.location.hash.slice(2).split('/')[0];
      sidebar.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.toggle('active', item.dataset.route === route);
      });
    });
  }
}