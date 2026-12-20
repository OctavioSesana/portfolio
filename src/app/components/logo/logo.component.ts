import { Component, Input } from '@angular/core';

/** Monograma "OS": la O en blanco y la S en violeta. */
@Component({
  selector: 'app-logo',
  standalone: true,
  template: `
    <svg [attr.width]="size" [attr.height]="size * 0.75" viewBox="8 14 48 36" role="img" aria-label="OS">
      <path fill="currentColor" fill-rule="evenodd"
        d="M10 22a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6zm8 2v16h8V24z" />
      <path fill="#8b5cf6"
        d="M42 16h12v8H44v4h4a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H36v-8h10v-4h-4a6 6 0 0 1-6-6v-8a6 6 0 0 1 6-6z" />
    </svg>
  `,
  styles: [':host { display: inline-flex; color: #fff; } svg { display: block; }'],
})
export class LogoComponent {
  @Input() size = 40;
}
