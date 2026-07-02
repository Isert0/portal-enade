// src/components/QuestionCard.js
import { createElement } from '../utils/helpers.js';
import { Button } from './Button.js';

export class QuestionCard {
  constructor(question, onAnswer) {
    this.question = question;
    this.onAnswer = onAnswer;
    this.answered = false;
    this.selectedAlternative = null;
  }

  render() {
    const card = createElement('div', ['question-card']);
    const q = this.question;

    card.innerHTML = `
      <div class="question-header">
        <span class="question-number">Questão ${q.number}</span>
        <span class="question-year">ENADE ${q.year}</span>
        <span class="question-section">${q.section}</span>
      </div>
      <div class="question-statement">${q.statement}</div>
      ${q.image ? `<div class="question-image"><img src="${q.image}" alt="Imagem da questão"></div>` : ''}
      <div class="question-alternatives">
        ${q.alternatives.map((alt, i) => `
          <button class="alternative-btn" data-index="${i}">
            <span class="alternative-letter">${String.fromCharCode(65 + i)}</span>
            <span class="alternative-text">${alt}</span>
          </button>
        `).join('')}
      </div>
      <div class="question-actions">
        <button class="btn btn-primary btn-submit" disabled>Responder</button>
      </div>
      <div class="question-feedback" style="display:none;"></div>
    `;

    // Event listeners
    const altButtons = card.querySelectorAll('.alternative-btn');
    const submitBtn = card.querySelector('.btn-submit');

    altButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.answered) return;
        altButtons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.selectedAlternative = parseInt(btn.dataset.index);
        submitBtn.disabled = false;
      });
    });

    submitBtn.addEventListener('click', () => {
      if (this.answered || this.selectedAlternative === null) return;
      this.answered = true;
      const isCorrect = this.question.checkAnswer(this.selectedAlternative);
      const feedback = card.querySelector('.question-feedback');

      // Destaca resposta correta e incorreta
      altButtons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === this.question.correctAnswer) btn.classList.add('correct');
        if (i === this.selectedAlternative && !isCorrect) btn.classList.add('incorrect');
      });

      feedback.style.display = 'block';
      feedback.innerHTML = `
        <div class="feedback-result ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}">
          ${isCorrect ? '✅ Correto!' : '❌ Incorreto'}
        </div>
        <div class="feedback-explanation">
          <strong>Explicação:</strong> ${this.question.explanation}
        </div>
        ${isCorrect ? `<div class="feedback-xp">⚡ +${this.calculateXP()} XP</div>` : ''}
        <button class="btn btn-secondary btn-next">Próxima Questão</button>
      `;

      card.querySelector('.btn-next')?.addEventListener('click', () => {
        if (this.onAnswer) this.onAnswer(isCorrect);
      });

      submitBtn.style.display = 'none';
    });

    return card;
  }

  calculateXP() {
    const baseXP = { easy: 10, medium: 20, hard: 30 };
    return baseXP[this.question.difficulty] || 15;
  }
}