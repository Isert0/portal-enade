// src/components/Modal.js
import { createElement } from '../utils/helpers.js';

export class Modal {
  static show({ title, content, onClose }) {
    const container = document.getElementById('modal-container');
    const overlay = createElement('div', ['modal-overlay']);
    const modal = createElement('div', ['modal']);
    modal.innerHTML = `
      <div class="modal-header">
        <h2 class="modal-title">${title}</h2>
        <button class="modal-close">&times;</button>
      </div>
      <div class="modal-body">${content}</div>
    `;
    overlay.appendChild(modal);
    container.appendChild(overlay);

    const close = () => {
      overlay.remove();
      if (onClose) onClose();
    };
    modal.querySelector('.modal-close').addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
  }
}