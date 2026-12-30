import { AfterViewInit, ChangeDetectionStrategy, Component, signal } from '@angular/core';

declare global {
  interface Window {
    init8bTemplateMotion?: () => void;
  }
}

@Component({
  selector: 'tlb-root',
  standalone: true,
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements AfterViewInit {
  readonly currentYear = new Date().getFullYear();
  readonly registrationState = signal<'idle' | 'success'>('idle');

  ngAfterViewInit(): void {
    // Initialize the upstream template's isolated scroll-motion runtime only
    // after Angular has rendered the DOM it measures.
    window.init8bTemplateMotion?.();
  }

  submitRegistration(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;
    this.registrationState.set('success');
    form.reset();
  }
}
