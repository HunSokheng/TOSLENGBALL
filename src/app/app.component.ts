import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, ViewChild, signal } from '@angular/core';

interface NewsArticle {
  category: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  displayDate: string;
  href: string;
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

  // Keep the newsroom data-driven. It intentionally starts empty until the
  // club provides approved stories, publication dates and image rights.
  readonly newsArticles: NewsArticle[] = [];

  @ViewChild('newsTrack') private newsTrack?: ElementRef<HTMLElement>;

  scrollNews(direction: -1 | 1): void {
    const track = this.newsTrack?.nativeElement;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>('.news-card');
    const distance = firstCard
      ? firstCard.getBoundingClientRect().width + 24
      : track.clientWidth * 0.85;

    track.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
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
    form.reset();
  }
}
