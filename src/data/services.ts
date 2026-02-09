import { 
  FileText, 
  Presentation, 
  Edit3, 
  BookOpen, 
  FileSpreadsheet,
  Image,
  Sparkles,
  BarChart3,
  Languages,
  ClipboardList,
  Calendar,
  HelpCircle,
  Video,
  Palette,
  Type,
  GraduationCap,
  Camera,
  PlayCircle,
  Mail,
  GitBranch,
  User,
  CheckSquare,
  Newspaper,
  Layers,
  Users,
  FileCode,
  Music,
  Search,
  Briefcase,
  Globe
} from 'lucide-react';

export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  icon: string;
  category: string;
}

export const services: Service[] = [
  {
    id: 1,
    name: "Resúmenes de Tareas/Libros",
    description: "Síntesis claras y concisas de cualquier material académico, destacando los puntos clave para tu estudio.",
    price: 30,
    icon: "FileText",
    category: "Académico"
  },
  {
    id: 2,
    name: "Trabajos Digitales (PPT/Word)",
    description: "Documentos profesionales con formato impecable, diseño moderno y contenido bien estructurado.",
    price: 100,
    icon: "Presentation",
    category: "Documentos"
  },
  {
    id: 3,
    name: "Edición de Textos",
    description: "Corrección ortográfica, gramatical y de estilo para elevar la calidad de tus escritos.",
    price: 30,
    icon: "Edit3",
    category: "Edición"
  },
  {
    id: 4,
    name: "Guías de Estudio",
    description: "Material didáctico personalizado con mapas conceptuales, esquemas y estrategias de aprendizaje.",
    price: 50,
    icon: "BookOpen",
    category: "Académico"
  },
  {
    id: 5,
    name: "Hojas de Ejercicios",
    description: "Práctica personalizada con ejercicios adaptados a tu nivel y objetivos de aprendizaje.",
    price: 60,
    icon: "FileSpreadsheet",
    category: "Académico"
  },
  {
    id: 6,
    name: "Diseños de Portadas",
    description: "Portadas creativas y profesionales para trabajos, tesis, libros y presentaciones.",
    price: 70,
    icon: "Image",
    category: "Diseño"
  },
  {
    id: 7,
    name: "Presentaciones Animadas",
    description: "PowerPoints dinámicos con animaciones, transiciones y elementos visuales impactantes.",
    price: 139,
    icon: "Sparkles",
    category: "Presentaciones"
  },
  {
    id: 8,
    name: "Tablas/Gráficos Educativos",
    description: "Visualización de datos profesional con gráficos, diagramas y tablas interactivas.",
    price: 90,
    icon: "BarChart3",
    category: "Diseño"
  },
  {
    id: 9,
    name: "Traducciones Simples",
    description: "Traducción precisa de textos entre español, inglés y otros idiomas principales.",
    price: 40,
    icon: "Languages",
    category: "Idiomas"
  },
  {
    id: 10,
    name: "Organización de Notas",
    description: "Sistema de organización eficiente para tus apuntes, facilitando el repaso y estudio.",
    price: 79,
    icon: "ClipboardList",
    category: "Organización"
  },
  {
    id: 11,
    name: "Cronogramas Escolares",
    description: "Planificación académica detallada con fechas importantes, exámenes y entregas.",
    price: 129,
    icon: "Calendar",
    category: "Planificación"
  },
  {
    id: 12,
    name: "Cuestionarios Digitales",
    description: "Tests interactivos con retroalimentación inmediata para evaluar tu conocimiento.",
    price: 50,
    icon: "HelpCircle",
    category: "Evaluación"
  },
  {
    id: 13,
    name: "Resúmenes de Videos",
    description: "Síntesis de contenido audiovisual en formato escrito con los puntos más relevantes.",
    price: 45,
    icon: "Video",
    category: "Académico"
  },
  {
    id: 14,
    name: "Logotipos Simples",
    description: "Diseño de identidad visual básica para proyectos personales o pequeños negocios.",
    price: 100,
    icon: "Palette",
    category: "Diseño"
  },
  {
    id: 15,
    name: "Imágenes Personalizadas",
    description: "Creación de gráficos, ilustraciones y visuales adaptados a tus necesidades específicas.",
    price: 110,
    icon: "Image",
    category: "Diseño"
  },
  {
    id: 16,
    name: "Plantillas de Ensayos",
    description: "Estructuras profesionales para redactar ensayos académicos con formato correcto.",
    price: 80,
    icon: "Type",
    category: "Académico"
  },
  {
    id: 17,
    name: "Simulaciones de Exámenes",
    description: "Pruebas de práctica que replican el formato y dificultad de exámenes reales.",
    price: 75,
    icon: "GraduationCap",
    category: "Evaluación"
  },
  {
    id: 18,
    name: "Edición de Fotos",
    description: "Retoque profesional, ajuste de color, eliminación de fondo y mejoras visuales.",
    price: 60,
    icon: "Camera",
    category: "Edición"
  },
  {
    id: 19,
    name: "Tutoriales Cortos",
    description: "Guías paso a paso en formato escrito o video para aprender cualquier tema rápidamente.",
    price: 40,
    icon: "PlayCircle",
    category: "Educación"
  },
  {
    id: 20,
    name: "Invitaciones Digitales",
    description: "Tarjetas elegantes para eventos, celebraciones y ocasiones especiales.",
    price: 100,
    icon: "Mail",
    category: "Diseño"
  },
  {
    id: 21,
    name: "Diagramas/Flujogramas",
    description: "Representación visual de procesos, algoritmos y sistemas de forma clara y profesional.",
    price: 100,
    icon: "GitBranch",
    category: "Diseño"
  },
  {
    id: 22,
    name: "Currículums Simples",
    description: "CVs profesionales y atractivos que destacan tus habilidades y experiencia.",
    price: 75,
    icon: "User",
    category: "Profesional"
  },
  {
    id: 23,
    name: "Listas de Chequeo",
    description: "Herramientas de organización para tareas, proyectos y seguimiento de objetivos.",
    price: 30,
    icon: "CheckSquare",
    category: "Organización"
  },
  {
    id: 24,
    name: "Resúmenes de Noticias",
    description: "Compilación de información actualizada sobre temas de interés en formato resumido.",
    price: 60,
    icon: "Newspaper",
    category: "Información"
  },
  {
    id: 25,
    name: "Flashcards Digitales",
    description: "Tarjetas de estudio interactivas para memorización efectiva de cualquier tema.",
    price: 100,
    icon: "Layers",
    category: "Académico"
  },
  {
    id: 26,
    name: "Encuestas Grupales",
    description: "Formularios profesionales para recopilar opiniones, datos y feedback.",
    price: 50,
    icon: "Users",
    category: "Herramientas"
  },
  {
    id: 27,
    name: "Código de Programación",
    description: "Scripts, funciones y soluciones de código en diversos lenguajes de programación.",
    price: 150,
    icon: "FileCode",
    category: "Tecnología"
  },
  {
    id: 28,
    name: "Producción Musical Básica",
    description: "Creación de jingles, fondos musicales y edición de audio simple.",
    price: 200,
    icon: "Music",
    category: "Creativo"
  },
  {
    id: 29,
    name: "Investigación Web",
    description: "Búsqueda y recopilación de información específica de fuentes confiables.",
    price: 85,
    icon: "Search",
    category: "Investigación"
  },
  {
    id: 30,
    name: "Propuestas de Negocio",
    description: "Documentos ejecutivos para presentar ideas, proyectos y planes de negocio.",
    price: 180,
    icon: "Briefcase",
    category: "Profesional"
  }
];

export const getIconComponent = (iconName: string) => {
  const icons: Record<string, React.ElementType> = {
    FileText,
    Presentation,
    Edit3,
    BookOpen,
    FileSpreadsheet,
    Image,
    Sparkles,
    BarChart3,
    Languages,
    ClipboardList,
    Calendar,
    HelpCircle,
    Video,
    Palette,
    Type,
    GraduationCap,
    Camera,
    PlayCircle,
    Mail,
    GitBranch,
    User,
    CheckSquare,
    Newspaper,
    Layers,
    Users,
    FileCode,
    Music,
    Search,
    Briefcase,
    Globe
  };
  return icons[iconName] || FileText;
};
