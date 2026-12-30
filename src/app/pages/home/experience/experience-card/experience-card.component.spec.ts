import { TestBed } from '@angular/core/testing';
import { ExperienceCardComponent } from './experience-card.component';
import { coursesExperiences } from '../../portfolio-data';

it('identifies the individual certificate by provider and course', () => {
  const fixture = TestBed.createComponent(ExperienceCardComponent);
  const course = coursesExperiences
    .find(item => item.name === 'NWl Expert trilha Node.js')!;
  fixture.componentRef.setInput('details', course);
  fixture.detectChanges();
  const link = fixture.nativeElement.querySelector('a');
  expect(link.textContent).toContain('Rocketseat');
  expect(link.getAttribute('aria-label')).toContain(course.name);
});
