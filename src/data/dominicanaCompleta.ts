// ============================================
// HISTORIA COMPLETA DE REPÚBLICA DOMINICANA
// ============================================

export interface HistorySection {
  id: string;
  title: string;
  description: string;
  image?: string;
  subsections?: SubSection[];
}

export interface SubSection {
  title: string;
  content: string;
  facts?: string[];
}

// FAUNA DOMINICANA
export const faunaDominicana = {
  title: "Fauna Dominicana",
  description: "La República Dominicana alberga una increíble diversidad de especies animales, muchas de ellas endémicas de La Española.",
  categories: [
    {
      name: "Mamíferos",
      description: "Animales de sangre caliente que amamantan a sus crías",
      species: [
        {
          name: "Jutía (Plagiodontia aedium)",
          scientificName: "Plagiodontia aedium",
          description: "Roedor endémico de La Española, también conocido como 'rata cimarrona'. Es el mamífero endémico más grande del Caribe.",
          habitat: "Bosques húmedos y montañosos",
          status: "En peligro de extinción",
          image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Hispaniolan_Solenodon.jpg/440px-Hispaniolan_Solenodon.jpg"
        },
        {
          name: "Solenodonte (Solenodon paradoxus)",
          scientificName: "Solenodon paradoxus",
          description: "Mamífero venenoso endémico, uno de los pocos mamíferos venenosos del mundo. Vive desde la época de los dinosaurios.",
          habitat: "Bosques tropicales",
          status: "En peligro crítico",
          image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Hispaniolan_Solenodon.jpg/440px-Hispaniolan_Solenodon.jpg"
        },
        {
          name: "Murciélago de La Española",
          scientificName: "Erophylla bombifrons",
          description: "Murciélago endémico que se alimenta de frutas y néctar.",
          habitat: "Cuevas y bosques",
          status: "Preocupación menor"
        }
      ]
    },
    {
      name: "Aves",
      description: "Más de 300 especies de aves, siendo 32 endémicas",
      species: [
        {
          name: "Cigua Palmera (Dulus dominicus)",
          scientificName: "Dulus dominicus",
          description: "Ave nacional de República Dominicana. Es endémica de La Española y vive en palmas.",
          habitat: "Palmas y áreas urbanas",
          status: "Preocupación menor",
          curiosities: ["Es el ave nacional", "Construye nidos comunales", "Se alimenta de frutas"]
        },
        {
          name: "Todus subulatus (Barrancolí)",
          scientificName: "Todus subulatus",
          description: "Pequeña ave de colores brillantes, endémica de La Española.",
          habitat: "Bosques y áreas verdes",
          status: "Preocupación menor"
        },
        {
          name: "Flamenco (Phoenicopterus ruber)",
          scientificName: "Phoenicopterus ruber",
          description: "Ave rosada que habita en el Lago Enriquillo.",
          habitat: "Lagos salados",
          status: "Casi amenazado"
        },
        {
          name: "Carpintero de La Española (Melanerpes striatus)",
          scientificName: "Melanerpes striatus",
          description: "Pájaro carpintero endémico con plumaje negro, blanco y rojo.",
          habitat: "Bosques y áreas arboladas",
          status: "Preocupación menor"
        },
        {
          name: "Pájaro Bobo (Sula leucogaster)",
          scientificName: "Sula leucogaster",
          description: "Ave marina que anida en los cayos cercanos.",
          habitat: "Cayos e islas",
          status: "Preocupación menor"
        }
      ]
    },
    {
      name: "Reptiles",
      description: "Diversidad de reptiles incluyendo lagartos y serpientes",
      species: [
        {
          name: "Ricordi (Cyclura ricordii)",
          scientificName: "Cyclura ricordii",
          description: "Iguana endémica de La Española, en peligro crítico de extinción.",
          habitat: "Bosques secos",
          status: "En peligro crítico"
        },
        {
          name: "Iguana Rinoceronte (Cyclura cornuta)",
          scientificName: "Cyclura cornuta",
          description: "Gran iguana con cuernos en la nariz, endémica.",
          habitat: "Bosques secos costeros",
          status: "En peligro"
        },
        {
          name: "Boa de La Española (Chilabothrus striatus)",
          scientificName: "Chilabothrus striatus",
          description: "Serpiente no venenosa endémica de la isla.",
          habitat: "Bosques",
          status: "Vulnerable"
        },
        {
          name: "Lagarto Verde de Alto Mando (Anolis coelestinus)",
          scientificName: "Anolis coelestinus",
          description: "Lagarto arborícola de color verde brillante.",
          habitat: "Bosques húmedos",
          status: "Preocupación menor"
        }
      ]
    },
    {
      name: "Anfibios",
      description: "Ranas y sapos endémicos",
      species: [
        {
          name: "Rana de Labio Blanco (Eleutherodactylus albipes)",
          scientificName: "Eleutherodactylus albipes",
          description: "Rana endémica de los bosques nublados.",
          habitat: "Bosques húmedos montañosos",
          status: "En peligro crítico"
        },
        {
          name: "Rana Arborícola de La Española (Hylidae)",
          scientificName: "Osteopilus dominicensis",
          description: "Rana verde que vive en árboles.",
          habitat: "Bosques y áreas verdes",
          status: "Preocupación menor"
        }
      ]
    },
    {
      name: "Insectos",
      description: "Miles de especies de insectos",
      species: [
        {
          name: "Mariposa Monarca (Danaus plexippus)",
          scientificName: "Danaus plexippus",
          description: "Mariposa migratoria que visita la isla.",
          habitat: "Jardines y campos",
          status: "En peligro"
        },
        {
          name: "Abeja Melipona",
          scientificName: "Melipona beecheii",
          description: "Abeja sin aguijón nativa, productora de miel.",
          habitat: "Bosques",
          status: "En peligro"
        }
      ]
    },
    {
      name: "Vida Marina",
      description: "Especies que habitan los mares dominicanos",
      species: [
        {
          name: "Manatí Antillano (Trichechus manatus)",
          scientificName: "Trichechus manatus",
          description: "Mamífero acuático herbívoro, también llamado 'vaca marina'.",
          habitat: "Estuarios y bahías",
          status: "En peligro"
        },
        {
          name: "Tortuga Carey (Eretmochelys imbricata)",
          scientificName: "Eretmochelys imbricata",
          description: "Tortuga marina en peligro crítico.",
          habitat: "Arrecifes de coral",
          status: "En peligro crítico"
        },
        {
          name: "Tortuga Verde (Chelonia mydas)",
          scientificName: "Chelonia mydas",
          description: "Tortuga herbívora que visita las costas.",
          habitat: "Pastos marinos",
          status: "En peligro"
        },
        {
          name: "Tiburón Ballena (Rhincodon typus)",
          scientificName: "Rhincodon typus",
          description: "El pez más grande del mundo, visita aguas dominicanas.",
          habitat: "Aguas abiertas",
          status: "En peligro"
        },
        {
          name: "Delfín Nariz de Botella (Tursiops truncatus)",
          scientificName: "Tursiops truncatus",
          description: "Delfín inteligente que habita las costas.",
          habitat: "Aguas costeras",
          status: "Preocupación menor"
        }
      ]
    }
  ]
};

