import { TestBed } from '@angular/core/testing';
import { HomeComponent } from '../../../pages/home/home.component';
import { DataService } from '../../../services/data/data.service';

describe('Project pages', () => {

  function render(count: number) {
    const data = TestBed.inject(DataService);
    data.projectDetails = data.projectDetails.slice(0, count);
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    fixture.detectChanges();
    const gallery: HTMLElement = fixture.nativeElement.querySelector('#projects');
    return {
      gallery,
      detect: () => fixture.detectChanges(),
      visible: () => gallery.querySelectorAll('[aria-hidden="false"] article').length,
      next: () => {
        gallery.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowRight', bubbles: true}));
        fixture.detectChanges();
      },
    };
  }

  it('shows project links and allows navigation after reconnecting the carousel', () => {
    const { gallery, next } = render(6);
    const slider = gallery.querySelector('swiper-container')!;
    slider.remove();
    gallery.insertBefore(slider, gallery.querySelector('.controls'));
    const first = gallery.querySelector('[aria-hidden="false"] a')!;
    expect(first.getBoundingClientRect().height).toBeGreaterThan(0);
    next();
    expect(gallery.querySelector('[aria-hidden="false"] a')).not.toBe(first);
  });

  it('keeps the focused project across breakpoints and remembers its pair after blur', () => {
    const viewport = matchMedia('not all');
    let mobile = false;
    Object.defineProperty(viewport, 'matches', { get: () => mobile });
    const match = window.matchMedia.bind(window);
    spyOn(window, 'matchMedia').and.callFake(query => query.includes('680px') ? viewport : match(query));
    const { gallery, detect } = render(6);
    const resize = (small: boolean) => {
      mobile = small;
      viewport.dispatchEvent(new Event('change'));
      detect();
    };
    const fourth = gallery.querySelectorAll('a')[3];
    const url = fourth.href;
    fourth.focus();
    resize(true);
    const focused = gallery.querySelectorAll('[aria-hidden="false"] a')[1];
    expect(document.activeElement).toBe(focused);
    expect(focused.getAttribute('href')).toBe(url);
    (focused as HTMLElement).blur();
    resize(false);
    resize(true);
    expect(gallery.querySelectorAll<HTMLAnchorElement>('[aria-hidden="false"] a')[1].href).toBe(url);
  });

  it('moves focus to a visible project when navigating from a project link', () => {
    const { gallery, detect } = render(6);
    const link = gallery.querySelector('a')!;
    link.focus();
    link.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    detect();
    expect(document.activeElement).toBe(gallery.querySelector('[aria-hidden="false"] a'));
  });

  it('keeps a full single page static', () => {
    const { gallery, visible } = render(4);
    expect(visible()).toBe(4);
    expect(gallery.querySelector('button')).toBeNull();
  });

  it('offers direct selection and pause on multiple pages', () => {
    const { gallery } = render(6);
    expect(gallery.querySelectorAll('button').length).toBe(5);
    expect(gallery.querySelector('[aria-current="page"]')).toBeTruthy();
  });

  it('shows three mobile pairs and suppresses autoplay with reduced motion', () => {
    const match = window.matchMedia.bind(window);
    spyOn(window, 'matchMedia').and.callFake(query =>
      match(query.includes('680px') || query.includes('reduced-motion') ? 'all' : query));
    const {gallery, visible, next} = render(6);
    expect(visible()).toBe(2);
    expect(gallery.querySelectorAll('button').length).toBe(5);
    next();
    next();
    expect(gallery.querySelector('[aria-hidden="false"] a')?.textContent).toContain('Pong');
  });

  it('wraps after a single remaining project without duplicating it', () => {
    const {gallery, visible, next} = render(5);
    expect(visible()).toBe(4);
    next();
    expect(visible()).toBe(1);
    expect(gallery.querySelectorAll('article').length).toBe(5);
    next();
    expect(visible()).toBe(4);
  });
});
