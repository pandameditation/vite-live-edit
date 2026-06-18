import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-link')
export class DsLink extends LitElement {
  @property() href = '#';
  @property({ type: Boolean }) external = false;

  static styles = css`
    :host { display: inline; }
    a {
      color: var(--color-accent, #06b6d4);
      text-decoration: none;
      font-weight: 500;
      border-bottom: 1px solid transparent;
      transition: border-color 0.15s ease;
    }
    a:hover { border-bottom-color: var(--color-accent, #06b6d4); }
    .ext { font-size: 0.85em; opacity: 0.7; margin-left: 2px; }
  `;

  render() {
    return html`
      <a href=${this.href} target=${this.external ? '_blank' : '_self'} rel="noopener">
        <slot></slot>${this.external ? html`<span class="ext">↗</span>` : ''}
      </a>
    `;
  }
}
