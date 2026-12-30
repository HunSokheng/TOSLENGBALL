import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'tlb-root',
  standalone: true,
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  readonly registrationState = signal<'idle' | 'success'>('idle');

  submitRegistration(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;
    // Frontend-only confirmation: no registration data is transmitted or stored.
    this.registrationState.set('success');
    form.reset();
  }
}
