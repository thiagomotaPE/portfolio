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
    const linkedin = 'https://www.linkedin.com/in/thiagomotape/details/certifications/';
    const jmeter = 'https://www.udemy.com/certificate/UC-8111169b-85fc-4fe6-8c60-5ba1cf1aa8a9/';
    const udemy = 'https://www.udemy.com/certificate/UC-b5238c84-a986-44e4-886d-908ea2fcb9cf/';
    const rocketseat = 'https://app.rocketseat.com.br/certificates/bd410e8a-c837-47f7-8c6c-f1673c230e33';
    const dio = 'https://www.dio.me/certificate/AE330857/share';
    const courses = Array.from(root.querySelectorAll('article'), card => [
      card.querySelector('p')!.textContent!.trim().replace(/\s+/g, ' '),
      card.querySelector('h3')!.textContent,
      card.querySelector('strong')!.textContent,
      Array.from(card.querySelectorAll('span'), tag => tag.textContent),
      card.querySelector('a')!.href,
    ]);
    expect(courses).toEqual([
      ['06/2026', 'Arquitetura Hexagonal na Prática', 'Udemy', ['Arquitetura Hexagonal', 'Ports and Adapters', 'Kafka'], udemy],
      ['06/2026', 'JMeter – Testes de Performance', 'Udemy', ['JMeter', 'Testes de performance'], jmeter],
      ['03/2026', 'Kafka e Spring', 'Alura', ['Apache Kafka', 'Spring'], linkedin],
      ['02/2026', 'Oracle PL/SQL – Cursor e Exceções', 'Alura', ['Oracle', 'PL/SQL'], linkedin],
      ['01/2026', 'Java – Exceções', 'Alura', ['Java', 'Tratamento de exceções'], linkedin],
      ['01/2026', 'Comunicação', 'Alura', ['Comunicação', 'Soft Skills'], linkedin],
      ['01/2026', 'Praticando Java – Coleções e Streams', 'Alura', ['Java', 'Collections', 'Streams'], linkedin],
      ['01/2026', 'Spring Boot 3 – API REST em Java', 'Alura', ['Java', 'Spring Boot', 'API REST'], linkedin],
      ['04/2025', 'AWS Educate Introduction to Cloud 101', 'AWS', ['AWS', 'Cloud Computing'], linkedin],
      ['09/2023 – 09/2024', 'Nitro', 'Escola Congenial', ['Lógica de programação', 'Algoritmos', 'Estrutura de dados'], linkedin],
      ['02/2024', 'NWl Expert trilha Node.js', 'Rocketseat', ['TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'Redis', 'WebSockets'], rocketseat],
      ['12/2023', 'Desenvolvimento frontend Angular', 'DIO', ['TypeScript', 'Angular'], dio],
      ['12/2023', 'Docker para desenvolvedores', 'Udemy', ['Docker'], linkedin],
      ['01/2023 – 02/2023', 'Orange tech + | Backend', 'DIO', ['Java', 'Spring Boot', 'JPA', 'Swagger API', 'HTTP', 'POO'], linkedin],
      ['03/2022 – 06/2022', 'Capacitação fullstack - Java e Angular', 'Capgemini', ['Java', 'Angular', 'MySQL', 'Sass', 'jQuery', 'POO', 'Lógica de programação'], linkedin],
      ['01/2022 – 02/2022', 'Orange tech + | Frontend', 'DIO', ['TypeScript', 'JavaScript', 'React', 'styled-components'], linkedin],
      ['11/2021 – 01/2022', 'Introdução ao MySql', 'Curso em video', ['MySQL'], linkedin],
      ['06/2021 – 10/2021', 'Html5 e Css3', 'Curso em video', ['HTML5', 'CSS', 'Responsividade'], linkedin],
      ['06/2019 – 11/2019', 'Javascript basico', 'Curso em video', ['JavaScript', 'Lógica de programação', 'Algoritmos'], linkedin],
      ['02/2019 – 06/2019', 'Logica de programação', 'Curso em video', ['Lógica de programação', 'Algoritmos'], linkedin],
    ]);
    const region = root.querySelector<HTMLElement>('[role=region]')!;
    const last = region.querySelector('li:last-child a')!;
    for (const [position, above, below] of [[0, false, true], [0.5, true, true], [1, true, false]] as const) {
      region.scrollTop = (region.scrollHeight - region.clientHeight) * position;
      region.dispatchEvent(new Event('scroll'));
      expect(region.classList.contains('more-above')).toBe(above);
      expect(region.classList.contains('more-below')).toBe(below);
    }
    expect(last.getBoundingClientRect().top).toBeGreaterThanOrEqual(region.getBoundingClientRect().top);
    expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(region.getBoundingClientRect().bottom);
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
