import { afterNextRender, ElementRef, Component, OnDestroy, inject } from '@angular/core';
import { SaudationComponent } from './hero/saudation/saudation.component';
import { RouterModule } from '@angular/router';
import { SocialMidiasComponent } from './hero/social-midias/social-midias.component';
import { ButtonComponent } from './hero/button/button.component';
import { AvatarComponent } from './hero/avatar/avatar.component';
import { FooterComponent } from '../../layout/footer/footer.component';
import { ResumeComponent } from './about/resume/resume.component';
import { OptionsWindowComponent } from './experience/options-window/options-window.component';
import { ProjectGalleryComponent } from './projects/project-gallery.component';
import { skills } from './portfolio-data';
import { LanguageService } from '../../core/language/language.service';
import { startHomeAnimations } from './home.animations';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss',
    imports: [
        RouterModule,
        SaudationComponent,
        SocialMidiasComponent,
        ButtonComponent,
        AvatarComponent,
        FooterComponent,
        ResumeComponent,
        OptionsWindowComponent,
        ProjectGalleryComponent,
    ]
})
export class HomeComponent implements OnDestroy {
  readonly texts = inject(LanguageService).texts;
  readonly mySkills = skills;

  private stopAnimations?: () => void;

  constructor(host: ElementRef<HTMLElement>) {
    afterNextRender(() => {
      this.stopAnimations = startHomeAnimations(host.nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.stopAnimations?.();
  }
}