// FLORA DOMINICANA
export const floraDominicana = {
  title: "Flora Dominicana",
  description: "La vegetación dominicana es extremadamente diversa, desde bosques nublados hasta desiertos costeros.",
  categories: [
    {
      name: "Árboles Nacionales",
      description: "Árboles representativos de la República Dominicana",
      species: [
        {
          name: "Caoba (Swietenia mahagoni)",
          scientificName: "Swietenia mahagoni",
          description: "Árbol nacional de República Dominicana. Madera preciosa de color rojizo.",
          uses: ["Mueblería fina", "Construcción de barcos", "Instrumentos musicales"],
          habitat: "Bosques húmedos"
        },
        {
          name: "Pino Dominicano (Pinus occidentalis)",
          scientificName: "Pinus occidentalis",
          description: "Pino endémico de las montañas dominicanas.",
          uses: ["Madera", "Resina", "Sombra"],
          habitat: "Cordillera Central"
        },
        {
          name: "Mango (Mangifera indica)",
          scientificName: "Mangifera indica",
          description: "Árbol frutal introducido pero muy arraigado en la cultura dominicana.",
          uses: ["Fruta", "Sombra", "Madera"],
          habitat: "Todo el país"
        },
        {
          name: "Coco (Cocos nucifera)",
          scientificName: "Cocos nucifera",
          description: "Palma icónica de las playas dominicanas.",
          uses: ["Agua de coco", "Aceite", "Copra", "Hojas para techo"],
          habitat: "Zonas costeras"
        },
        {
          name: "Flamboyán (Delonix regia)",
          scientificName: "Delonix regia",
          description: "Árbol ornamental con flores rojas brillantes.",
          uses: ["Ornamental", "Sombra"],
          habitat: "Áreas urbanas y campos"
        }
      ]
    },
    {
      name: "Flores Típicas",
      description: "Flores representativas del país",
      flowers: [
        {
          name: "Rosa de Bayahibe (Leuenbergeria quisqueyana)",
          scientificName: "Leuenbergeria quisqueyana",
          description: "Flor nacional de República Dominicana. Endémica de la región de Bayahibe.",
          color: "Rosa intenso",
          bloom: "Todo el año"
        },
        {
          name: "Flor de Maga (Thespesia grandiflora)",
          scientificName: "Thespesia grandiflora",
          description: "Flor nacional de Puerto Rico pero muy apreciada en RD.",
          color: "Rojo/Rosa",
          bloom: "Primavera-Verano"
        },
        {
          name: "Buganvilia",
          scientificName: "Bougainvillea",
          description: "Enredadera con brácteas coloridas.",
          colors: ["Morado", "Rosa", "Rojo", "Blanco", "Naranja"],
          bloom: "Todo el año"
        },
        {
          name: "Hibisco (Hibiscus rosa-sinensis)",
          scientificName: "Hibiscus rosa-sinensis",
          description: "Flor tropical de gran tamaño.",
          colors: ["Rojo", "Rosa", "Amarillo", "Naranja"],
          bloom: "Todo el año"
        },
        {
          name: "Frangipani (Plumeria rubra)",
          scientificName: "Plumeria rubra",
          description: "Árbol con flores perfumadas.",
          colors: ["Blanco", "Amarillo", "Rosa"],
          bloom: "Primavera-Verano"
        }
      ]
    },
    {
      name: "Plantas Medicinales",
      description: "Plantas usadas en la medicina tradicional dominicana",
      plants: [
        {
          name: "Albahaca (Ocimum basilicum)",
          uses: ["Digestivos", "Antiinflamatorio", "Relajante"]
        },
        {
          name: "Ruda (Ruta graveolens)",
          uses: ["Dolores menstruales", "Insecticida", "Antiinflamatorio"]
        },
        {
          name: "Moringa (Moringa oleifera)",
          uses: ["Nutricional", "Antioxidante", "Antiinflamatorio"]
        },
        {
          name: "Aloe Vera (Aloe barbadensis)",
          uses: ["Quemaduras", "Hidratante", "Digestivo"]
        },
        {
          name: "Noni (Morinda citrifolia)",
          uses: ["Fortalece el sistema inmunológico", "Antiinflamatorio"]
        }
      ]
    }
  ]
};

