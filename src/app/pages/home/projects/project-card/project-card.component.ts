import { Component, Input } from '@angular/core';
import type { Project } from '../../portfolio-data';

@Component({
  selector: 'app-project-card',
  standalone: true,
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss'
})
export class ProjectCardComponent {
  @Input({ required: true }) details!: Project;
  @Input({ required: true }) texts!: { icon1Title: string; icon2Title: string };
}
