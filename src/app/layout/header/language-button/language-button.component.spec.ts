import { TestBed } from '@angular/core/testing';
import { LanguageButtonComponent } from './language-button.component';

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

  it('uses the browser locale when a saved language is invalid', () => {
    localStorage.setItem('language', 'invalid');
    expect(visit().textContent?.trim()).toBe('en-us');
    expect(document.documentElement.lang).toBe('en-us');
  });

  it('recognizes Portuguese variants and remembers an explicit switch', () => {
    locale.and.returnValue('pt-PT');
    const button = visit();
    expect(document.title).toContain('Thiago Mota');
    const description = () => document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content;
    expect(description()).toContain('projetos');
    expect(button.textContent?.trim()).toBe('pt-br');
    button.click();
    expect(document.title).toContain('Software engineer');
    expect(description()).toContain('projects');
    expect(document.documentElement.lang).toBe('en-us');
    TestBed.resetTestingModule();
    expect(visit().textContent?.trim()).toBe('en-us');
  });
});
