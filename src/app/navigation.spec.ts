import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

for (const storage of ['blocked', 'invalid', 'saved']) {
  it(`keeps language and theme across routes with ${storage} preferences and limits noindex to /load`, async () => {
    if (storage === 'blocked') {
      spyOnProperty(window, 'localStorage').and.throwError('Storage blocked');
    } else {
      spyOn(Storage.prototype, 'getItem').and.callFake(key =>
        key === 'language' ? (storage === 'invalid' ? 'invalid' : 'pt-br') : null);
      spyOn(Storage.prototype, 'setItem');
    }
    spyOnProperty(navigator, 'language').and.returnValue(storage === 'saved' ? 'en-US' : 'pt-BR');
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    const page: HTMLElement = fixture.nativeElement;
    const router = TestBed.inject(Router);
    const robots = () => document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const light = () => document.body.classList.contains('light-theme');
    const originalLight = light();
    const originalLanguage = document.documentElement.lang;
    const originalTitle = document.title;
    const description = () => document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const originalDescription = description()?.content;

    try {
      fixture.detectChanges();
      await router.navigateByUrl('/load');
      fixture.detectChanges();
      expect(robots()?.content).toBe('noindex');
      expect(document.documentElement.lang).toBe('pt-br');
      const initialLight = light();
      page.querySelector<HTMLButtonElement>('header button[aria-label^="pt-br"]')!.click();
      fixture.detectChanges();
      page.querySelector<HTMLInputElement>('header input[aria-label="Light theme"]')!.click();
      fixture.detectChanges();
      expect(light()).toBe(!initialLight);
      expect(document.title).toBe('Thiago Mota | Software engineer');
      expect(description()?.content).toContain('projects');
      expect(robots()?.content).toBe('noindex');

      await router.navigateByUrl('/');
      fixture.detectChanges();
      expect(robots()).toBeNull();
      expect(document.documentElement.lang).toBe('en-us');
      expect(page.querySelector('nav a[href="#projects"]')?.textContent).toBe('Projects');
      expect(page.querySelector('main #projects h2')?.textContent).toBe('Projects');
      expect(light()).toBe(!initialLight);
    } finally {
      document.body.classList.toggle('light-theme', originalLight);
      document.documentElement.lang = originalLanguage;
      document.title = originalTitle;
      if (originalDescription === undefined) description()?.remove();
      else description()!.content = originalDescription;
    }
  });
}
