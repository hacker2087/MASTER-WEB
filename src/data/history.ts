export interface HistoryEvent {
  year: string;
  title: string;
  description: string;
  category: 'precolombina' | 'colonial' | 'independencia' | 'restauracion' | 'moderna' | 'actualidad' | 'futuro';
}

export const historyEvents: HistoryEvent[] = [
  {
    year: "Pre-1492",
    title: "Era Taína",
    description: "Los Taínos, pueblo originario de la isla La Española, vivían en armonía con la naturaleza. Desarrollaron una cultura avanzada con sistemas de gobierno, agricultura, arte y espiritualidad. Sus cacicazgos estaban organizados bajo el liderazgo de caciques como Anacaona y Caonabo.",
    category: "precolombina"
  },
  {
    year: "1492",
    title: "Llegada de Colón",
    description: "El 12 de octubre de 1492, Cristóbal Colón llega a la isla, marcando el inicio del contacto entre Europa y América. El primer asentamiento español, La Navidad, fue establecido poco después en la costa norte.",
    category: "colonial"
  },
  {
    year: "1496",
    title: "Fundación de Santo Domingo",
    description: "Bartolomé Colón funda la Nueva Isabela, posteriormente llamada Santo Domingo, la primera ciudad europea permanente en América. Se convierte en el centro administrativo y cultural del Nuevo Mundo.",
    category: "colonial"
  },
  {
    year: "1511",
    title: "Primera Catedral y Universidad",
    description: "Se inicia la construcción de la Catedral Primada de América y posteriormente la Universidad Santo Tomás de Aquino, la primera universidad del continente americano.",
    category: "colonial"
  },
  {
    year: "1697",
    title: "Tratado de Ryswick",
    description: "España cede la parte occidental de la isla a Francia, creando la división territorial que persiste hasta hoy entre República Dominicana y Haití.",
    category: "colonial"
  },
  {
    year: "1801",
    title: "Invasión de Toussaint Louverture",
    description: "Las fuerzas revolucionarias haitianas invaden la parte española, marcando el inicio de décadas de conflictos y tensiones entre ambas partes de la isla.",
    category: "colonial"
  },
  {
    year: "1821",
    title: "Independencia de España (Efímera)",
    description: "José Núñez de Cáceres declara la independencia como República del Haití Español, pero el país es anexado por Haití pocos meses después.",
    category: "independencia"
  },
  {
    year: "1844",
    title: "Independencia Nacional",
    description: "El 27 de febrero de 1844, la Trinitaria liderada por Juan Pablo Duarte, Francisco del Rosario Sánchez y Matías Ramón Mella proclama la independencia definitiva. ¡Dios, Patria y Libertad! se convierte en el grito de libertad.",
    category: "independencia"
  },
  {
    year: "1861-1865",
    title: "Anexión a España y Guerra de Restauración",
    description: "Pedro Santana anexa el país a España, desencadenando la Guerra de Restauración. Héroes como Gregorio Luperón y Santiago Rodríguez luchan por la independencia, culminando con la victoria en 1865.",
    category: "restauracion"
  },
  {
    year: "1916-1924",
    title: "Primera Ocupación Estadounidense",
    description: "Las fuerzas militares de Estados Unidos ocupan la República Dominicana, generando resistencia armada liderada por caudillos como Desiderio Arias.",
    category: "moderna"
  },
  {
    year: "1930-1961",
    title: "Era de Trujillo",
    description: "Rafael Leónidas Trujillo gobierna con mano de hierro durante 31 años. Su dictadura se caracteriza por el autoritarismo, el culto a la personalidad y violaciones sistemáticas de derechos humanos.",
    category: "moderna"
  },
  {
    year: "1961",
    title: "Fin de la Dictadura",
    description: "El 30 de mayo de 1961, un grupo de conspiradores asesina a Trujillo, poniendo fin a una de las dictaduras más largas y sangrientas de América Latina.",
    category: "moderna"
  },
  {
    year: "1963",
    title: "Democracia Interrumpida",
    description: "Juan Bosch es elegido democráticamente, pero un golpe de estado militar lo derroca siete meses después, desencadenando una crisis política.",
    category: "moderna"
  },
  {
    year: "1965",
    title: "Guerra Civil y Segunda Intervención",
    description: "Levantamiento constitucionalista encabezado por Francisco Alberto Caamaño. Estados Unidos interviene militarmente para 'evitar el comunismo', en lo que se conoce como Operación Power Pack.",
    category: "moderna"
  },
  {
    year: "1966-1978",
    title: "Era de Balaguer",
    description: "Joaquín Balaguer asume la presidencia, iniciando un período de estabilidad política pero con autoritarismo moderado y desarrollo económico desigual.",
    category: "moderna"
  },
  {
    year: "1978",
    title: "Transición Democrática",
    description: "Antonio Guzmán Fernández gana las elecciones, marcando el inicio de la democracia moderna dominicana con transiciones pacíficas de poder.",
    category: "moderna"
  },
  {
    year: "1996-2000",
    title: "Modernización y Crecimiento",
    description: "Leonel Fernández inicia su primer mandato con enfoque en la modernización tecnológica, turismo y zonas francas, generando crecimiento económico significativo.",
    category: "actualidad"
  },
  {
    year: "2012-2020",
    title: "Desarrollo Sostenible",
    description: "Danilo Medina impulsa políticas sociales, educación de calidad y desarrollo turístico. El país experimenta crecimiento económico constante.",
    category: "actualidad"
  },
  {
    year: "2020-2024",
    title: "Resiliencia y Transformación",
    description: "Luis Abinader asume la presidencia enfrentando la pandemia COVID-19. Se implementan reformas anticorrupción y se fortalece el sector turístico.",
    category: "actualidad"
  },
  {
    year: "2024",
    title: "Consolidación Democrática",
    description: "El país continúa su desarrollo como una de las economías más dinámicas del Caribe, con crecimiento en tecnología, turismo y servicios.",
    category: "actualidad"
  },
  {
    year: "2025",
    title: "Hub Tecnológico del Caribe",
    description: "República Dominicana se consolida como centro tecnológico regional, con parques tecnológicos, startups emergentes y educación STEM de vanguardia.",
    category: "futuro"
  },
  {
    year: "2026",
    title: "Visión 2026",
    description: "El país proyecta un futuro de innovación, sostenibilidad ambiental y prosperidad compartida. La diáspora dominicana conecta con la patria a través de la tecnología, fortaleciendo la identidad cultural en la era digital.",
    category: "futuro"
  }
];

export const categoryColors: Record<string, { bg: string; border: string; text: string }> = {
  precolombina: { bg: "bg-amber-100", border: "border-amber-500", text: "text-amber-700" },
  colonial: { bg: "bg-stone-100", border: "border-stone-500", text: "text-stone-700" },
  independencia: { bg: "bg-blue-100", border: "border-blue-600", text: "text-blue-700" },
  restauracion: { bg: "bg-red-100", border: "border-red-600", text: "text-red-700" },
  moderna: { bg: "bg-slate-100", border: "border-slate-500", text: "text-slate-700" },
  actualidad: { bg: "bg-emerald-100", border: "border-emerald-500", text: "text-emerald-700" },
  futuro: { bg: "bg-sky-100", border: "border-sky-500", text: "text-sky-700" }
};

export const categoryLabels: Record<string, string> = {
  precolombina: "Época Precolombina",
  colonial: "Época Colonial",
  independencia: "Independencia",
  restauracion: "Restauración",
  moderna: "Época Moderna",
  actualidad: "Era Contemporánea",
  futuro: "Proyección Futura"
};
