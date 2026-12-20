import { Component, HostListener, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { LogoComponent } from '../logo/logo.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [LogoComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  isScrolled = false;
  menuOpen = false;
  activeSection = 'inicio';

  links = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'about', label: 'Sobre mí' },
    { id: 'portfolio', label: 'Proyectos' },
    { id: 'contact', label: 'Contacto' },
  ];

  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (this.isBrowser) this.updateActiveSection();
  }

  @HostListener('window:scroll')
  onScroll() {
    if (!this.isBrowser) return;
    this.isScrolled = window.scrollY > 12;
    this.updateActiveSection();
  }

  updateActiveSection() {
    const offset = 160;
    const nearBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
    if (nearBottom) { this.activeSection = 'contact'; return; }
    for (let i = this.links.length - 1; i >= 0; i--) {
      const el = document.getElementById(this.links[i].id);
      if (el && window.scrollY >= el.offsetTop - offset) {
        this.activeSection = this.links[i].id;
        return;
      }
    }
    this.activeSection = 'inicio';
  }

  toggleMenu() { this.menuOpen = !this.menuOpen; }
  closeMenu() { this.menuOpen = false; }
}
