import { TestBed } from '@angular/core/testing';
import { AppComponent } from '../app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('allows vertical scrolling throughout the portfolio', () => {
    TestBed.createComponent(AppComponent).detectChanges();
    for (const element of [document.documentElement, document.body]) {
      expect(getComputedStyle(element).overflowY).not.toMatch(/hidden|clip/);
    }
  });

  it('offers navigation to the portfolio sections', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const header = fixture.nativeElement.querySelector('header') as HTMLElement;
    for (const id of ['home', 'about', 'projects', 'experience']) {
      expect(header.querySelector('a[href="#' + id + '"]')).withContext(id).toBeTruthy();
    }
  });
});
