import { afterNextRender, computed, inject, Injectable, NgZone, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Preferences } from '../preferences/preferences';
import { SeoService } from '../seo/seo.service';
import { Language, translations } from './translations';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly preferences = inject(Preferences);
  private readonly zone = inject(NgZone);
  private readonly seo = inject(SeoService);
  private readonly active = signal<Language>('pt-br');
  readonly language = this.active.asReadonly();
  readonly texts = computed(() => translations[this.language()]);
  private readonly textsSubject = new BehaviorSubject(this.texts());
  readonly texts$ = this.textsSubject.asObservable();

  constructor() {
    this.seo.update(this.language(), this.texts());
    afterNextRender(() => this.zone.run(() => {
      const saved = this.preferences.read('language');
      this.applyLanguage(saved === 'pt-br' || saved === 'en-us'
        ? saved : /^pt(-|$)/i.test(navigator.language) ? 'pt-br' : 'en-us');
    }));
  }

  setLanguage(lang: Language) {
    this.applyLanguage(lang);
    this.preferences.save('language', lang);
  }

  private applyLanguage(lang: Language) {
    this.active.set(lang);
    this.seo.update(lang, this.texts());
    this.textsSubject.next(this.texts());
  }
}
