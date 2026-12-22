import { DOCUMENT } from '@angular/common';
import { afterNextRender, DestroyRef, inject, Injectable, NgZone, signal } from '@angular/core';
import { Preferences } from './preferences';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly preferences = inject(Preferences);
  readonly lightTheme = signal(false);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private manualTheme = false;

  constructor() {
    afterNextRender(() => this.zone.run(() => {
      const theme = this.preferences.read('theme');
      this.manualTheme = theme === 'light' || theme === 'dark';
      if (this.manualTheme) {
        this.applyTheme(theme === 'light');
        return;
      }
      const dark = window.matchMedia('(prefers-color-scheme: dark)');
      const followSystem = () => {
        if (!this.manualTheme) this.applyTheme(!dark.matches);
      };
      followSystem();
      dark.addEventListener('change', followSystem);
      this.destroyRef.onDestroy(() => dark.removeEventListener('change', followSystem));
    }));
  }

  toggleTheme() {
    this.manualTheme = true;
    this.applyTheme(!this.lightTheme());
    this.preferences.save('theme', this.lightTheme() ? 'light' : 'dark');
  }

  private applyTheme(light: boolean) {
    this.lightTheme.set(light);
    this.document.body.classList.toggle('light-theme', light);
  }
}