// PERSONAJES HISTÓRICOS
export const personajesHistoricos = {
  title: "Personajes Históricos de República Dominicana",
  description: "Hombres y mujeres que forjaron la historia dominicana",
  categories: [
    {
      era: "Fundadores de la Patria",
      people: [
        {
          name: "Juan Pablo Duarte",
          birthDeath: "1813-1876",
          title: "Padre de la Patria",
          description: "Fundador de la sociedad secreta La Trinitaria y principal ideólogo de la independencia dominicana.",
          achievements: [
            "Fundó La Trinitaria en 1838",
            "Ideólogo de la independencia de 1844",
            "Creador del lema 'Dios, Patria y Libertad'",
            "Diseñó la bandera dominicana"
          ],
          quote: "¡Vivir sin Patria es lo mismo que vivir sin honor!"
        },
        {
          name: "Francisco del Rosario Sánchez",
          birthDeath: "1817-1861",
          title: "Padre de la Patria",
          description: "Miembro de La Trinitaria y quien proclamó la independencia el 27 de febrero de 1844.",
          achievements: [
            "Proclamó la independencia en la Puerta del Conde",
            "Miembro fundador de La Trinitaria",
            "Primer presidente de la República"
          ],
          quote: "¡Independencia o muerte!"
        },
        {
          name: "Matías Ramón Mella",
          birthDeath: "1816-1864",
          title: "Padre de la Patria",
          description: "Diseñó el plan de independencia y disparó el trabucazo que inició la lucha.",
          achievements: [
            "Diseñó la estrategia de independencia",
            "Disparó el trabucazo el 27 de febrero",
            "Diseñó el escudo nacional"
          ],
          quote: "¡Que viva la República Dominicana!"
        }
      ]
    },
    {
      era: "Héroes de la Restauración",
      people: [
        {
          name: "Gregorio Luperón",
          birthDeath: "1839-1897",
          title: "Héroe de la Restauración",
          description: "Líder militar que luchó contra la anexión a España y posteriormente fue presidente.",
          achievements: [
            "Líder de la Guerra de Restauración",
            "Presidente de la República (1879-1880)",
            "Reformador educativo"
          ]
        },
        {
          name: "Santiago Rodríguez",
          birthDeath: "1822-1879",
          title: "Héroe de la Restauración",
          description: "Inició la revolución restauradora con el Grito de Capotillo.",
          achievements: [
            "Grito de Capotillo el 16 de agosto de 1863",
            "General de la restauración"
          ]
        },
        {
          name: "Benito Monción",
          birthDeath: "1828-1898",
          title: "Héroe de la Restauración",
          description: "General que luchó en la Guerra de Restauración.",
          achievements: [
            "General de división",
            "Gobernador de Santo Domingo"
          ]
        }
      ]
    },
    {
      era: "Líderes Políticos",
      people: [
        {
          name: "Ulises Francisco Espaillat",
          birthDeath: "1823-1878",
          title: "Presidente y Poeta",
          description: "Presidente de la República y destacado poeta.",
          achievements: ["Presidente en 1876", "Poeta romántico"]
        },
        {
          name: "Eugenio María de Hostos",
          birthDeath: "1839-1903",
          title: "El Ciudadano de América",
          description: "Educador, filósofo y escritor puertorriqueño que vivió en RD.",
          achievements: [
            "Fundó la primera escuela normal en RD",
            "Reformador educativo"
          ]
        },
        {
          name: "Pedro Henríquez Ureña",
          birthDeath: "1884-1946",
          title: "Intelectual",
          description: "Ensayista, filólogo y crítico literario dominicano.",
          achievements: [
            "Gran figura de las letras hispanoamericanas",
            "Investigador del español en América"
          ]
        }
      ]
    },
    {
      era: "Mujeres Destacadas",
      people: [
        {
          name: "María Trinidad Sánchez",
          birthDeath: "1794-1845",
          title: "Heroína de la Independencia",
          description: "Tía de Francisco del Rosario Sánchez, participó en la conspiración independentista.",
          achievements: [
            "Confeccionó la primera bandera dominicana",
            "Espía de La Trinitaria"
          ]
        },
        {
          name: "Concepción Bona",
          birthDeath: "1824-1901",
          title: "Heroína de la Independencia",
          description: "Participó activamente en la lucha independentista.",
          achievements: [
            "Colaboró con La Trinitaria",
            "Patriota de Santiago"
          ]
        },
        {
          name: "Anacaona",
          birthDeath: "¿?-1504",
          title: "Cacique Taína",
          description: "Cacique taína del Maguana, esposa de Caonabo. Famosa por su belleza y sabiduría.",
          achievements: [
            "Gobernó el Maguana",
            "Poetisa taína",
            "Resistencia contra los españoles"
          ]
        }
      ]
    },
    {
      era: "Cultura y Arte",
      people: [
        {
          name: "Juan Luis Guerra",
          birthDeath: "1957-",
          title: "Músico",
          description: "Cantautor dominicano de fama internacional.",
          achievements: [
            "Múltiples Grammy Latinos",
            "Embajador de UNICEF",
            "Músico consciente"
          ]
        },
        {
          name: "Oscar de la Renta",
          birthDeath: "1932-2014",
          title: "Diseñador de Moda",
          description: "Diseñador dominicano de fama mundial.",
          achievements: [
            "Diseñó para primera damas de EE.UU.",
            "Fundación benéfica"
          ]
        },
        {
          name: "Julia Alvarez",
          birthDeath: "1950-",
          title: "Escritora",
          description: "Autora dominico-americana de novelas aclamadas.",
          achievements: [
            "Autora de 'En el tiempo de las mariposas'",
            "Profesora emérita"
          ]
        }
      ]
    }
  ]
};

