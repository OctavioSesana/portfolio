export interface Project {
  slug: string;
  title: string;
  /** Subtítulo corto que acompaña al título (ej. "Conductor Designado"). */
  subtitle?: string;
  /** Tipo de proyecto, se muestra como etiqueta (ej. "App móvil + web"). */
  category: string;
  /** Una línea para las tarjetas chicas del inicio. */
  short: string;
  /** Descripción completa para la sección Proyectos. */
  summary: string;
  /** Puntos destacados (opcional). */
  highlights?: string[];
  role: string;
  tags: string[];
  image: string;
  /** Alineación de la captura dentro de la tarjeta (CSS object-position). */
  imagePosition?: string;
  demoUrl?: string;
  codeUrl?: string;
  /** Proyecto privado o en curso: muestra una nota en vez de links. */
  note?: string;
  isNew?: boolean;
}
