import { TestBed } from '@angular/core/testing';
import { HomeComponent } from '../home.component';
import { LanguageService } from '../../../core/language/language.service';
import { Preferences } from '../../../core/preferences/preferences';

describe('About on the home page', () => {
  const content = {
    'pt-br': [
      'Sobre mim',
      'Sou Thiago Mota, engenheiro de software com experiência em desenvolvimento full stack e inteligência artificial.',
      'Acredito que a tecnologia deve simplificar processos, resolver problemas reais e criar oportunidades de crescimento. Hoje, direciono também minha experiência para ajudar pequenas e médias empresas a transformar suas necessidades em soluções digitais.',
      'Tenho interesse especial por arquitetura de software, boas práticas de desenvolvimento e pela construção de soluções que sejam simples, eficientes e sustentáveis. Estou em constante evolução, explorando novas tecnologias e buscando aprimorar a forma como desenvolvo software.',
      'Qual é a minha missão?',
      'impactar positivamente a vida das pessoas através da tecnologia',
      'Minha jornada como desenvolvedor é mais do que uma carreira; é uma busca constante por maneiras de fazer a diferença. Confira meu portfólio e veja como estou utilizando a tecnologia para transformar vidas.',
    ],
    'en-us': [
      'About me',
      'I’m Thiago Mota, a software engineer with experience in full-stack development and artificial intelligence.',
      'I believe technology should simplify processes, solve real problems and create opportunities for growth. Today, I also draw on my experience to help small and medium-sized businesses turn their needs into digital solutions.',
      'I’m particularly interested in software architecture, good development practices and building simple, efficient and sustainable solutions. I keep learning, exploring new technologies and looking for ways to improve how I develop software.',
      'What is my goal?',
      "positively impacting people's lives through technology",
      "My journey as a developer is more than a career; it's a constant search for ways to make a difference. Check out my portfolio and see how I'm using technology to transform lives.",
    ],
  };
  for (const language of ['pt-br', 'en-us'] as const) {
    it('introduces Thiago before his original mission in ' + language, () => {
      spyOn(TestBed.inject(Preferences), 'save');
      const fixture = TestBed.createComponent(HomeComponent);
      fixture.detectChanges();
      TestBed.inject(LanguageService).setLanguage(language);
      fixture.detectChanges();
      const about = (fixture.nativeElement as HTMLElement).querySelector('#about')!;
      const read = (el: Element) => el.textContent!.trim().replace(/\s+/g, ' ');
      expect(Array.from(about.querySelectorAll('h2,h3,p'), read)).toEqual(content[language]);
      expect(Array.from(about.querySelectorAll('strong'), read)).toEqual(language === 'pt-br'
        ? ['fazer a diferença', 'transformar vidas']
        : ['make a difference', 'transform lives']);
    });
  }
});
