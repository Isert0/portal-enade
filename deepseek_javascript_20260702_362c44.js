// src/app.js
import { Router } from './utils/Router.js';
import { Navbar } from './components/Navbar.js';
import { Sidebar } from './components/Sidebar.js';
import { DataService } from './services/DataService.js';
import { HomePage } from './pages/HomePage.js';
import { DashboardPage } from './pages/DashboardPage.js';
import { QuestionPage } from './pages/QuestionPage.js';
import { ProfilePage } from './pages/ProfilePage.js';
import { RankingPage } from './pages/RankingPage.js';

class App {
  constructor() {
    this.router = new Router();
    this.dataService = new DataService();
    this.currentUser = null;
  }

  async init() {
    // Carrega dados mock
    await this.dataService.loadAll();

    // Obtém usuário principal (mock)
    this.currentUser = this.dataService.getCurrentUser();

    // Renderiza componentes fixos
    Navbar.render(this.currentUser);
    Sidebar.render();

    // Configura rotas
    this.router.addRoute('home', () => HomePage.render());
    this.router.addRoute('dashboard', () => DashboardPage.render(this.currentUser, this.dataService));
    this.router.addRoute('question', (params) => QuestionPage.render(params, this.dataService));
    this.router.addRoute('profile', () => ProfilePage.render(this.currentUser, this.dataService));
    this.router.addRoute('ranking', (params) => RankingPage.render(params, this.dataService));

    // Rota padrão
    this.router.setDefaultRoute('home');
    this.router.init();
  }
}

const app = new App();
app.init();