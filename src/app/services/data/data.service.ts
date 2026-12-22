import { DOCUMENT } from '@angular/common';
import { afterNextRender, DestroyRef, inject, Injectable, NgZone, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import data from '../../../database/data/data.json';
import pt from '../../../database/lang/pt.json';
import en from '../../../database/lang/en.json';
import { BehaviorSubject } from 'rxjs';

type Language = 'pt-br' | 'en-us';

@Injectable({ providedIn: 'root' })
export class DataService {
  public mySkills = data.skills;
  public projectDetails = data.projects;
  public workExperienceDetails = data.workExperiences;
  public coursesExperienceDetails = data.coursesExperiences;
  private textsSubject = new BehaviorSubject<any>(pt);
  texts$ = this.textsSubject.asObservable();
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  readonly language = signal<Language>('pt-br');

  readonly lightTheme = signal(false);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private manualTheme = false;

  constructor() {
    this.applyLanguage(this.language());
    afterNextRender(() => this.zone.run(() => {
      const saved = this.read('language');
      this.applyLanguage(saved === 'pt-br' || saved === 'en-us'
        ? saved : /^pt(-|$)/i.test(navigator.language) ? 'pt-br' : 'en-us');
      const theme = this.read('theme');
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
    this.save('theme', this.lightTheme() ? 'light' : 'dark');
  }

  private applyTheme(light: boolean) {
    this.lightTheme.set(light);
    this.document.body.classList.toggle('light-theme', light);
  }

  setLanguage(lang: Language) {
    this.applyLanguage(lang);
    this.save('language', lang);
  }

  private applyLanguage(lang: Language) {
    this.language.set(lang);
    this.document.documentElement.lang = lang;
    const texts = lang === 'pt-br' ? pt : en;
    this.title.setTitle(`Thiago Mota | ${texts.home.roles[0]}`);
    this.meta.updateTag({ name: 'description', content: texts.description });
    this.textsSubject.next(texts);
  }

  private read(key: string) {
    try {
      return this.document.defaultView?.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private save(key: string, value: string) {
    try {
      this.document.defaultView?.localStorage.setItem(key, value);
    } catch {
      // Private browsing may only allow changes in memory.
    }
  }
}
