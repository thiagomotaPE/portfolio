import { inject, Injectable } from '@angular/core';
import { LanguageService } from '../../core/language/language.service';
import type { Language } from '../../core/language/translations';

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly locale = inject(LanguageService);
  readonly language = this.locale.language;
  readonly texts$ = this.locale.texts$;

  setLanguage(lang: Language) {
    this.locale.setLanguage(lang);
  }
}
