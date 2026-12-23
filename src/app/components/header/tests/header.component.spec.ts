import en from '../../../../database/lang/en.json';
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

  it('links to all six sections in both languages', () => {
    const fixture = render();
    const links = () => Array.from<HTMLAnchorElement>(fixture.nativeElement.querySelectorAll('nav a'));
    expect(links().map(a => a.hash)).toEqual(['#home', '#about', '#skills', '#projects', '#experience', '#contact']);
    expect(links().map(a => a.textContent)).toEqual(['Início', 'Sobre mim', 'Habilidades', 'Projetos', 'Experiência', 'Contato']);
    fixture.componentRef.setInput('texts', en.header);
    fixture.detectChanges();
    expect(links().map(a => a.textContent)).toEqual(['Home', 'About me', 'Skills', 'Projects', 'Experience', 'Contact']);
  });

  it('keeps the direct destination current when both final links reach the bottom', () => {
    const original = location.href;
    const targets = document.createElement('div');
    targets.style.paddingTop = '150vh';
    targets.innerHTML = '<section id="experience">Experience</section><footer id="contact">Contact</footer>';
    document.body.append(targets);
    try {
      history.replaceState(null, '', '#experience');
      const fixture = render();
      window.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      const current = () => fixture.nativeElement.querySelector('nav [aria-current="location"]')?.hash;
      expect(current()).toBe('#experience');
      expect(document.activeElement?.id).toBe('experience');

      const button = fixture.nativeElement.querySelector('button[aria-controls]');
      button.click();
      fixture.detectChanges();
      const contact = fixture.nativeElement.querySelector('a[href="#contact"]');
      contact.addEventListener('click', (event: Event) => event.preventDefault());
      contact.click();
      fixture.detectChanges();
      expect(button.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement?.id).toBe('contact');
      expect(current()).toBe('#contact');
    } finally {
      history.replaceState(null, '', original);
      targets.remove();
    }
  });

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