// CALLES Y AVENIDAS FAMOSAS
export const callesFamosas = {
  title: "Calles y Avenidas de República Dominicana",
  description: "Vías que marcan la historia y el día a día dominicano",
  cities: [
    {
      city: "Santo Domingo",
      streets: [
        {
          name: "Calle El Conde",
          description: "Calle peatonal histórica en la Zona Colonial. Centro comercial tradicional.",
          length: "1.5 km",
          highlights: ["Puerta del Conde", "Parque Colón", "Catedral Primada"]
        },
        {
          name: "Avenida George Washington (Malecón)",
          description: "Paseo marítimo más famoso del país. Lugar de encuentro y recreación.",
          length: "14 km",
          highlights: ["Obelisco Macho", "Plaza de la Bandera", "Monumento a Fray Antón de Montesinos"]
        },
        {
          name: "Avenida 27 de Febrero",
          description: "Una de las avenidas más importantes, conecta el este con el oeste.",
          length: "15 km",
          highlights: ["Plaza de la Bandera", "Centro Olímpico"]
        },
        {
          name: "Avenida Winston Churchill",
          description: "Avenida comercial y financiera de la ciudad.",
          length: "8 km",
          highlights: ["Centros comerciales", "Bancos", "Restaurantes"]
        },
        {
          name: "Avenida Abraham Lincoln",
          description: "Avenida principal del sector empresarial.",
          length: "6 km",
          highlights: ["Torres empresariales", "Embajadas", "Hoteles"]
        }
      ]
    },
    {
      city: "Santiago",
      streets: [
        {
          name: "Calle del Sol",
          description: "Calle comercial más importante de Santiago.",
          length: "3 km",
          highlights: ["Tiendas", "Restaurantes", "Centro histórico"]
        },
        {
          name: "Avenida Las Carreras",
          description: "Principal avenida de la ciudad.",
          length: "10 km",
          highlights: ["Monumento a los Héroes", "Universidades"]
        }
      ]
    },
    {
      city: "Puerto Plata",
      streets: [
        {
          name: "Malecón de Puerto Plata",
          description: "Paseo marítimo con vista al océano Atlántico.",
          length: "5 km",
          highlights: ["Fortaleza San Felipe", "Umbrella Street"]
        }
      ]
    }
  ]
};

