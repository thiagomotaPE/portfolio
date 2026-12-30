import { LanguageService } from '../../core/language/language.service';
import { Preferences } from '../../core/preferences/preferences';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [{ provide: Preferences, useValue: { read: () => null, save: () => {} } }]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
  });

  it('identifies the author with one primary heading in the main landmark', () => {
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('#projects h2')?.textContent).toMatch(/Projetos|Projects/);
    expect(page.querySelectorAll('h1').length).toBe(1);
    expect(page.querySelector('main h1')?.textContent).toBe('Thiago Mota');
  });

  it('pairs frontend skills with their icons in order', () => {
    const page: HTMLElement = fixture.nativeElement;
    const icons = page.querySelectorAll('#skills li img');
    expect(Array.from(icons).slice(0, 4).map(img => img.getAttribute('src'))).toEqual([
      'assets/skills/angular-original.svg',
      'assets/skills/nextjs-original.svg',
      'assets/skills/react-original.svg',
      'assets/skills/typescript-original.svg',
    ]);
  });

  for (const language of ['pt-br', 'en-us'] as const) {
    it('lists skills once between about and projects in ' + language, () => {
      TestBed.inject(LanguageService).setLanguage(language);
      fixture.detectChanges();
      const pt = language === 'pt-br';
      const page: HTMLElement = fixture.nativeElement;
      expect(page.querySelectorAll('#skills').length).toBe(1);
      expect(page.querySelector('#about img[src*="assets/skills/"]')).toBeNull();
      const root = page.querySelector('#about + #skills')!;
      expect(root.nextElementSibling?.id).toBe('projects');
      expect(root.querySelector('h2')?.textContent).toBe(pt ? 'Habilidades' : 'Skills');
      const headings = Array.from(root.querySelectorAll('h3'), h => h.textContent?.trim());
      expect(headings).toEqual(['Front-end', 'Back-end',
        ...(pt ? ['Cloud e DevOps', 'Banco de dados', 'Inteligência Artificial', 'Arquitetura', 'Ferramentas']
          : ['Cloud & DevOps', 'Databases', 'Artificial Intelligence', 'Architecture', 'Tools'])]);
      const groups = Array.from(root.querySelectorAll('ul'), list =>
        Array.from(list.querySelectorAll('li'), item => item.textContent?.trim()));
      expect(groups).toEqual([
        ['Angular', 'Next.js', 'React Native', 'TypeScript'],
        ['Spring Boot', 'Java', 'NestJS', 'Node.js'],
        ['AWS', 'Azure', 'Docker', 'CI/CD'],
        ['PostgreSQL', 'SQL Server', 'MySQL', 'PL/SQL', 'SQLite'],
        ['Codex', 'Claude', 'GitHub Copilot'],
        pt ? ['Microsserviços', 'Monolito', 'Arquitetura hexagonal']
          : ['Microservices', 'Monolith', 'Hexagonal architecture'],
        ['Git', 'Insomnia', 'Figma'],
      ]);
      expect(root.querySelectorAll('li img[alt=""]').length).toBe(26);
    });
  }
});
