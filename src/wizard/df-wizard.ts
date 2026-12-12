class DfWizard extends HTMLElement {
  connectedCallback(): void {
    const root = this.shadowRoot;
    if (root === null || this.getAttribute('mode') !== 'interactive') return;
    root.addEventListener('click', (event) => this.onClick(event));
    root.addEventListener('submit', (event) => event.preventDefault());
  }

  private templates(): HTMLTemplateElement[] {
    return [...this.querySelectorAll<HTMLTemplateElement>(':scope > template[data-step]')];
  }

  private onClick(event: Event): void {
    const target = event.target instanceof Element ? event.target : null;
    if (target === null) return;
    const link = target.closest('a');
    if (link !== null) {
      event.preventDefault();
      const route = link.getAttribute('href');
      const match = this.templates().find((template) => template.dataset.route === route);
      if (match?.dataset.step !== undefined) this.show(match.dataset.step);
      return;
    }
    const button = target.closest('button');
    if (button === null || button.closest('.step-footer') === null) return;
    const steps = this.templates().map((template) => template.dataset.step ?? '');
    const current = steps.indexOf(this.getAttribute('step') ?? '');
    const next = steps[button.classList.contains('step-next') ? current + 1 : current - 1];
    if (next !== undefined) this.show(next);
  }

  private show(step: string): void {
    const template = this.templates().find((item) => item.dataset.step === step);
    const frame = this.shadowRoot?.querySelector<HTMLElement>('.df-frame');
    if (template === undefined || frame === null || frame === undefined) return;
    frame.replaceChildren(template.content.cloneNode(true));
    frame.scrollTop = 0;
    this.setAttribute('step', step);
    frame.querySelector<HTMLElement>('.step-title')?.focus({ preventScroll: true });
  }
}

if (customElements.get('df-wizard') === undefined) customElements.define('df-wizard', DfWizard);
