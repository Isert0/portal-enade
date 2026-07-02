// src/components/Navbar.js
import { Router } from '../utils/Router.js';
import { createElement } from '../utils/helpers.js';

export class Navbar {
  static render(user) {
    const navbar = document.getElementById('navbar');
    navbar.innerHTML = `
      <div class="navbar-container">
        <div class="navbar-brand" data-route="home">
          <span class="navbar-logo">📚</span>
          <span class="navbar-title">ENADE Quest</span>
        </div>
        <div class="navbar-actions">
          <button class="btn btn-icon navbar-streak" title="Sequência de ${user?.streak || 0} dias">
            🔥 ${user?.streak || 0}
          </button>
          <button class="btn btn-icon navbar-xp" title="XP Total">
            ⚡ ${user?.xp || 0}
          </button>
          <div class="navbar-user" data-route="profile">
            <img src="${user?.photo || 'https://via.placeholder.com/36'}" alt="Avatar" class="navbar-avatar">
          </div>
        </div>
      </div>
    `;

    // Event listeners para navegação
    navbar.querySelector('.navbar-brand').addEventListener('click', () => Router.navigate('home'));
    navbar.querySelector('.navbar-user').addEventListener('click', () => Router.navigate('profile'));
  }
}