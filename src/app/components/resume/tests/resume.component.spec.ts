import data from '../../../../database/data/data.json';
import { TestBed } from '@angular/core/testing';
import { ResumeComponent } from '../resume.component';
import pt from '../../../../database/lang/pt.json';
import en from '../../../../database/lang/en.json';

describe('ResumeComponent', () => {
  for (const [texts, database, tools] of [[pt.about, 'Banco de dados', 'Ferramentas'], [en.about, 'Databases', 'Tools']] as const) {
    it('presents the mission and grouped skills in ' + texts.titleHabilities, () => {
      const fixture = TestBed.createComponent(ResumeComponent);
      fixture.componentRef.setInput('texts', texts);
      fixture.componentRef.setInput('skills', data.skills);
      fixture.detectChanges();
      const root: HTMLElement = fixture.nativeElement;
      const headings = Array.from(root.querySelectorAll('h2,h3,h4'), h => h.textContent?.trim());
      expect(headings).toEqual([texts.title, texts.titleHabilities, 'Front-end', 'Back-end',
        texts.categories.cloud, database,
        ...(texts === pt.about ? ['Inteligência Artificial', 'Arquitetura'] : ['Artificial Intelligence', 'Architecture']),
        tools]);
      expect(root.textContent).toContain(texts.catchphrase);
      const groups = Array.from(root.querySelectorAll('ul'), list =>
        Array.from(list.querySelectorAll('li'), item => item.textContent?.trim()));
      expect(groups).toEqual([
        ['Angular', 'Next.js', 'React Native', 'TypeScript'],
        ['Spring Boot', 'Java', 'NestJS', 'Node.js'],
        ['AWS', 'Azure', 'Docker', 'CI/CD'],
        ['PostgreSQL', 'SQL Server', 'MySQL', 'PL/SQL', 'SQLite'],
        ['Codex', 'Claude', 'GitHub Copilot'],
        texts === pt.about ? ['Microsserviços', 'Monolito', 'Arquitetura hexagonal']
          : ['Microservices', 'Monolith', 'Hexagonal architecture'],
        ['Git', 'Insomnia', 'Figma'],
      ]);
      expect(root.querySelectorAll('li img[alt=""]').length).toBe(26);
    });
  }
});
