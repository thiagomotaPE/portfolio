import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss'
})
export class AvatarComponent {
  @Input() texts: any;
  colorCodeIcon = 'var(--contrastColor2)';

  changeCodeIconColor() {
    const colors = ['var(--contrastColor2)', 'var(--contrastColor3)', 'var(--accent-text)', 'var(--lettersColor)'];
    const choices = colors.filter(color => color !== this.colorCodeIcon);
    this.colorCodeIcon = choices[Math.floor(Math.random() * choices.length)];
  }
}
