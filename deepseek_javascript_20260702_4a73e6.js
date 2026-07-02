// src/services/DataService.js
export class DataService {
  constructor() {
    this.questions = [];
    this.users = [];
    this.achievements = [];
    this.categories = [];
    this.ranking = [];
    this.missions = [];
  }

  async loadAll() {
    try {
      const base = '../src/database';
      const [questions, users, achievements, categories, ranking, missions] = await Promise.all([
        fetch(`${base}/questions.json`).then(r => r.json()),
        fetch(`${base}/users.json`).then(r => r.json()),
        fetch(`${base}/achievements.json`).then(r => r.json()),
        fetch(`${base}/categories.json`).then(r => r.json()),
        fetch(`${base}/ranking.json`).then(r => r.json()),
        fetch(`${base}/missions.json`).then(r => r.json()),
      ]);
      this.questions = questions;
      this.users = users;
      this.achievements = achievements;
      this.categories = categories;
      this.ranking = ranking;
      this.missions = missions;
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    }
  }

  getCurrentUser() {
    // No MVP, retorna o primeiro usuário como logado
    return this.users[0] || null;
  }

  getQuestionsByCategory(category) {
    if (!category || category === 'all') return this.questions;
    return this.questions.filter(q => q.category === category || q.section === category);
  }

  getQuestionById(id) {
    return this.questions.find(q => q.id === id) || null;
  }

  getUserAchievements(userId) {
    const user = this.users.find(u => u.id === userId);
    if (!user || !user.achievements) return [];
    return this.achievements.filter(a => user.achievements.includes(a.id));
  }

  getRanking(filter = 'general') {
    if (filter === 'general') return this.ranking.sort((a, b) => b.xp - a.xp);
    return this.ranking.filter(r => r.filter === filter).sort((a, b) => b.xp - a.xp);
  }

  getDailyMissions() {
    return this.missions.filter(m => m.type === 'daily');
  }
}