import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from '../home.component';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent]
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
});
