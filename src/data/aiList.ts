export interface AIEntry {
  year: string;
  title: string;
  description: string;
  category: string;
}

export const aiTimeline: AIEntry[] = [
  {
    year: "2013",
    title: "AlexNet & Word2Vec",
    description: "El inicio de la revolución del Deep Learning y la representación de palabras por vectores (Google).",
    category: "Fundamentos"
  },
  {
    year: "2014",
    title: "GANs (Ian Goodfellow)",
    description: "Nacen las Redes Neuronales Antagónicas, permitiendo crear imágenes falsas hiperrealistas.",
    category: "Generación"
  },
  {
    year: "2015",
    title: "OpenAI (Fundación)",
    description: "Nace como una organización sin fines de lucro para 'asegurar que la IA beneficie a la humanidad'.",
    category: "Organización"
  },
  {
    year: "2016",
    title: "AlphaGo (DeepMind)",
    description: "Momento histórico donde una IA vence al campeón mundial de Go.",
    category: "Logros"
  },
  {
    year: "2017",
    title: "'Attention Is All You Need'",
    description: "Google publica el paper de los Transformers, la arquitectura que permite la existencia de ChatGPT.",
    category: "Arquitectura"
  },
  {
    year: "2018",
    title: "GPT-1 y BERT",
    description: "Primeras muestras de lenguaje pre-entrenado a gran escala.",
    category: "LLMs"
  },
  {
    year: "2019",
    title: "GPT-2",
    description: "OpenAI inicialmente se niega a liberarlo por ser 'demasiado peligroso' debido a su capacidad de generar texto coherente.",
    category: "LLMs"
  },
  {
    year: "2020",
    title: "GPT-3",
    description: "El cambio de paradigma; 175 mil millones de parámetros.",
    category: "LLMs"
  },
  {
    year: "2021",
    title: "DALL-E y AlphaFold 2",
    description: "La IA empieza a crear arte y a resolver problemas biológicos complejos (plegamiento de proteínas).",
    category: "Multimodal"
  },
  {
    year: "2022",
    title: "ChatGPT (Noviembre)",
    description: "La explosión masiva. Junto a él: Stable Diffusion, Midjourney y PaLM (Google).",
    category: "LLMs"
  },
  {
    year: "2023",
    title: "GPT-4 y Claude",
    description: "Aparece la competencia real por el 'trono' del razonamiento.",
    category: "LLMs"
  },
  {
    year: "2024",
    title: "Sora y o1",
    description: "OpenAI lanza el modelo de video definitivo (Sora) y el primer modelo con 'pensamiento lento' (o1).",
    category: "Multimodal"
  },
  {
    year: "2025",
    title: "DeepSeek R1 y Gemini 2.0",
    description: "La democratización de modelos de razonamiento ultra baratos y potentes desde China y Google.",
    category: "LLMs"
  },
  {
    year: "2026",
    title: "Agentes Multi-Estructura",
    description: "La IA deja de ser un chat para convertirse en un sistema que 'hace cosas' por ti en el SO.",
    category: "Agentes"
  }
];

export const aiAgents = [
  {
    name: "Perplexity (Comet)",
    description: "No solo busca, sino que razona sobre la búsqueda para darte una respuesta final sin que entres a links.",
    category: "Navegación"
  },
  {
    name: "Genspark",
    description: "Crea 'páginas interactivas' sobre cualquier tema navegando y extrayendo datos en tiempo real.",
    category: "Navegación"
  },
  {
    name: "Fellou.ai",
    description: "Un navegador asistido por IA diseñado para automatizar flujos de trabajo web.",
    category: "Navegación"
  },
  {
    name: "Adept (ACT-1)",
    description: "Uno de los pioneros ocultos; un modelo entrenado específicamente para usar software (Excel, Salesforce, Navegador).",
    category: "Control"
  },
  {
    name: "MultiOn",
    description: "Una extensión/agente que puede comprar vuelos, pedir comida o reservar hoteles navegando por la web como un humano.",
    category: "Navegación"
  },
  {
    name: "Neural Agent",
    description: "Enfocado en la automatización profunda de tareas operativas.",
    category: "Control"
  },
  {
    name: "Claude 'Computer Use'",
    description: "Anthropic lanzó una capacidad donde Claude puede ver tu pantalla, mover el cursor, hacer clic y escribir en cualquier app de tu PC.",
    category: "Control"
  },
  {
    name: "Microsoft Copilot Vision",
    description: "Integrado en Windows, puede 'ver' lo que haces en el PC para ayudarte en tiempo real.",
    category: "Control"
  },
  {
    name: "Devin (Cognition AI)",
    description: "El primer 'Ingeniero de Software' autónomo que tiene su propio entorno de trabajo, terminal y navegador para programar apps completas solo.",
    category: "Desarrollo"
  },
  {
    name: "Open Interpreter",
    description: "Una herramienta de código abierto que permite a una IA ejecutar código Python directamente en tu terminal.",
    category: "Desarrollo"
  }
];

