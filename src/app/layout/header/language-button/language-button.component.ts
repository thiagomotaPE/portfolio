import { Component } from '@angular/core';
import { DataService } from '../../../services/data/data.service';

@Component({
  selector: 'app-language-button',
  standalone: true,
  templateUrl: './language-button.component.html',
  styleUrl: './language-button.component.css'
})
export class LanguageButtonComponent {
  constructor(readonly data: DataService) {}

  get label() {
    return this.data.language() === 'pt-br' ? 'pt-br — Mudar para inglês' : 'en-us — Switch to Portuguese';
  }

  changeLanguage() {
    this.data.setLanguage(this.data.language() === 'pt-br' ? 'en-us' : 'pt-br');
  }
}
