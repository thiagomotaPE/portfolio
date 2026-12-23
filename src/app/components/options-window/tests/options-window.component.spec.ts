import { TestBed } from '@angular/core/testing';
import { OptionsWindowComponent } from '../options-window.component';

describe('Experience timeline', () => {
  it('opens with work and switches to studies and back', () => {
    const fixture = TestBed.createComponent(OptionsWindowComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const options = root.querySelectorAll('input');
    const links = () => Array.from(root.querySelectorAll('a'), a => a.href);
    expect(options[0].checked).toBeTrue();
    function expectWorkHistory() {
      const jobs = Array.from(root.querySelectorAll('article'), card => ({
        period: card.querySelector('p')!.textContent!.trim().replace(/\s+/g, ' '),
        role: card.querySelector('h3')!.textContent,
        company: card.querySelector('strong')!.textContent,
        tags: Array.from(card.querySelectorAll('span'), tag => tag.textContent),
      }));
      expect(jobs).toEqual([
        {
          period: '05/2026 – presente', role: 'Engenheiro de Software', company: 'Capgemini',
          tags: ['Java 17+', 'Spring Boot', 'Angular 18+', 'TypeScript', 'SQL Server', 'Docker',
            'Microsserviços', 'Arquitetura Hexagonal', 'SDD', 'GitHub Copilot'],
        },
        {
          period: '09/2025 – 05/2026', role: 'Desenvolvedor de Software Pleno', company: 'MV',
          tags: ['Java', 'PL/SQL', 'Oracle', 'SoulMV', 'Suporte à produção'],
        },
        {
          period: '07/2024 – 09/2025', role: 'Desenvolvedor de Software Júnior', company: 'MV',
          tags: ['Java', 'PL/SQL', 'XML', 'XSLT', 'Tomcat', 'Web Services', 'Integração de sistemas'],
        },
        {
          period: '12/2023 – 06/2024', role: 'Estagiário em Desenvolvimento Full Stack', company: 'Techno Ok',
          tags: ['NestJS', 'Angular', 'TypeScript', 'Docker', 'TypeORM', 'MySQL'],
        },
        {
          period: '05/2023 – 11/2023', role: 'Estagiário em Desenvolvimento RPA', company: 'Rede Damas Educacional',
          tags: ['IBM RPA Studio', 'TOTVS RM', 'Backoffice'],
        },
      ]);
      expect(links()).toEqual(Array(5).fill('https://www.linkedin.com/in/thiagomotape/details/experience/'));
    }
    expectWorkHistory();
    options[1].click();
    fixture.detectChanges();
    expect(links().length).toBe(11);
    expect(links().filter(url => url === 'https://www.linkedin.com/in/thiagomotape/details/certifications/').length).toBe(9);
    expect(links()).toContain('https://www.dio.me/certificate/AE330857/share');
    expect(links()).toContain('https://app.rocketseat.com.br/certificates/bd410e8a-c837-47f7-8c6c-f1673c230e33');
    options[0].click();
    fixture.detectChanges();
    expectWorkHistory();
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
