import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-chip')
export class DsChip extends LitElement {
  @property() variant: 'default' | 'primary' | 'success' | 'warning' | 'danger' = 'default';
  @property({ type: Boolean }) removable = false;

  static styles = css`
    :host {
      display: inline-block;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2, 8px);
      padding: var(--space-1, 4px) var(--space-3, 12px);
      border-radius: var(--radius-full, 9999px);
      font-size: var(--text-sm, 14px);
      font-weight: 500;
      background: var(--color-surface-2, #232734);
      color: var(--color-text, #e6e9ef);
      border: 1px solid var(--color-border, #2e3340);
    }
    .chip.primary { background: color-mix(in srgb, var(--color-primary) 20%, transparent); color: var(--color-primary-hover); border-color: var(--color-primary); }
    .chip.success { background: color-mix(in srgb, var(--color-success) 20%, transparent); color: var(--color-success); border-color: var(--color-success); }
    .chip.warning { background: color-mix(in srgb, var(--color-warning) 20%, transparent); color: var(--color-warning); border-color: var(--color-warning); }
    .chip.danger  { background: color-mix(in srgb, var(--color-danger) 20%, transparent); color: var(--color-danger); border-color: var(--color-danger); }
    .remove {
      cursor: pointer;
      opacity: 0.6;
      font-weight: 700;
    }
    .remove:hover { opacity: 1; }
  `;

  render() {
    return html`
      <span class="chip ${this.variant}">
        <slot></slot>
        ${this.removable ? html`<span class="remove" @click=${() => this.remove()}>×</span>` : ''}
      </span>
    `;
  }

  private remove() {
    this.dispatchEvent(new CustomEvent('remove', { bubbles: true, composed: true }));
  }
}
