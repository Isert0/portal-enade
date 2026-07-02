// src/pages/QuestionPage.js
import { Router } from '../utils/Router.js';
import { QuestionCard } from '../components/QuestionCard.js';
import { Question } from '../models/Question.js';
import { shuffleArray } from '../utils/helpers.js';

export class QuestionPage {
  static currentIndex = 0;
  static questions = [];

  static render(params, dataService) {
    const main = document.getElementById('main-content');
    const category = params.category || 'all';
    const allQuestions = dataService.getQuestionsByCategory(category);
    this.questions = shuffleArray(allQuestions);
    this.currentIndex = 0;

    main.innerHTML = `
      <div class="page question-page">
        <div class="question-container">
          <div class="question-top-bar">
            <div class="question-progress-info">
              <span id="question-counter">Questão 1 de ${this.questions.length}</span>
              <div class="question-progress-bar" id="question-progress-bar"></div>
            </div>
            <button class="btn btn-secondary" data-route="dashboard">✕ Sair</button>
          </div>
          <div id="question-card-container"></div>
        </div>
      </div>
    `;

    this.renderQuestion();

    // Event listeners
    main.querySelectorAll('[data-route]').forEach(btn => {
      btn.addEventListener('click', () => Router.navigate(btn.dataset.route));
    });
  }

  static renderQuestion() {
    const container = document.getElementById('question-card-container');
    if (!container || this.currentIndex >= this.questions.length) {
      this.showCompletion();
      return;
    }

    const questionData = this.questions[this.currentIndex];
    const question = new Question(questionData);
    const card = new QuestionCard(question, (isCorrect) => {
      // Avança para próxima questão após feedback
      setTimeout(() => {
        this.currentIndex++;
        this.updateProgress();
        this.renderQuestion();
      }, 500);
    });

    container.innerHTML = '';
    container.appendChild(card.render());
    this.updateProgress();
  }

  static updateProgress() {
    const counter = document.getElementById('question-counter');
    const progressBar = document.getElementById('question-progress-bar');
    if (counter) {
      counter.textContent = `Questão ${this.currentIndex + 1} de ${this.questions.length}`;
    }
    if (progressBar) {
      const pct = ((this.currentIndex) / this.questions.length) * 100;
      progressBar.innerHTML = `<div class="progress-bar" style="width:${pct}%;background:#58CC02;height:100%;border-radius:inherit;transition:width 0.3s;"></div>`;
    }
  }

  static showCompletion() {
    const container = document.getElementById('question-card-container');
    if (container) {
      container.innerHTML = `
        <div class="completion-card">
          <div class="completion-icon">🎉</div>
          <h2>Parabéns!</h2>
          <p>Você completou todas as questões disponíveis.</p>
          <button class="btn btn-primary" data-route="dashboard">Voltar ao Dashboard</button>
        </div>
      `;
      container.querySelector('[data-route]')?.addEventListener('click', () => Router.navigate('dashboard'));
    }
  }
}