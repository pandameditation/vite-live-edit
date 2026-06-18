import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('ds-dropdown')
export class DsDropdown extends LitElement {
  @property() label = 'Select';
  @property({ type: Array }) options: string[] = [];
  @state() private open = false;
  @state() private selected = '';

  static styles = css`
    :host { display: inline-block; position: relative; }
    .trigger {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2, 8px);
      padding: var(--space-2, 8px) var(--space-4, 16px);
      background: var(--color-surface-2, #232734);
      color: var(--color-text, #e6e9ef);
      border: 1px solid var(--color-border, #2e3340);
      border-radius: var(--radius-md, 10px);
      font-size: var(--text-sm, 14px);
      cursor: pointer;
      min-width: 160px;
      justify-content: space-between;
    }
    .trigger:hover { border-color: var(--color-primary, #6366f1); }
    .caret { transition: transform 0.15s ease; }
    .caret.open { transform: rotate(180deg); }
    .menu {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      background: var(--color-surface, #1a1d27);
      border: 1px solid var(--color-border, #2e3340);
      border-radius: var(--radius-md, 10px);
      box-shadow: var(--shadow-md, 0 4px 16px rgba(0, 0, 0, 0.3));
      padding: var(--space-1, 4px);
      z-index: 10;
    }
    .item {
      padding: var(--space-2, 8px) var(--space-3, 12px);
      border-radius: var(--radius-sm, 6px);
      font-size: var(--text-sm, 14px);
      cursor: pointer;
    }
    .item:hover { background: var(--color-surface-2, #232734); }
    .item.active { color: var(--color-primary-hover, #7c7ef5); }
  `;

  render() {
    return html`
      <div class="trigger" @click=${() => (this.open = !this.open)}>
        <span>${this.selected || this.label}</span>
        <span class="caret ${this.open ? 'open' : ''}">▾</span>
      </div>
      ${this.open
        ? html`
            <div class="menu">
              ${this.options.map(
                (opt) => html`
                  <div
                    class="item ${opt === this.selected ? 'active' : ''}"
                    @click=${() => this.select(opt)}
                  >
                    ${opt}
                  </div>
                `
              )}
            </div>
          `
        : ''}
    `;
  }

  private select(opt: string) {
    this.selected = opt;
    this.open = false;
    this.dispatchEvent(new CustomEvent('change', { detail: opt, bubbles: true, composed: true }));
  }
}
