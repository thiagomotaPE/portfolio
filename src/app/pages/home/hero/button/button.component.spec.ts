/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button.component';
import pt from '../../../../../database/lang/pt.json';

describe('ButtonComponent', () => {
  it('offers projects before the resume', () => {
    const fixture = TestBed.createComponent(ButtonComponent);
    const root: HTMLElement = fixture.nativeElement;
    fixture.componentRef.setInput('texts', pt.home);
    fixture.detectChanges();
    const [projects, resume] = Array.from(root.querySelectorAll('a'));
    expect(projects.hash).toBe('#projects');
    expect(projects.textContent?.trim()).toBe('Ver projetos');
    expect(resume.href).toContain('drive.google.com/file/d/1ItB3aNhOlazVGSseCh1kQWHmdkvOzkEV/');
    expect(resume.target).toBe('_blank');
  });
});
