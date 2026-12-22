import { TestBed } from '@angular/core/testing';
import { LanguageButtonComponent } from '../language-button.component';

describe('Language preference', () => {
  let locale: jasmine.Spy;
  const original = document.documentElement.lang;
  beforeEach(() => {
    localStorage.removeItem('language');
    locale = spyOnProperty(navigator, 'language').and.returnValue('fr-FR');
  });
  afterEach(() => {
    document.documentElement.lang = original;
    localStorage.removeItem('language');
  });

  function visit(): HTMLButtonElement {
    const fixture = TestBed.createComponent(LanguageButtonComponent);
    fixture.detectChanges();
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('button');
  }

  it('defaults to English outside Portuguese locales', () => {
    const button = visit();
    expect(document.documentElement.lang).toBe('en-us');
    expect(button.textContent?.trim()).toBe('en-us');
    expect(button.title).toContain('Portuguese');
  });

  it('recognizes Portuguese variants and remembers an explicit switch', () => {
    locale.and.returnValue('pt-PT');
    const button = visit();
    expect(button.textContent?.trim()).toBe('pt-br');
    button.click();
    expect(document.documentElement.lang).toBe('en-us');
    TestBed.resetTestingModule();
    expect(visit().textContent?.trim()).toBe('en-us');
  });
});
