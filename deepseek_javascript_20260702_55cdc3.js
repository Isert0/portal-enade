// src/components/ProgressBar.js
import { createElement } from '../utils/helpers.js';

export class ProgressBar {
  static render(value, max = 100, options = {}) {
    const {
      height = '12px',
      color = '#58CC02',
      backgroundColor = '#E5E5E5',
      showLabel = false,
      label = '',
      animated = false,
    } = options;
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));
    const container = createElement('div', ['progress-bar-container']);
    container.style.height = height;
    container.style.backgroundColor = backgroundColor;
    const bar = createElement('div', ['progress-bar', animated ? 'progress-bar-animated' : '']);
    bar.style.width = `${percentage}%`;
    bar.style.backgroundColor = color;
    bar.style.height = '100%';
    bar.style.borderRadius = 'inherit';
    container.appendChild(bar);
    if (showLabel) {
      const labelEl = createElement('span', ['progress-bar-label']);
      labelEl.textContent = label || `${Math.round(percentage)}%`;
      container.appendChild(labelEl);
    }
    return container;
  }
}