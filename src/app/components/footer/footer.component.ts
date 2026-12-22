import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  @Input() copyright = 'Copyright 2024 © Thiago Mota';
  @Input({ required: true }) texts!: Record<string, string>;

  focusHome() {
    const home = document.getElementById('home');
    if (home) {
      home.tabIndex = -1;
      home.focus({ preventScroll: true });
    }
  }
}
