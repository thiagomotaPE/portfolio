import { TestBed } from '@angular/core/testing';
import { FooterComponent } from '../footer.component';
import pt from '../../../../database/lang/pt.json';
import en from '../../../../database/lang/en.json';

describe('Footer navigation', () => {
  function render(texts: typeof pt.footer): HTMLElement {
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.componentRef.setInput('texts', texts);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('offers a mail link with a localized name', () => {
    for (const [texts, label] of [[pt.footer, 'Enviar e-mail'], [en.footer, 'Send email']] as const) {
      const mail = render(texts).querySelector('a[href="mailto:thiagomotape@hotmail.com.br"]');
      expect(mail?.getAttribute('aria-label')).toBe(label);
    }
  });
  it('moves focus to the start when returning to the top', () => {
    const host = render(pt.footer);
    const home = document.createElement('section');
    home.id = 'home';
    host.prepend(home);
    const link = host.querySelector<HTMLAnchorElement>('a[href="#home"]')!;
    link.addEventListener('click', event => event.preventDefault());
    link.click();
    expect(document.activeElement).toBe(home);
  });
});
