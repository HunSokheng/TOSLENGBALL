import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, ViewChild, signal } from '@angular/core';

interface ClubTestimonial {
  id: string;
  quote: string;
  name: string;
  relationship: string;
  squad?: string;
  initials: string;
  imageUrl?: string;
  imageAlt?: string;
}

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

  // Populate only with testimonials supplied and approved by the club.
  readonly testimonials: ClubTestimonial[] = [];
  readonly activeTestimonialIndex = signal(0);

  @ViewChild('testimonialTrack') private testimonialTrack?: ElementRef<HTMLElement>;

  moveTestimonial(direction: -1 | 1): void {
    const total = this.testimonials.length;
    if (total < 2) return;
    const next = (this.activeTestimonialIndex() + direction + total) % total;
    this.showTestimonial(next);
  }

  showTestimonial(index: number): void {
    const track = this.testimonialTrack?.nativeElement;
    const slides = track?.querySelectorAll<HTMLElement>('.testimonial-card');
    if (!track || !slides?.length) return;
    const safeIndex = Math.max(0, Math.min(index, slides.length - 1));
    const slide = slides[safeIndex];
    if (!slide) return;
    this.activeTestimonialIndex.set(safeIndex);
    slide.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'start'
    });
  }

  onTestimonialScroll(): void {
    const track = this.testimonialTrack?.nativeElement;
    if (!track) return;
    const slides = Array.from(track.querySelectorAll<HTMLElement>('.testimonial-card'));
    if (!slides.length) return;
    const trackStart = track.getBoundingClientRect().left;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    slides.forEach((slide, index) => {
      const current = Math.abs(slide.getBoundingClientRect().left - trackStart);
      if (current < distance) { distance = current; closest = index; }
    });
    this.activeTestimonialIndex.set(closest);
  }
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
    // No backend is connected yet; retain the user's entries and show the preview-only notice.
  }
}
