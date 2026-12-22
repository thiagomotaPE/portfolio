import { TestBed } from '@angular/core/testing';
import { SocialMidiasComponent } from '../social-midias.component';

describe('SocialMidiasComponent', () => {
  it('names the four public profiles', () => {
    const fixture = TestBed.createComponent(SocialMidiasComponent);
    const root: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();
    expect(Array.from(root.querySelectorAll('a'), link => link.getAttribute('aria-label')))
      .toEqual(['LinkedIn', 'GitHub', 'DEV', 'Instagram']);
  });
});
