import { Component, Input } from '@angular/core';
import type { DataService } from '../../services/data/data.service';

@Component({
  selector: 'app-experience-card',
  standalone: true,
  templateUrl: './experience-card.component.html',
  styleUrl: './experience-card.component.scss'
})
export class ExperienceCardComponent {
  @Input({required: true}) details!: DataService['workExperienceDetails'][number];
  @Input() present = 'presente';
  @Input() roles: Record<string, string> = {};
  @Input() skills: Record<string, string> = {};

  get title() {
    return this.roles[this.details.name] ?? this.details.name;
  }

  get linkedIn() {
    return this.details.link.startsWith('https://www.linkedin.com/');
  }
}
