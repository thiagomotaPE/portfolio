import { inject, Injectable } from '@angular/core';
import { LanguageService } from '../../core/language/language.service';
import type { Language } from '../../core/language/translations';
import data from '../../../database/data/data.json';

@Injectable({ providedIn: 'root' })
export class DataService {
  public mySkills = data.skills;
  public projectDetails = data.projects;
  public workExperienceDetails = data.workExperiences;
  public coursesExperienceDetails = data.coursesExperiences;
  private readonly locale = inject(LanguageService);
  readonly language = this.locale.language;
  readonly texts$ = this.locale.texts$;

  setLanguage(lang: Language) {
    this.locale.setLanguage(lang);
  }
}
