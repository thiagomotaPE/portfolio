import { TestBed } from '@angular/core/testing';
import { HeaderComponent } from '../header.component';
import pt from '../../../../database/lang/pt.json';

describe('Header navigation', () => {
  function render() {
    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.componentRef.setInput('texts', pt.header);
    fixture.detectChanges();
    return fixture;
  }

  it('exposes menu state and dismisses on Escape', () => {
    const fixture = render();
    const button = fixture.nativeElement.querySelector('button[aria-controls]') as HTMLButtonElement;
    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('marks the section reaching the header as current while scrolling', () => {
    const fixture = render();
    const section = document.createElement('section');
    section.id = 'about';
    section.style.cssText = 'position:fixed; top:80px';
    fixture.nativeElement.append(section);
    window.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();
    const current = () => fixture.nativeElement.querySelector('nav [aria-current="location"]')?.hash;
    expect(current()).toBe('#about');
    section.style.top = '110vh';
    window.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();
    expect(current()).toBe('#home');
  });
});
