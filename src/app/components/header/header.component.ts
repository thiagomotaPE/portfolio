import { focusSection } from '../focus-section';
import { afterNextRender, Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { ThemeButtonComponent } from '../theme-button/theme-button.component';
import { LanguageButtonComponent } from '../language-button/language-button.component';

@Component({
    selector: 'app-header',
    imports: [ThemeButtonComponent, LanguageButtonComponent],
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() texts!: Record<string, string>;
  @ViewChild('toggle') toggle!: ElementRef<HTMLButtonElement>;
  readonly sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
  menuOpen = false;
  isScrolled = false;

  @HostListener('document:keydown.escape')
  dismiss() {
    if (this.menuOpen) {
      this.menuOpen = false;
      this.toggle.nativeElement.focus();
    }
  }

  active = 'home';

  constructor() {
    afterNextRender(() => {
      this.viewportWidth = window.innerWidth;
      const id = location.hash.slice(1);
      if (this.sections.includes(id)) {
        this.select(id);
        const target = document.getElementById(id);
        if (target && document.activeElement === target) {
          target.setAttribute('data-restored-focus', '');
          target.addEventListener('blur', () => target.removeAttribute('data-restored-focus'), { once: true });
        }
        target?.scrollIntoView({ behavior: 'instant' });
        // Fonts and the mobile gallery can change section heights after hydration.
        document.fonts.ready.then(() => requestAnimationFrame(() => {
          if (target && document.activeElement === target && location.hash === '#' + id) {
            target.scrollIntoView({ behavior: 'instant' });
            this.updateScrollState();
          }
        }));
      }
      this.updateScrollState();
    });
  }

  select(id: string) {
    this.menuOpen = false;
    focusSection(id);
    this.active = id;
  }

  private viewportWidth = 0;

  @HostListener('window:resize')
  resize() {
    if (this.viewportWidth !== window.innerWidth && this.active === 'projects') {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
    }
    this.viewportWidth = window.innerWidth;
    this.updateScrollState();
  }

  @HostListener('window:scroll')
  updateScrollState() {
    this.isScrolled = window.scrollY > 50;
    const bottom = window.scrollY > 0 &&
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    // A short final section can share the footer's scroll position.
    const focused = document.activeElement;
    if (bottom && focused && this.sections.includes(focused.id) &&
        focused.getBoundingClientRect().top >= parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) - 1) {
      this.active = focused.id;
      return;
    }
    const threshold = Math.max(96, window.innerHeight * 0.25);
    this.active = 'home';
    for (const id of this.sections) {
      const section = document.getElementById(id);
      if (section && (bottom || section.getBoundingClientRect().top <= threshold)) {
        this.active = id;
      }
    }
  }
}