export const aiHiddenGems = [
  {
    name: "Heuristi.ca",
    description: "Una IA para el aprendizaje visual y mapas mentales que ayuda a explorar conceptos profundos.",
    category: "Educación"
  },
  {
    name: "Jan.ai",
    description: "Una alternativa 'oculta' para correr cualquier modelo de forma 100% local y privada en tu PC.",
    category: "Privacidad"
  },
  {
    name: "Phind",
    description: "El motor de búsqueda favorito de los desarrolladores, más rápido y preciso para código que ChatGPT.",
    category: "Desarrollo"
  },
  {
    name: "Poe (de Quora)",
    description: "Aunque popular, muchos no saben que permite crear 'ejércitos de bots' especializados con un solo clic.",
    category: "Productividad"
  },
  {
    name: "Krea.ai",
    description: "Una IA de generación de imagen en tiempo real que es un estándar secreto para diseñadores profesionales.",
    category: "Diseño"
  },
  {
    name: "NotebookLM",
    description: "La IA de Google para analizar documentos personales con un realismo aterrador.",
    category: "Productividad"
  },
  {
    name: "Gamma.app",
    description: "Genera presentaciones web enteras en 30 segundos.",
    category: "Presentaciones"
  },
  {
    name: "Sunno & Udio",
    description: "El estándar de oro para crear música con voz humana.",
    category: "Audio"
  },
  {
    name: "Consensus",
    description: "IA que solo responde basándose en papers científicos revisados por pares.",
    category: "Investigación"
  },
  {
    name: "Humata / ChatPDF",
    description: "Análisis profundo de contratos y documentos técnicos.",
    category: "Documentos"
  }
];

export const aiModels = [
  {
    company: "OpenAI",
    models: "GPT-1 (2018), GPT-2 (2019), GPT-3 (2020), GPT-3.5, GPT-4, GPT-4o, o1 (Reasoning), GPT-5 (2025/26)",
    category: "LLMs"
  },
  {
    company: "Anthropic",
    models: "Claude 1, 2, 2.1, 3 (Haiku, Sonnet, Opus), Claude 3.5, Claude 4",
    category: "LLMs"
  },
  {
    company: "Google",
    models: "PaLM, LaMDA, Gemini (Pro, Ultra, Flash), Gemini 2.0, Gemma (Open Source)",
    category: "LLMs"
  },
  {
    company: "Meta",
    models: "Llama 1, 2, 3, Llama 4 (2026)",
    category: "LLMs"
  },
  {
    company: "Mistral AI",
    models: "Mistral 7B, Mixtral 8x7B, Mistral Large 2, Pixtral",
    category: "LLMs"
  },
  {
    company: "DeepSeek",
    models: "Coder, Chat, DeepSeek-R1 (Razonamiento puro)",
    category: "LLMs"
  },
  {
    company: "xAI (Elon Musk)",
    models: "Grok-1, Grok-1.5, Grok-2, Grok-3 (2026)",
    category: "LLMs"
  }
];

export const aiImageVideo = [
  {
    type: "Imágenes",
    tools: "Midjourney (v1 a v7), DALL-E (1, 2, 3), Stable Diffusion (1.5, XL, 3, Cascade), Adobe Firefly, Flux.1, Leonardo.ai, PlayGround AI, Lexica Art"
  },
  {
    type: "Video",
    tools: "Sora (OpenAI), Veo 3.1 (Google), Kling 2.6, Luma Dream Machine, Runway Gen-1, Gen-2, Gen-3 Alpha, Pika Labs, Hailuo AI (MiniMax), Seedance 1.5 Pro"
  },
  {
    type: "3D y Animación",
    tools: "Luma AI (Genie), Meshy, Spline AI, Rodin, CSM.ai"
  }
];

export const aiDirectories = [
  {
    name: "Futurepedia",
    description: "El directorio más grande (más de 5,000 herramientas catalogadas)."
  },
  {
    name: "AI Agents List",
    description: "Especializado en agentes autónomos."
  },
  {
    name: "Hugging Face",
    description: "El 'GitHub' de la IA donde están los modelos crudos y ocultos."
  },
  {
    name: "There's an AI for That",
    description: "Un buscador que mapea cada tarea humana con una IA."
  }
];
