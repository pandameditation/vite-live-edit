import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-button')
export class DsButton extends LitElement {
  @property() variant: 'primary' | 'secondary' | 'ghost' = 'primary';
  @property({ type: Boolean }) disabled = false;

  static styles = css`
    :host { display: inline-block; }
    button {
      font-family: inherit;
      font-size: var(--text-sm, 14px);
      font-weight: 600;
      padding: var(--space-2, 8px) var(--space-4, 16px);
      border-radius: var(--radius-md, 10px);
      border: 1px solid transparent;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    button:disabled { opacity: 0.5; cursor: not-allowed; }
    .primary { background: var(--color-primary, #6366f1); color: #fff; }
    .primary:hover:not(:disabled) { background: var(--color-primary-hover, #7c7ef5); }
    .secondary { background: var(--color-surface-2, #232734); color: var(--color-text, #e6e9ef); border-color: var(--color-border, #2e3340); }
    .secondary:hover:not(:disabled) { border-color: var(--color-primary, #6366f1); }
    .ghost { background: transparent; color: var(--color-text, #e6e9ef); }
    .ghost:hover:not(:disabled) { background: var(--color-surface-2, #232734); }
  `;

  render() {
    return html`
      <button class=${this.variant} ?disabled=${this.disabled}>
        <slot></slot>
      </button>
    `;
  }
}