// CULTURA Y TRADICIONES
export const culturaTradiciones = {
  title: "Cultura y Tradiciones Dominicanas",
  description: "Las costumbres que definen la identidad dominicana",
  traditions: [
    {
      name: "Carnaval Dominicano",
      description: "Celebración de febrero con comparsas, diablos cojuelos y muñecas de limé.",
      date: "Todo febrero, culminando el primer domingo de marzo",
      location: "Todo el país, especialmente La Vega y Santo Domingo"
    },
    {
      name: "Merengue",
      description: "Género musical y baile nacional de República Dominicana. Patrimonio Cultural Inmaterial de la Humanidad.",
      origin: "Siglo XIX",
      instruments: ["Tambora", "Güira", "Acordeón", "Saxofón"]
    },
    {
      name: "Bachata",
      description: "Género musical romántico originario de los barrios marginales.",
      origin: "Década de 1960",
      characteristics: ["Guitarra requinto", "Bongó", "Güira"]
    },
    {
      name: "Gastronomía",
      description: "Platos típicos dominicanos",
      dishes: [
        { name: "La Bandera", description: "Arroz, habichuelas y carne" },
        { name: "Mangu", description: "Puré de plátano verde" },
        { name: "Sancocho", description: "Sopa de siete carnes" },
        { name: "Mofongo", description: "Plátano frito majado con chicharrón" },
        { name: "Habichuelas con Dulce", description: "Postre de Semana Santa" }
      ]
    },
    {
      name: "Religión Popular",
      description: "Sincrétismo religioso dominicano",
      practices: [
        "Vírgenes (Altagracia, Mercedes, Soco)",
        "Espiritismo",
        "Vudú dominicano (21 Divisiones)"
      ]
    }
  ]
};

