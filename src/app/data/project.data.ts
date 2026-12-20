import { Project } from '../models/project.interface';

/** Proyecto destacado del inicio y de la sección Proyectos. */
export const FEATURED: Project = {
  slug: 'financeai',
  title: 'FinanceAI',
  category: 'App móvil + web',
  short: 'App de finanzas personales: anotás gastos chateando o por voz y te avisa antes de cada vencimiento.',
  summary:
    'App de finanzas personales instalable en la web (PWA) y en Android. Anotás un gasto escribiendo o dictando «6000 super» y un intérprete de lenguaje natural lo categoriza al instante, incluso sin conexión. Se sincroniza en tiempo real con un bot de Telegram y muestra el disponible del mes, gastos por categoría, vencimientos y cuentas.',
  highlights: [
    'Chat y dictado por voz con intérprete propio («6 lucas», «ayer», «quince mil»)',
    'Sincronización en tiempo real con un bot de Telegram',
    'Vencimientos con notificaciones push y botón «Ya pagué»',
    'Login con Google y email, datos aislados por usuario',
  ],
  role: 'Diseño y desarrollo completo',
  tags: ['JavaScript', 'Firebase', 'Capacitor', 'Vite', 'Telegram'],
  image: 'assets/images/financeai.webp',
  note: 'App personal en uso: datos privados',
  isNew: true,
};

/** Resto de los proyectos, en el orden en que aparecen. */
export const PROJECTS: Project[] = [
  {
    slug: 'wanakin',
    title: 'Wanakin',
    subtitle: 'Tienda Web',
    category: 'E-commerce',
    short: 'Tienda de indumentaria con panel de administración y pedidos por WhatsApp.',
    summary:
      'Tienda online de indumentaria con catálogo filtrable por talle, color y precio, probador virtual sobre un maniquí, carrito e ingreso con código por email. Los pedidos se coordinan por WhatsApp con reserva automática de stock, y un panel de administración permite cargar productos y fotos, confirmar cobros y despachar envíos.',
    highlights: [
      'Probador virtual: combinás prendas sobre un maniquí 2D',
      'Reserva de stock con vencimiento y descuento al confirmar el pago',
      'Emails transaccionales y confirmación de entrega por link',
    ],
    role: 'Full stack',
    tags: ['Node.js', 'Express', 'SQLite', 'JavaScript'],
    image: 'assets/images/wanakin.jpg',
    imagePosition: 'center 30%',
    isNew: true,
  },
  {
    slug: 'yoborracho',
    title: 'YoBorracho',
    subtitle: 'Conductor Designado',
    category: 'Movilidad · Tiempo real',
    short: 'Plataforma para encontrar conductores designados que te llevan en tu propio auto.',
    summary:
      'Plataforma que conecta usuarios con conductores designados que los llevan a casa en su propio auto. Tracking en vivo por WebSockets, geolocalización y rutas con Google Maps, precio fijo por viaje y autenticación con JWT.',
    role: 'Full stack',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Socket.io', 'Docker'],
    image: 'assets/images/yoborracho.png',
    demoUrl: 'https://yoborracho-api-frontend.onrender.com',
    codeUrl: 'https://github.com/OctavioSesana/yoborracho-api',
  },
  {
    slug: 'mis-canchas',
    title: 'Mis Canchas',
    category: 'Reservas',
    short: 'Reservá canchas de fútbol de forma rápida y sencilla.',
    summary:
      'Plataforma web para reservar canchas de fútbol. Incluye login de usuarios, gestión de reservas, ABM de canchas y control de estados.',
    role: 'Full stack',
    tags: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MySQL'],
    image: 'assets/images/mis-canchas.png',
    demoUrl: 'https://frontend01-mis-canchas.vercel.app/',
    codeUrl: 'https://github.com/OctavioSesana/Backend01-MisCanchas',
  },
  {
    slug: 'fintrack',
    title: 'FinTrack',
    category: 'Finanzas personales',
    short: 'Gestor web de ingresos, gastos y balances por usuario.',
    summary:
      'Aplicación web para registrar ingresos y gastos, visualizar balances y analizar transacciones por usuario autenticado. Incluye autenticación, manejo de sesiones y un dashboard dinámico con métricas financieras.',
    role: 'Full stack',
    tags: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MySQL'],
    image: 'assets/images/fin-track.png',
    demoUrl: 'https://finance-tracker-1ufhvtjwr-octavios-projects-0e658b85.vercel.app/login',
    codeUrl: 'https://github.com/OctavioSesana/finance-tracker',
  },
  {
    slug: 'footballgo',
    title: 'FootballGo',
    subtitle: 'API REST',
    category: 'Sistema de gestión',
    short: 'Gestión de empleados, equipos y partidos de fútbol.',
    summary:
      'Sistema de gestión de empleados, equipos y partidos desarrollado en C# con arquitectura multicapa y persistencia de datos con Entity Framework y SQL Server.',
    role: 'Full stack',
    tags: ['C#', '.NET', 'Entity Framework', 'SQL Server'],
    image: 'assets/images/footballGo.png',
    imagePosition: 'left top',
    codeUrl: 'https://github.com/OctavioSesana/TPI---FootballGo',
  },
];
