import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-avatar')
export class DsAvatar extends LitElement {
  @property() src = '';
  @property() initials = '';
  @property() size: 'sm' | 'md' | 'lg' = 'md';
  @property({ type: Boolean }) status = false;

  static styles = css`
    :host {
      display: inline-block;
    }
    .avatar {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--radius-full, 9999px);
      background: var(--color-primary, #6366f1);
      color: #fff;
      font-weight: 600;
      overflow: visible;
      user-select: none;
    }
    .avatar img {
      width: 100%;
      height: 100%;
      border-radius: var(--radius-full, 9999px);
      object-fit: cover;
    }
    .sm { width: 32px; height: 32px; font-size: 12px; }
    .md { width: 44px; height: 44px; font-size: 16px; }
    .lg { width: 64px; height: 64px; font-size: 22px; }
    .dot {
      position: absolute;
      bottom: 2px;
      right: 2px;
      width: 25%;
      height: 25%;
      border-radius: var(--radius-full, 9999px);
      background: var(--color-success, #22c55e);
      border: 2px solid var(--color-bg, #0f1117);
    }
  `;

  render() {
    return html`
      <div class="avatar ${this.size}">
        ${this.src
          ? html`<img src=${this.src} alt=${this.initials} />`
          : html`<span>${this.initials}</span>`}
        ${this.status ? html`<span class="dot"></span>` : ''}
      </div>
    `;
  }
}
