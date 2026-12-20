import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PROFILE } from '../../data/profile.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  profile = PROFILE;
  formData = { name: '', email: '', message: '' };

  contactItems = [
    { icon: 'fas fa-envelope', label: 'Email', value: PROFILE.email, href: 'mailto:' + PROFILE.email },
    { icon: 'fab fa-linkedin', label: 'LinkedIn', value: 'octavio-sesana', href: PROFILE.linkedin },
    { icon: 'fab fa-github', label: 'GitHub', value: 'OctavioSesana', href: PROFILE.github },
    { icon: 'fas fa-location-dot', label: 'Ubicación', value: PROFILE.location, href: '' },
  ];

  submitForm() {
    const subject = `Contacto de ${this.formData.name}`;
    const body = `Nombre: ${this.formData.name}\nEmail: ${this.formData.email}\n\nMensaje:\n${this.formData.message}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}
