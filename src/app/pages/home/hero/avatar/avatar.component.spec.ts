import { TestBed } from '@angular/core/testing';
import { AvatarComponent } from './avatar.component';
import pt from '../../../../../database/lang/pt.json';

describe('AvatarComponent', () => {
  it('changes the code color on each button activation', () => {
    const fixture = TestBed.createComponent(AvatarComponent);
    const root: HTMLElement = fixture.nativeElement;
    fixture.componentRef.setInput('texts', pt.home);
    fixture.detectChanges();
    const button = root.querySelector('button')!;
    expect(button.getAttribute('aria-label')).toBe('Mudar cor do código');
    const color = () => getComputedStyle(button).color;
    const initial = color();
    button.click();
    fixture.detectChanges();
    const changed = color();
    expect(changed).not.toBe(initial);
    button.click();
    fixture.detectChanges();
    expect(color()).not.toBe(changed);
  });
});
