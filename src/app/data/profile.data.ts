/** Datos personales y de contacto que usan varias secciones. */
export const PROFILE = {
  name: 'Octavio Sesana',
  email: 'octasesana@gmail.com',
  location: 'Rosario, Argentina',
  github: 'https://github.com/OctavioSesana',
  linkedin: 'https://www.linkedin.com/in/octavio-sesana-0a1918236/',
};

/** Tecnologías del bloque "Mi Stack Tecnológico" (clases de devicon). */
export const STACK = [
  { name: 'Angular', icon: 'devicon-angularjs-plain colored' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
  { name: 'Python', icon: 'devicon-python-plain colored' },
  { name: 'C#', icon: 'devicon-csharp-plain colored' },
  { name: '.NET', icon: 'devicon-dot-net-plain colored' },
  { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
  { name: 'SQL Server', icon: 'devicon-microsoftsqlserver-plain colored' },
];

/** Ícono de devicon para cada etiqueta de tecnología (si existe). */
export const TECH_ICONS: Record<string, string> = {
  Angular: 'devicon-angularjs-plain colored',
  React: 'devicon-react-original colored',
  TypeScript: 'devicon-typescript-plain colored',
  JavaScript: 'devicon-javascript-plain colored',
  'Node.js': 'devicon-nodejs-plain colored',
  Express: 'devicon-express-original dev-mono',
  Python: 'devicon-python-plain colored',
  'C#': 'devicon-csharp-plain colored',
  '.NET': 'devicon-dot-net-plain colored',
  MySQL: 'devicon-mysql-plain colored',
  PostgreSQL: 'devicon-postgresql-plain colored',
  'SQL Server': 'devicon-microsoftsqlserver-plain colored',
  SQLite: 'devicon-sqlite-plain colored',
  Firebase: 'devicon-firebase-plain colored',
  Vite: 'devicon-vitejs-plain colored',
  Docker: 'devicon-docker-plain colored',
  'Socket.io': 'devicon-socketio-original dev-mono',
  Capacitor: 'devicon-android-plain colored',
  'Entity Framework': 'devicon-dot-net-plain colored',
  Figma: 'devicon-figma-plain colored',
  Telegram: 'fab fa-telegram tg',
  Git: 'devicon-git-plain colored',
};
