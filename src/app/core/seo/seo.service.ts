import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import type { Language, Texts } from '../language/translations';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  update(language: Language, texts: Texts) {
    this.document.documentElement.lang = language;
    this.title.setTitle(`Thiago Mota | ${texts.home.roles[0]}`);
    this.meta.updateTag({ name: 'description', content: texts.description });
  }
}
