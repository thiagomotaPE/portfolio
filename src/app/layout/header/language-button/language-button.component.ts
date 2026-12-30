import { Component } from '@angular/core';
import { LanguageService } from '../../../core/language/language.service';

@Component({
  selector: 'app-language-button',
  standalone: true,
  templateUrl: './language-button.component.html',
  styleUrl: './language-button.component.css'
})
export class LanguageButtonComponent {
  constructor(readonly locale: LanguageService) {}

  get label() {
    return this.locale.language() === 'pt-br' ? 'pt-br — Mudar para inglês' : 'en-us — Switch to Portuguese';
  }

  changeLanguage() {
    this.locale.setLanguage(this.locale.language() === 'pt-br' ? 'en-us' : 'pt-br');
  }
}
