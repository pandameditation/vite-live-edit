import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-card')
export class DsCard extends LitElement {
  @property() heading = '';
  @property({ type: Boolean }) elevated = false;

  static styles = css`
    :host {
      display: block;
    }
    .card {
      background: var(--color-surface, #1a1d27);
      border: 1px solid var(--color-border, #2e3340);
      border-radius: var(--radius-lg, 16px);
      padding: var(--space-5, 24px);
      transition: transform 0.15s ease, box-shadow 0.15s ease;
    }
    .card.elevated {
      box-shadow: var(--shadow-md, 0 4px 16px rgba(0, 0, 0, 0.3));
    }
    .card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-lg, 0 8px 32px rgba(0, 0, 0, 0.45));
    }
    .heading {
      margin: 0 0 var(--space-3, 12px);
      font-size: var(--text-lg, 20px);
      font-weight: 600;
    }
    .body {
      color: var(--color-text-muted, #9aa3b2);
      font-size: var(--text-sm, 14px);
    }
    ::slotted([slot='footer']) {
      margin-top: var(--space-4, 16px);
      display: flex;
      gap: var(--space-2, 8px);
    }
  `;

  render() {
    return html`
      <div class="card ${this.elevated ? 'elevated' : ''}">
        ${this.heading ? html`<h3 class="heading">${this.heading}</h3>` : ''}
        <div class="body"><slot></slot></div>
        <slot name="footer"></slot>
      </div>
    `;
  }
}
