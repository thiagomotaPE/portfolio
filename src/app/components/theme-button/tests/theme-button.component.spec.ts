import { TestBed } from '@angular/core/testing';
import { ThemeButtonComponent } from '../theme-button.component';

describe('Theme preference', () => {
  let system: EventTarget & { matches: boolean };
  beforeEach(() => {
    localStorage.removeItem('theme');
    system = Object.assign(new EventTarget(), { matches: false });
    spyOn(window, 'matchMedia').and.returnValue(system as MediaQueryList);
  });

  afterEach(() => {
    localStorage.removeItem('theme');
    document.body.classList.remove('light-theme');
  });

  function visit() {
    const fixture = TestBed.createComponent(ThemeButtonComponent);
    fixture.detectChanges();
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    return { input, changeSystem(dark: boolean) {
      system.matches = dark;
      system.dispatchEvent(new Event('change'));
      fixture.detectChanges();
    }};
  }

  it('tracks system changes only until an explicit choice, even across visits', () => {
    const { input, changeSystem } = visit();
    expect(input.checked).toBeTrue();
    changeSystem(true);
    expect(input.checked).toBeFalse();
    input.click();
    changeSystem(false);
    changeSystem(true);
    expect(input.checked).toBeTrue();
    TestBed.resetTestingModule();
    expect(visit().input.checked).toBeTrue();
  });
});
