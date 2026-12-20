import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  profile = PROFILE;

  stats = [
    { number: '3+', label: 'Años', sub: 'de experiencia' },
    { number: '10+', label: 'Proyectos', sub: 'completados' },
    { number: '5+', label: 'Tecnologías', sub: 'dominadas' },
    { number: '100%', label: 'Dedicación', sub: 'en cada proyecto' },
  ];

  skills = [
    { icon: 'fa-code', title: 'Frontend', tags: ['Angular', 'React', 'TypeScript', 'HTML / CSS', 'SCSS'] },
    { icon: 'fa-server', title: 'Backend', tags: ['Node.js', 'Express', 'C#', '.NET', 'Python', 'Socket.io'] },
    { icon: 'fa-database', title: 'Bases de datos', tags: ['MySQL', 'PostgreSQL', 'SQL Server', 'SQLite', 'Firebase'] },
    { icon: 'fa-mobile-screen', title: 'Mobile & DevOps', tags: ['Capacitor', 'PWA', 'Docker', 'Git', 'Vite'] },
    { icon: 'fa-pen-ruler', title: 'Diseño & Prototipado', tags: ['Figma', 'Axure RP', 'UI / UX', 'Wireframing'] },
  ];

  timeline = [
    { icon: 'fa-briefcase', title: 'Cargill', sub: 'Order Management, Automation & Data', tag: 'Experiencia' },
    { icon: 'fa-laptop-code', title: 'Desarrollador Full Stack', sub: 'Proyectos propios y freelance: web, mobile y APIs', tag: 'Proyectos' },
    { icon: 'fa-graduation-cap', title: 'Ingeniería en Sistemas', sub: 'Estudiante avanzado', tag: 'Formación' },
  ];

  personalInfo = [
    { label: 'Nombre completo', value: PROFILE.name },
    { label: 'Email', value: PROFILE.email },
    { label: 'Ubicación', value: PROFILE.location },
    { label: 'Disponibilidad', value: 'Disponible para proyectos' },
  ];
}
