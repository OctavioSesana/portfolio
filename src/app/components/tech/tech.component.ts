import { Component, Input } from '@angular/core';
import { TECH_ICONS } from '../../data/profile.data';

/** Chip de tecnología con su ícono (si hay uno). */
@Component({
  selector: 'app-tech',
  standalone: true,
  template: `<span class="chip">@if (icon) {<i [class]="icon" aria-hidden="true"></i>}{{ name }}</span>`,
  styles: [':host { display: contents; }'],
})
export class TechComponent {
  @Input({ required: true }) name = '';
  get icon(): string | undefined { return TECH_ICONS[this.name]; }
}
