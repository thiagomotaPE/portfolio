import { TestBed } from '@angular/core/testing';
import { HomeComponent } from '../../../pages/home/home.component';

describe('Project gallery', () => {
  it('offers a single external link for each project', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const gallery: HTMLElement = fixture.nativeElement.querySelector('#projects');
    const links = Array.from(gallery.querySelectorAll('a'));
    expect(links.map(link => link.href)).toEqual([
      'https://github.com/thiagomotaPE/portfolio',
      'https://github.com/thiagomotaPE/polls',
      'https://github.com/thiagomotaPE/MarioRun-Desktop',
      'https://extreme-gym.vercel.app/',
      'https://github.com/thiagomotaPE/Pong-miniGame',
      'https://thiagomotape.github.io/projeto-android/',
    ]);
    for (const link of links) {
      expect(link.target).toBe('_blank');
      expect(link.textContent).toContain(link.hostname === 'github.com' ? 'GitHub' : 'Demo');
    }
  });
});
