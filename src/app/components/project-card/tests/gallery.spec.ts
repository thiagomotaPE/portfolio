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
      visible: () => gallery.querySelectorAll('[aria-hidden="false"] article').length,
      next: () => {
        gallery.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowRight', bubbles: true}));
        fixture.detectChanges();
      },
    };
  }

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
