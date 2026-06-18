import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('ds-showcase')
export class DsShowcase extends LitElement {
  static styles = css`
    :host {
      display: block;
      max-width: 1080px;
      margin: 0 auto;
      padding: var(--space-8, 48px) var(--space-5, 24px);
    }
    header {
      margin-bottom: var(--space-8, 48px);
    }
    h1 {
      font-size: var(--text-2xl, 40px);
      margin: 0 0 var(--space-2, 8px);
      background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .subtitle {
      color: var(--color-text-muted, #9aa3b2);
      font-size: var(--text-lg, 20px);
      margin: 0;
    }
    section {
      margin-bottom: var(--space-8, 48px);
    }
    .section-title {
      font-size: var(--text-sm, 14px);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--color-text-muted, #9aa3b2);
      margin: 0 0 var(--space-4, 16px);
      padding-bottom: var(--space-2, 8px);
      border-bottom: 1px solid var(--color-border, #2e3340);
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-3, 12px);
      align-items: center;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: var(--space-4, 16px);
    }
    p.lead {
      font-size: var(--text-base, 16px);
      color: var(--color-text, #e6e9ef);
      max-width: 60ch;
    }
  `;

  render() {
    return html`
      <header>
        <h1>Aurora Design System</h1>
        <p class="subtitle">A live-editable component gallery built with Lit</p>
      </header>

      <section>
        <h2 class="section-title">Typography</h2>
        <p class="lead">
          The quick brown fox jumps over the lazy dog. This paragraph demonstrates
          the base body text used throughout the system. Edit me live with the overlay.
        </p>
      </section>

      <section>
        <h2 class="section-title">Buttons</h2>
        <div class="row">
          <ds-button variant="primary">Primary Action</ds-button>
          <ds-button variant="secondary">Secondary</ds-button>
          <ds-button variant="ghost">Ghost</ds-button>
          <ds-button variant="primary" disabled>Disabled</ds-button>
        </div>
      </section>

      <section>
        <h2 class="section-title">Chips</h2>
        <div class="row">
          <ds-chip variant="default">Default</ds-chip>
          <ds-chip variant="primary">Primary</ds-chip>
          <ds-chip variant="success">Active</ds-chip>
          <ds-chip variant="warning">Pending</ds-chip>
          <ds-chip variant="danger" removable>Error</ds-chip>
        </div>
      </section>

      <section>
        <h2 class="section-title">Avatars</h2>
        <div class="row">
          <ds-avatar initials="AK" size="sm"></ds-avatar>
          <ds-avatar initials="MJ" size="md" status></ds-avatar>
          <ds-avatar initials="RS" size="lg"></ds-avatar>
          <ds-avatar
            src="https://i.pravatar.cc/128?img=12"
            size="lg"
            status
          ></ds-avatar>
        </div>
      </section>

      <section>
        <h2 class="section-title">Dropdowns</h2>
        <div class="row">
          <ds-dropdown
            label="Choose framework"
            .options=${['Lit', 'React', 'Vue', 'Svelte']}
          ></ds-dropdown>
          <ds-dropdown
            label="Pick a theme"
            .options=${['Aurora', 'Midnight', 'Sunset']}
          ></ds-dropdown>
        </div>
      </section>

      <section>
        <h2 class="section-title">Links</h2>
        <p class="lead">
          Read the <ds-link href="#docs">documentation</ds-link>, browse the
          <ds-link href="https://lit.dev" external>Lit website</ds-link>, or
          <ds-link href="#contact">get in touch</ds-link>.
        </p>
      </section>

      <section>
        <h2 class="section-title">Cards</h2>
        <div class="grid">
          <ds-card heading="Analytics" elevated>
            Track your metrics in real time with a clean, focused dashboard.
            <div slot="footer">
              <ds-chip variant="success">Live</ds-chip>
              <ds-button variant="ghost">View</ds-button>
            </div>
          </ds-card>

          <ds-card heading="Team" elevated>
            Collaborate with your teammates and manage roles in one place.
            <div slot="footer">
              <ds-avatar initials="AK" size="sm"></ds-avatar>
              <ds-avatar initials="MJ" size="sm"></ds-avatar>
              <ds-avatar initials="RS" size="sm"></ds-avatar>
            </div>
          </ds-card>

          <ds-card heading="Billing" elevated>
            Manage subscriptions, invoices, and payment methods securely.
            <div slot="footer">
              <ds-chip variant="warning">Trial</ds-chip>
              <ds-button variant="primary">Upgrade</ds-button>
            </div>
          </ds-card>
        </div>
      </section>
    `;
  }
}
