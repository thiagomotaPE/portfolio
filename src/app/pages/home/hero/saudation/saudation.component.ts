import type { Texts } from '../../../../core/language/translations';
import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-saudation',
    imports: [],
    templateUrl: './saudation.component.html',
    styleUrl: './saudation.component.scss'
})
export class SaudationComponent {
  @Input() texts!: Texts['home'];
}