// PROVINCIAS Y CIUDADES
export const provinciasCiudades = {
  title: "Provincias y Ciudades de República Dominicana",
  description: "Las 32 provincias y el Distrito Nacional",
  regions: [
    {
      name: "Región Norte (Cibao)",
      provinces: [
        { name: "Santiago", capital: "Santiago de los Caballeros", population: "1.3 millones" },
        { name: "Puerto Plata", capital: "Puerto Plata", population: "330,000" },
        { name: "La Vega", capital: "La Vega", population: "400,000" },
        { name: "San Francisco de Macorís", capital: "San Francisco de Macorís", population: "250,000" },
        { name: "Moca", capital: "Moca", population: "175,000" },
        { name: "Espaillat", capital: "Moca", population: "240,000" },
        { name: "Hermanas Mirabal", capital: "Salcedo", population: "95,000" }
      ]
    },
    {
      name: "Región Sur",
      provinces: [
        { name: "Azua", capital: "Azua de Compostela", population: "300,000" },
        { name: "Barahona", capital: "Santa Cruz de Barahona", population: "230,000" },
        { name: "Pedernales", capital: "Pedernales", population: "35,000" },
        { name: "Independencia", capital: "Jimaní", population: "60,000" },
        { name: "Bahoruco", capital: "Neiba", population: "110,000" }
      ]
    },
    {
      name: "Región Este",
      provinces: [
        { name: "La Romana", capital: "La Romana", population: "280,000" },
        { name: "Higüey", capital: "Salvaleón de Higüey", population: "380,000" },
        { name: "El Seibo", capital: "Santa Cruz de El Seibo", population: "95,000" },
        { name: "La Altagracia", capital: "Salvaleón de Higüey", population: "380,000" },
        { name: "Elías Piña", capital: "Comendador", population: "70,000" }
      ]
    },
    {
      name: "Región Central",
      provinces: [
        { name: "San Cristóbal", capital: "San Cristóbal", population: "650,000" },
        { name: "Monseñor Nouel", capital: "Bonao", population: "200,000" },
        { name: "Sánchez Ramírez", capital: "Cotuí", population: "160,000" },
        { name: "La Vega", capital: "Concepción de La Vega", population: "400,000" },
        { name: "San José de Ocoa", capital: "San José de Ocoa", population: "65,000" }
      ]
    }
  ]
};

// LUGARES TURÍSTICOS
export const lugaresTuristicos = {
  title: "Lugares Turísticos de República Dominicana",
  description: "Destinos que enamoran a visitantes de todo el mundo",
  categories: [
    {
      category: "Playas",
      places: [
        { name: "Bávaro", location: "Punta Cana", description: "Playa de arena blanca y aguas turquesas" },
        { name: "Cayo Levantado", location: "Samana", description: "Isla paradisíaca" },
        { name: "Bahía de las Águilas", location: "Pedernales", description: "Playa virgen de 8 km" },
        { name: "Playa Rincón", location: "Las Galeras", description: "Una de las mejores playas del mundo" },
        { name: "Playa Dorada", location: "Puerto Plata", description: "Playa turística con resorts" }
      ]
    },
    {
      category: "Montañas y Naturaleza",
      places: [
        { name: "Pico Duarte", location: "Cordillera Central", description: "Pico más alto del Caribe (3,087 m)" },
        { name: "Lago Enriquillo", location: "Provincia Independencia", description: "Lago salado más grande del Caribe" },
        { name: "27 Charcos de Damajagua", location: "Puerto Plata", description: "Cascadas naturales" },
        { name: "Valle de la Muerte", location: "Azua", description: "Paisaje desértico único" }
      ]
    },
    {
      category: "Zonas Históricas",
      places: [
        { name: "Zona Colonial", location: "Santo Domingo", description: "Patrimonio de la Humanidad UNESCO" },
        { name: "Alcázar de Colón", location: "Santo Domingo", description: "Palacio virreinal del siglo XVI" },
        { name: "Fortaleza Ozama", location: "Santo Domingo", description: "Fortaleza colonial más antigua de América" },
        { name: "Casa de Campo", location: "La Romana", description: "Resort de lujo con campo de golf" }
      ]
    }
  ]
};

// DATOS CURIOSOS
export const datosCuriosos = {
  title: "Datos Curiosos de República Dominicana",
  facts: [
    "Es el único país de América con una Biblia en su bandera",
    "Tiene la montaña más alta del Caribe: Pico Duarte (3,087 m)",
    "Tiene el lago más grande del Caribe: Lago Enriquillo",
    "La Catedral Primada de América está en Santo Domingo",
    "El primer europeo nacido en América fue en Santo Domingo",
    "El merengue es Patrimonio Cultural Inmaterial de la Humanidad",
    "Tiene el teleférico más largo del Caribe en Puerto Plata",
    "El ámbar dominicano es de los más valorados del mundo",
    "Es el destino turístico más visitado del Caribe",
    "Tiene más de 1,600 km de costa",
    "El sol sale primero en Punta Cana que en el resto del país",
    "Tiene 5 de las 10 mejores playas del mundo según TripAdvisor",
    "El cacao dominicano es considerado de los mejores del mundo",
    "Tiene el parque nacional más grande del Caribe: Jaragua",
    "El río Yaque del Norte es el más largo del país"
  ]
};
