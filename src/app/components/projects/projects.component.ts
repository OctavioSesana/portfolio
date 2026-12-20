import { Component } from '@angular/core';
import { TechComponent } from '../tech/tech.component';
import { FEATURED, PROJECTS } from '../../data/project.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [TechComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  featured = FEATURED;
  projects = PROJECTS;
  total = PROJECTS.length + 1;
}
