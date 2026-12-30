import { TestBed } from '@angular/core/testing';
import { ExperienceCardComponent } from './experience-card.component';
import { DataService } from '../../../../services/data/data.service';

it('identifies the individual certificate by provider and course', () => {
  const fixture = TestBed.createComponent(ExperienceCardComponent);
  const course = TestBed.inject(DataService).coursesExperienceDetails
    .find(item => item.name === 'NWl Expert trilha Node.js')!;
  fixture.componentRef.setInput('details', course);
  fixture.detectChanges();
  const link = fixture.nativeElement.querySelector('a');
  expect(link.textContent).toContain('Rocketseat');
  expect(link.getAttribute('aria-label')).toContain(course.name);
});
