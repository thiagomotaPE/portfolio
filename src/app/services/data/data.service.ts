import { DOCUMENT } from '@angular/common';
import { afterNextRender, inject, Injectable, NgZone, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Preferences } from '../preferences';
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

  private readonly preferences = inject(Preferences);
  private readonly zone = inject(NgZone);

  constructor() {
    this.applyLanguage(this.language());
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
    this.language.set(lang);
    this.document.documentElement.lang = lang;
    const texts = lang === 'pt-br' ? pt : en;
    this.title.setTitle(`Thiago Mota | ${texts.home.roles[0]}`);
    this.meta.updateTag({ name: 'description', content: texts.description });
    this.textsSubject.next(texts);
  }
}
