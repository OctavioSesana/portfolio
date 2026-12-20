import { Component } from '@angular/core';
import { LogoComponent } from '../logo/logo.component';
import { TechComponent } from '../tech/tech.component';
import { FEATURED, PROJECTS } from '../../data/project.data';
import { STACK } from '../../data/profile.data';

/** Inicio: grilla tipo bento con presentación, stack, destacado y proyectos. */
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [LogoComponent, TechComponent],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  stack = STACK;
  featured = FEATURED;
  recent = PROJECTS.slice(0, 3);
}
