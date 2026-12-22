import type data from '../../../database/data/data.json';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-resume',
  standalone: true,
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.scss'
})
export class ResumeComponent {
  @Input() texts: any;
  @Input({ required: true }) skills!: typeof data.skills;
}
