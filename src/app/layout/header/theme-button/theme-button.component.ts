import { ThemeService } from '../../../core/theme/theme.service';
import { Component, Input } from '@angular/core';
import { LanguageService } from '../../../core/language/language.service';

@Component({
  selector: 'app-theme-button',
  standalone: true,
  templateUrl: './theme-button.component.html',
  styleUrl: './theme-button.component.scss'
})
export class ThemeButtonComponent {
  @Input() title!: string;
  constructor(readonly locale: LanguageService, readonly theme: ThemeService) {}
}
