import { AfterViewInit, Component, DestroyRef, ElementRef, inject, Input, ViewChild } from '@angular/core';
import { coursesExperiences, workExperiences } from '../../portfolio-data';
import { ExperienceCardComponent } from '../experience-card/experience-card.component';
import pt from '../../../../../database/lang/pt.json';

@Component({
    selector: 'app-options-window',
    imports: [ExperienceCardComponent],
    templateUrl: './options-window.component.html',
    styleUrl: './options-window.component.scss'
})
export class OptionsWindowComponent implements AfterViewInit {
  @Input() texts = pt.experience;
  readonly workExperiences = workExperiences;
  readonly coursesExperiences = coursesExperiences;
  work = true;
  @ViewChild('timeline') timeline!: ElementRef<HTMLElement>;

  private readonly destroy = inject(DestroyRef);

  ngAfterViewInit() {
    if (typeof ResizeObserver === 'undefined') return;
    const region = this.timeline.nativeElement;
    const observer = new ResizeObserver(() => this.updateEdges(region));
    observer.observe(region);
    observer.observe(region.firstElementChild!);
    this.destroy.onDestroy(() => observer.disconnect());
  }

  updateEdges(region: HTMLElement) {
    const { scrollTop, scrollHeight, clientHeight } = region;
    region.classList.toggle('more-above', scrollTop > 1);
    region.classList.toggle('more-below', scrollHeight - clientHeight - scrollTop > 1);
  }
}
