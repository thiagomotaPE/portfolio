import { Component, inject } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { LanguageService } from './core/language/language.service';

@Component({
    selector: 'app-root',
    imports: [
        RouterOutlet,
        RouterModule,
        HeaderComponent
    ],
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly texts = inject(LanguageService).texts;
}
