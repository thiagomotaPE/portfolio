import { focusSection } from '../focus-section';
import { afterNextRender, Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { ThemeButtonComponent } from '../theme-button/theme-button.component';
import { LanguageButtonComponent } from '../language-button/language-button.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ThemeButtonComponent, LanguageButtonComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() texts!: Record<string, string>;
  @ViewChild('toggle') toggle!: ElementRef<HTMLButtonElement>;
  readonly sections = ['home', 'about', 'projects', 'experience'];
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
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      }
      this.updateScrollState();
    });
  }

  select(id: string) {
    this.menuOpen = false;
    focusSection(id);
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
