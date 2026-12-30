import { afterNextRender, ElementRef, Component, OnDestroy, OnInit } from '@angular/core';
import { SaudationComponent } from './hero/saudation/saudation.component';
import { RouterModule } from '@angular/router';
import { SocialMidiasComponent } from './hero/social-midias/social-midias.component';
import { ButtonComponent } from './hero/button/button.component';
import { AvatarComponent } from './hero/avatar/avatar.component';
import { FooterComponent } from '../../layout/footer/footer.component';
import { ResumeComponent } from './about/resume/resume.component';
import { OptionsWindowComponent } from './experience/options-window/options-window.component';
import { ProjectGalleryComponent } from './projects/project-gallery.component';
import { DataService } from '../../services/data/data.service';
import { Subscription } from 'rxjs';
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
export class HomeComponent implements OnInit, OnDestroy {
  texts: any;
  mySkills!: DataService['mySkills'];
  private subscription: Subscription = new Subscription();

  private stopAnimations?: () => void;

  constructor(private dataService: DataService, host: ElementRef<HTMLElement>) {
    afterNextRender(() => {
      this.stopAnimations = startHomeAnimations(host.nativeElement);
    });
  }

  ngOnInit(): void {
    this.mySkills = this.dataService.mySkills;
    this.subscription = this.dataService.texts$.subscribe(texts => {
      this.texts = texts;
    });
  }
  ngOnDestroy(): void {
    this.stopAnimations?.();
    this.subscription.unsubscribe();
  }
}
