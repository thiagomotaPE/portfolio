import { TestBed } from '@angular/core/testing';
import { SaudationComponent } from '../saudation.component';
import pt from '../../../../database/lang/pt.json';
import en from '../../../../database/lang/en.json';

describe('SaudationComponent', () => {
  it('identifies Thiago once and switches all five roles', () => {
    const fixture = TestBed.createComponent(SaudationComponent);
    const root: HTMLElement = fixture.nativeElement;
    fixture.componentRef.setInput('texts', pt.home);
    fixture.detectChanges();
    expect(root.querySelectorAll('h1').length).toBe(1);
    expect(root.querySelector('h1')?.textContent).toBe('Thiago Mota');
    const roles = () => Array.from(root.querySelectorAll('li'), item => item.textContent);
    expect(roles()).toEqual(['Desenvolvedor de software', 'Desenvolvedor full stack', 'Desenvolvedor web', 'Desenvolvedor freelancer', 'Desenvolvedor de jogos']);
    fixture.componentRef.setInput('texts', en.home);
    fixture.detectChanges();
    expect(roles()).toEqual(['Software developer', 'Full stack developer', 'Web developer', 'Freelance developer', 'Game developer']);
  });
});
