// src/components/Card.js
import { createElement } from '../utils/helpers.js';

export class Card {
  static render({ title, subtitle, content, footer, classes = [], onClick = null }) {
    const card = createElement('div', ['card', ...classes]);
    let html = '';
    if (title) html += `<div class="card-header"><h3 class="card-title">${title}</h3>`;
    if (subtitle) html += `<p class="card-subtitle">${subtitle}</p>`;
    if (title || subtitle) html += `</div>`;
    if (content) html += `<div class="card-body">${content}</div>`;
    if (footer) html += `<div class="card-footer">${footer}</div>`;
    card.innerHTML = html;
    if (onClick) card.addEventListener('click', onClick);
    return card;
  }
}