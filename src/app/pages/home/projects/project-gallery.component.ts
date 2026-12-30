import { afterNextRender, ChangeDetectorRef, Component, DestroyRef, CUSTOM_ELEMENTS_SCHEMA, ElementRef, inject, InjectionToken, Injector, Input, NgZone, ViewChild } from '@angular/core';
import { register } from 'swiper/element';
import type { SwiperContainer } from 'swiper/element';
import { projects } from '../portfolio-data';
import { ProjectCardComponent } from './project-card/project-card.component';

export const PROJECTS = new InjectionToken('projects', { factory: () => projects });

@Component({
    selector: 'section[projectGallery]',
    imports: [ProjectCardComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    templateUrl: './project-gallery.component.html',
    styleUrl: './project-gallery.component.scss',
    host: {
        '(mouseenter)': 'hover = true; schedule()',
        '(mouseleave)': 'hover = false; schedule()',
        '(focusin)': 'focused = true; schedule()',
        '(focusout)': 'focused = false; schedule()',
        '(keydown.arrowright)': 'go(active + 1)',
        '(keydown.arrowleft)': 'go(active - 1)',
    }
})
export class ProjectGalleryComponent {
  @Input({ required: true }) texts!: ProjectCardComponent['texts'] & Record<'previous' | 'next' | 'page' | 'pause' | 'play', string>;
  @ViewChild('slider', { static: true }) gallery!: ElementRef<SwiperContainer>;
  private readonly projects = inject(PROJECTS);
  private readonly change = inject(ChangeDetectorRef);
  private readonly zone = inject(NgZone);
  private reference = 0;
  private pageSize = 4;
  pages = this.group(this.pageSize);
  active = 0;

  paused = false;
  hover = false;
  focused = false;
  dragging = false;
  reduced = false;
  private timer?: number;
  private readonly destroy = inject(DestroyRef);

  private readonly injector = inject(Injector);

  ngAfterViewInit() {
    afterNextRender(() => this.zone.run(() => {
      register();
      const mobile = window.matchMedia('(max-width: 680px)');
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      const resize = () => {
        const element = this.gallery.nativeElement;
        const focused = this.focusedProject();
        const reference = focused >= 0 ? focused : this.reference;
        this.pageSize = mobile.matches ? 2 : 4;
        this.pages = this.group(this.pageSize);
        this.change.detectChanges();
        element.swiper.update();
        element.swiper.slideTo(Math.floor(reference / this.pageSize), 0);
        this.reference = reference;
        this.change.detectChanges();
        if (focused >= 0) this.focusProject(reference);
        this.schedule();
      };
      const preference = () => {
        this.reduced = motion.matches;
        this.gallery.nativeElement.swiper.params.speed = this.reduced ? 0 : 300;
        this.schedule();
      };
      preference();
      if (mobile.matches) resize();
      mobile.addEventListener('change', resize);
      motion.addEventListener('change', preference);
      this.destroy.onDestroy(() => {
        clearTimeout(this.timer);
        mobile.removeEventListener('change', resize);
        motion.removeEventListener('change', preference);
      });
    }), { injector: this.injector });
  }

  private focusedProject() {
    const links = this.gallery.nativeElement.querySelectorAll('article a');
    return Array.from(links).findIndex(link => link === document.activeElement);
  }

  private focusProject(index: number) {
    this.gallery.nativeElement.querySelectorAll<HTMLAnchorElement>('article a')[index]?.focus({ preventScroll: true });
  }

  onSlideChange() {
    this.active = this.gallery.nativeElement.swiper.activeIndex;
    this.reference = this.active * this.pageSize;
    if (this.focusedProject() >= 0) {
      this.change.detectChanges();
      this.focusProject(this.reference);
    }
  }

  private group(size: number) {
    return Array.from({ length: Math.ceil(this.projects.length / size) },
      (_, index) => this.projects.slice(index * size, (index + 1) * size));
  }

  schedule() {
    clearTimeout(this.timer);
    if (this.reduced || this.paused || this.focused || this.hover || this.dragging || this.pages.length < 2) return;
    this.zone.runOutsideAngular(() => {
      this.timer = window.setTimeout(() => this.zone.run(() => this.go(this.active + 1)), 6000);
    });
  }

  go(index: number) {
    if (this.pages.length > 1) {
      this.schedule();
      this.gallery.nativeElement.swiper.slideTo((index + this.pages.length) % this.pages.length);
    }
  }
}
