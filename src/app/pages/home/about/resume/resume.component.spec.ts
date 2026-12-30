import { TestBed } from '@angular/core/testing';
import { ResumeComponent } from './resume.component';
import pt from '../../../../../database/lang/pt.json';
import en from '../../../../../database/lang/en.json';

describe('ResumeComponent', () => {
  for (const texts of [pt.about, en.about]) {
    it('presents the mission in ' + texts.title, () => {
      const fixture = TestBed.createComponent(ResumeComponent);
      fixture.componentRef.setInput('texts', texts);
      fixture.detectChanges();
      const root: HTMLElement = fixture.nativeElement;
      expect(Array.from(root.querySelectorAll('h2,h3'), h => h.textContent)).toContain(texts.title);
      expect(root.textContent).toContain(texts.catchphrase);
    });
  }
});
