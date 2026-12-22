import { TestBed } from '@angular/core/testing';
import { OptionsWindowComponent } from '../options-window.component';

describe('Experience timeline', () => {
  it('opens with four jobs and switches to eleven studies and back', () => {
    const fixture = TestBed.createComponent(OptionsWindowComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const options = root.querySelectorAll('input');
    const links = () => Array.from(root.querySelectorAll('a'), a => a.href);
    expect(options[0].checked).toBeTrue();
    expect(links()).toEqual(Array(4).fill('https://www.linkedin.com/in/thiagomotape/details/experience/'));
    options[1].click();
    fixture.detectChanges();
    expect(links().length).toBe(11);
    expect(links().filter(url => url === 'https://www.linkedin.com/in/thiagomotape/details/certifications/').length).toBe(9);
    expect(links()).toContain('https://www.dio.me/certificate/AE330857/share');
    expect(links()).toContain('https://app.rocketseat.com.br/certificates/bd410e8a-c837-47f7-8c6c-f1673c230e33');
    options[0].click();
    fixture.detectChanges();
    expect(links().length).toBe(4);
  });
});

it('fades only edges with more timeline content', () => {
  const fixture = TestBed.createComponent(OptionsWindowComponent);
  fixture.detectChanges();
  const region = fixture.nativeElement.querySelector('[role=region]');
  region.style.height = '200px';
  for (const [top, before, after] of [[0, false, true], [100, true, true], [99999, true, false], [0, false, true]]) {
    region.scrollTop = top;
    region.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();
    expect(region.classList.contains('more-above')).toBe(before);
    expect(region.classList.contains('more-below')).toBe(after);
  }
});
