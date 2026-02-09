import { useMemo, useState } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';
import { services } from '@/data/services';

export function AssistantOneChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<'es' | 'en' | 'fr' | 'pt'>('es');

  const serviceI18n: Record<
    'en' | 'fr' | 'pt',
    Record<number, { name: string; description: string; category: string }>
  > = {
    en: {
      1: { name: 'Task/Book Summaries', description: 'Clear, concise summaries of academic material highlighting key points.', category: 'Academic' },
      2: { name: 'Digital Works (PPT/Word)', description: 'Professional documents with clean formatting, modern design and solid structure.', category: 'Documents' },
      3: { name: 'Text Editing', description: 'Spelling, grammar and style editing to improve writing quality.', category: 'Editing' },
      4: { name: 'Study Guides', description: 'Custom study material with concept maps, outlines and learning strategies.', category: 'Academic' },
      5: { name: 'Exercise Sheets', description: 'Practice exercises tailored to your level and learning goals.', category: 'Academic' },
      6: { name: 'Cover Designs', description: 'Creative, professional covers for projects, theses, books and presentations.', category: 'Design' },
      7: { name: 'Animated Presentations', description: 'Dynamic PowerPoints with animations, transitions and impactful visuals.', category: 'Presentations' },
      8: { name: 'Educational Tables/Charts', description: 'Professional data visualization with charts, diagrams and tables.', category: 'Design' },
      9: { name: 'Simple Translations', description: 'Accurate translation between Spanish, English and other major languages.', category: 'Languages' },
      10: { name: 'Note Organization', description: 'Efficient note organization system to improve review and study.', category: 'Organization' },
      11: { name: 'School Schedules', description: 'Academic planning with important dates, exams and deadlines.', category: 'Planning' },
      12: { name: 'Digital Quizzes', description: 'Interactive tests with immediate feedback.', category: 'Assessment' },
      13: { name: 'Video Summaries', description: 'Written summaries of audiovisual content with key points.', category: 'Academic' },
      14: { name: 'Simple Logos', description: 'Basic visual identity design for personal or small business projects.', category: 'Design' },
      15: { name: 'Custom Images', description: 'Graphics, illustrations and visuals adapted to your needs.', category: 'Design' },
      16: { name: 'Essay Templates', description: 'Professional structures for academic essays with correct format.', category: 'Academic' },
      17: { name: 'Exam Simulations', description: 'Practice tests that mirror real exam format and difficulty.', category: 'Assessment' },
      18: { name: 'Photo Editing', description: 'Professional retouching, color correction, background removal and visual improvements.', category: 'Editing' },
      19: { name: 'Short Tutorials', description: 'Step-by-step guides in text or video to learn quickly.', category: 'Education' },
      20: { name: 'Digital Invitations', description: 'Elegant cards for events, celebrations and special occasions.', category: 'Design' },
      21: { name: 'Diagrams/Flowcharts', description: 'Visual representation of processes, algorithms and systems.', category: 'Design' },
      22: { name: 'Simple Resumes', description: 'Professional CVs that highlight skills and experience.', category: 'Professional' },
      23: { name: 'Checklists', description: 'Organization tools for tasks, projects and goals tracking.', category: 'Organization' },
      24: { name: 'News Summaries', description: 'Up-to-date information compiled into concise summaries.', category: 'Information' },
      25: { name: 'Digital Flashcards', description: 'Interactive study cards for effective memorization.', category: 'Academic' },
      26: { name: 'Group Surveys', description: 'Professional forms to collect opinions, data and feedback.', category: 'Tools' },
      27: { name: 'Programming Code', description: 'Scripts, functions and coding solutions in various languages.', category: 'Technology' },
      28: { name: 'Basic Music Production', description: 'Creation of jingles, background music and simple audio editing.', category: 'Creative' },
      29: { name: 'Web Research', description: 'Search and collection of specific information from reliable sources.', category: 'Research' },
      30: { name: 'Business Proposals', description: 'Executive documents to present ideas, projects and business plans.', category: 'Professional' },
    },
    fr: {
      1: { name: 'Résumés de devoirs/livres', description: 'Synthèses claires et concises des contenus académiques, avec points clés.', category: 'Académique' },
      2: { name: 'Travaux numériques (PPT/Word)', description: 'Documents professionnels au format impeccable et design moderne.', category: 'Documents' },
      3: { name: 'Édition de textes', description: 'Correction orthographique, grammaticale et de style.', category: 'Édition' },
      4: { name: 'Guides d’étude', description: 'Matériel personnalisé avec cartes conceptuelles et stratégies d’apprentissage.', category: 'Académique' },
      5: { name: 'Fiches d’exercices', description: 'Pratique adaptée à ton niveau et à tes objectifs.', category: 'Académique' },
      6: { name: 'Design de couvertures', description: 'Couvertures créatives et professionnelles.', category: 'Design' },
      7: { name: 'Présentations animées', description: 'PowerPoints dynamiques avec animations et visuels impactants.', category: 'Présentations' },
      8: { name: 'Tableaux/graphes éducatifs', description: 'Visualisation professionnelle de données.', category: 'Design' },
      9: { name: 'Traductions simples', description: 'Traduction précise entre espagnol, anglais et autres langues.', category: 'Langues' },
      10: { name: 'Organisation de notes', description: 'Système efficace pour organiser tes notes.', category: 'Organisation' },
      11: { name: 'Plannings scolaires', description: 'Planification académique avec dates importantes.', category: 'Planification' },
      12: { name: 'Questionnaires numériques', description: 'Tests interactifs avec retour immédiat.', category: 'Évaluation' },
      13: { name: 'Résumés de vidéos', description: 'Synthèses écrites des contenus audiovisuels.', category: 'Académique' },
      14: { name: 'Logos simples', description: 'Identité visuelle basique pour projets personnels.', category: 'Design' },
      15: { name: 'Images personnalisées', description: 'Création de graphiques et visuels adaptés.', category: 'Design' },
      16: { name: 'Modèles d’essais', description: 'Structures professionnelles pour essais académiques.', category: 'Académique' },
      17: { name: 'Simulations d’examens', description: 'Tests de pratique proches des examens réels.', category: 'Évaluation' },
      18: { name: 'Retouche photo', description: 'Retouche, correction des couleurs et suppression d’arrière-plan.', category: 'Édition' },
      19: { name: 'Tutoriels courts', description: 'Guides pas à pas en texte ou vidéo.', category: 'Éducation' },
      20: { name: 'Invitations numériques', description: 'Cartes élégantes pour événements et célébrations.', category: 'Design' },
      21: { name: 'Diagrammes/organigrammes', description: 'Représentation visuelle de processus et systèmes.', category: 'Design' },
      22: { name: 'CV simples', description: 'CV professionnels mettant en valeur compétences et expérience.', category: 'Professionnel' },
      23: { name: 'Listes de contrôle', description: 'Outils d’organisation pour tâches et projets.', category: 'Organisation' },
      24: { name: 'Résumés de nouvelles', description: 'Synthèses d’informations d’actualité.', category: 'Information' },
      25: { name: 'Flashcards numériques', description: 'Cartes interactives pour mémorisation efficace.', category: 'Académique' },
      26: { name: 'Sondages de groupe', description: 'Formulaires professionnels pour collecter des avis.', category: 'Outils' },
      27: { name: 'Code de programmation', description: 'Scripts, fonctions et solutions de code.', category: 'Technologie' },
      28: { name: 'Production musicale basique', description: 'Création de jingles et édition audio simple.', category: 'Créatif' },
      29: { name: 'Recherche web', description: 'Recherche et collecte d’informations fiables.', category: 'Recherche' },
      30: { name: 'Propositions commerciales', description: 'Documents exécutifs pour projets et business plans.', category: 'Professionnel' },
    },
    pt: {
      1: { name: 'Resumos de tarefas/livros', description: 'Sínteses claras de material acadêmico com pontos-chave.', category: 'Acadêmico' },
      2: { name: 'Trabalhos digitais (PPT/Word)', description: 'Documentos profissionais com formatação e design moderno.', category: 'Documentos' },
      3: { name: 'Edição de textos', description: 'Correção ortográfica, gramatical e de estilo.', category: 'Edição' },
      4: { name: 'Guias de estudo', description: 'Material personalizado com mapas conceituais e estratégias.', category: 'Acadêmico' },
      5: { name: 'Folhas de exercícios', description: 'Prática personalizada para seu nível e objetivos.', category: 'Acadêmico' },
      6: { name: 'Design de capas', description: 'Capas criativas e profissionais.', category: 'Design' },
      7: { name: 'Apresentações animadas', description: 'PowerPoints dinâmicos com animações e visuais fortes.', category: 'Apresentações' },
      8: { name: 'Tabelas/gráficos educacionais', description: 'Visualização profissional de dados.', category: 'Design' },
      9: { name: 'Traduções simples', description: 'Tradução precisa entre espanhol, inglês e outros idiomas.', category: 'Idiomas' },
      10: { name: 'Organização de notas', description: 'Sistema eficiente para organizar suas anotações.', category: 'Organização' },
      11: { name: 'Cronogramas escolares', description: 'Planejamento acadêmico com datas e avaliações.', category: 'Planejamento' },
      12: { name: 'Questionários digitais', description: 'Testes interativos com feedback imediato.', category: 'Avaliação' },
      13: { name: 'Resumos de vídeos', description: 'Sínteses escritas de conteúdo audiovisual.', category: 'Acadêmico' },
      14: { name: 'Logotipos simples', description: 'Identidade visual básica para projetos pessoais.', category: 'Design' },
      15: { name: 'Imagens personalizadas', description: 'Criação de gráficos e visuais sob medida.', category: 'Design' },
      16: { name: 'Modelos de redação', description: 'Estruturas profissionais para ensaios acadêmicos.', category: 'Acadêmico' },
      17: { name: 'Simulações de exames', description: 'Provas de prática semelhantes às reais.', category: 'Avaliação' },
      18: { name: 'Edição de fotos', description: 'Retoque, ajuste de cores e remoção de fundo.', category: 'Edição' },
      19: { name: 'Tutoriais curtos', description: 'Guias passo a passo em texto ou vídeo.', category: 'Educação' },
      20: { name: 'Convites digitais', description: 'Cartões elegantes para eventos e celebrações.', category: 'Design' },
      21: { name: 'Diagramas/fluxogramas', description: 'Representação visual de processos e sistemas.', category: 'Design' },
      22: { name: 'Currículos simples', description: 'CVs profissionais destacando habilidades e experiência.', category: 'Profissional' },
      23: { name: 'Listas de checagem', description: 'Ferramentas de organização para tarefas e projetos.', category: 'Organização' },
      24: { name: 'Resumos de notícias', description: 'Compilação de informações atuais em formato resumido.', category: 'Informação' },
      25: { name: 'Flashcards digitais', description: 'Cartas de estudo interativas para memorização.', category: 'Acadêmico' },
      26: { name: 'Pesquisas em grupo', description: 'Formulários profissionais para coletar opiniões.', category: 'Ferramentas' },
      27: { name: 'Código de programação', description: 'Scripts, funções e soluções de código.', category: 'Tecnologia' },
      28: { name: 'Produção musical básica', description: 'Criação de jingles e edição de áudio simples.', category: 'Criativo' },
      29: { name: 'Pesquisa web', description: 'Busca e coleta de informações confiáveis.', category: 'Pesquisa' },
      30: { name: 'Propostas de negócio', description: 'Documentos executivos para ideias e planos de negócio.', category: 'Profissional' },
    },
  };

  const t = useMemo(() => {
    const dict = {
      es: {
        title: 'Mapa Conceptual',
        services: 'Servicios y Precios',
        hint: 'Toda la información está visible en este mapa. No necesitas escribir.',
        badge: 'Beta',
        header: 'MASTER IA',
        start: 'Inicio',
        youtube: 'YouTube',
        history: 'Historia RD',
        encyclopedia: 'Enciclopedia Dominicana',
        academy: 'Academia',
        ai: 'Recursos IA',
        access: 'Acceso y Legal',
        contact: 'Contacto',
      },
      en: {
        title: 'Concept Map',
        services: 'Services and Prices',
        hint: 'All information is visible in this map. No typing needed.',
        badge: 'Beta',
        header: 'MASTER IA',
        start: 'Home',
        youtube: 'YouTube',
        history: 'DR History',
        encyclopedia: 'Dominican Encyclopedia',
        academy: 'Academy',
        ai: 'AI Resources',
        access: 'Access and Legal',
        contact: 'Contact',
      },
      fr: {
        title: 'Carte Conceptuelle',
        services: 'Services et Prix',
        hint: 'Toutes les informations sont visibles dans cette carte. Aucune saisie nécessaire.',
        badge: 'Bêta',
        header: 'MASTER IA',
        start: 'Accueil',
        youtube: 'YouTube',
        history: 'Histoire RD',
        encyclopedia: 'Encyclopédie Dominicaine',
        academy: 'Académie',
        ai: 'Ressources IA',
        access: 'Accès et Légal',
        contact: 'Contact',
      },
      pt: {
        title: 'Mapa Conceitual',
        services: 'Serviços e Preços',
        hint: 'Todas as informações estão visíveis neste mapa. Não precisa digitar.',
        badge: 'Beta',
        header: 'MASTER IA',
        start: 'Início',
        youtube: 'YouTube',
        history: 'História RD',
        encyclopedia: 'Enciclopédia Dominicana',
        academy: 'Academia',
        ai: 'Recursos de IA',
        access: 'Acesso e Legal',
        contact: 'Contato',
      },
    };
    return dict[language];
  }, [language]);

  const infoMap = useMemo(
    () => [
    {
      title: t.start,
      items: [
        {
          q:
            language === 'es'
              ? '¿Qué es MASTER WEB?'
              : language === 'en'
                ? 'What is MASTER WEB?'
                : language === 'fr'
                  ? 'Qu’est-ce que MASTER WEB ?'
                  : 'O que é MASTER WEB?',
          a:
            language === 'es'
              ? 'Es el sitio oficial de MASTER WEB: tecnología, gaming e innovación digital con contenido premium y comunidad activa.'
              : language === 'en'
                ? 'The official site of MASTER WEB: technology, gaming and digital innovation with premium content and an active community.'
                : language === 'fr'
                  ? 'Le site officiel de MASTER WEB : technologie, gaming et innovation digitale avec du contenu premium et une communauté active.'
                  : 'O site oficial do MASTER WEB: tecnologia, gaming e inovação digital com conteúdo premium e comunidade ativa.',
        },
        {
          q:
            language === 'es'
              ? '¿Quién es el creador?'
              : language === 'en'
                ? 'Who is the creator?'
                : language === 'fr'
                  ? 'Qui est le créateur ?'
                  : 'Quem é o criador?',
          a:
            language === 'es'
              ? '@the.master.ff207 es el creador y visionario del proyecto.'
              : language === 'en'
                ? '@the.master.ff207 is the creator and visionary of the project.'
                : language === 'fr'
                  ? '@the.master.ff207 est le créateur et visionnaire du projet.'
                  : '@the.master.ff207 é o criador e visionário do projeto.',
        },
      ],
    },
    {
      title: t.youtube,
      items: [
        {
          q:
            language === 'es'
              ? '¿Qué ofrece el canal?'
              : language === 'en'
                ? 'What does the channel offer?'
                : language === 'fr'
                  ? 'Que propose la chaîne ?'
                  : 'O que o canal oferece?',
          a:
            language === 'es'
              ? 'Contenido principal, lanzamientos y videos oficiales del ecosistema MASTER.'
              : language === 'en'
                ? 'Main content, releases and official videos from the MASTER ecosystem.'
                : language === 'fr'
                  ? 'Contenu principal, lancements et vidéos officielles de l’écosystème MASTER.'
                  : 'Conteúdo principal, lançamentos e vídeos oficiais do ecossistema MASTER.',
        },
        {
          q:
            language === 'es'
              ? '¿Cómo apoyar?'
              : language === 'en'
                ? 'How to support?'
                : language === 'fr'
                  ? 'Comment soutenir ?'
                  : 'Como apoiar?',
          a:
            language === 'es'
              ? 'Suscríbete y visita la sección YouTube para ver contenido.'
              : language === 'en'
                ? 'Subscribe and visit the YouTube section to watch content.'
                : language === 'fr'
                  ? 'Abonne-toi et visite la section YouTube pour voir le contenu.'
                  : 'Inscreva-se e visite a seção YouTube para ver conteúdo.',
        },
      ],
    },
    {
      title: t.history,
      items: [
        {
          q:
            language === 'es'
              ? '¿Qué incluye la línea del tiempo?'
              : language === 'en'
                ? 'What does the timeline include?'
                : language === 'fr'
                  ? 'Que contient la chronologie ?'
                  : 'O que a linha do tempo inclui?',
          a:
            language === 'es'
              ? 'Desde la época precolombina hasta la visión 2026, con hitos históricos clave.'
              : language === 'en'
                ? 'From the pre‑Columbian era to Vision 2026 with key historical milestones.'
                : language === 'fr'
                  ? 'De l’époque précolombienne à la Vision 2026, avec des jalons historiques clés.'
                  : 'Da era pré-colombiana à Visão 2026, com marcos históricos chave.',
        },
        {
          q:
            language === 'es'
              ? '¿Independencia nacional?'
              : language === 'en'
                ? 'National independence?'
                : language === 'fr'
                  ? 'Indépendance nationale ?'
                  : 'Independência nacional?',
          a:
            language === 'es'
              ? '27 de febrero de 1844. La Trinitaria proclama la independencia definitiva.'
              : language === 'en'
                ? 'February 27, 1844. La Trinitaria proclaims definitive independence.'
                : language === 'fr'
                  ? '27 février 1844. La Trinitaria proclame l’indépendance définitive.'
                  : '27 de fevereiro de 1844. A Trinitaria proclama a independência definitiva.',
        },
        {
          q:
            language === 'es'
              ? '¿Guerra de Restauración?'
              : language === 'en'
                ? 'Restoration War?'
                : language === 'fr'
                  ? 'Guerre de Restauration ?'
                  : 'Guerra da Restauração?',
          a:
            language === 'es'
              ? '1861-1865: resistencia y victoria para recuperar la soberanía.'
              : language === 'en'
                ? '1861–1865: resistance and victory to regain sovereignty.'
                : language === 'fr'
                  ? '1861–1865 : résistance et victoire pour récupérer la souveraineté.'
                  : '1861–1865: resistência e vitória para recuperar a soberania.',
        },
      ],
    },
    {
      title: t.encyclopedia,
      items: [
        {
          q:
            language === 'es'
              ? '¿Qué contiene?'
              : language === 'en'
                ? 'What does it contain?'
                : language === 'fr'
                  ? 'Que contient-elle ?'
                  : 'O que contém?',
          a:
            language === 'es'
              ? 'Fauna, flora, personajes, cultura, turismo y curiosidades del país.'
              : language === 'en'
                ? 'Fauna, flora, characters, culture, tourism and curiosities of the country.'
                : language === 'fr'
                  ? 'Faune, flore, personnages, culture, tourisme et curiosités du pays.'
                  : 'Fauna, flora, personagens, cultura, turismo e curiosidades do país.',
        },
        {
          q:
            language === 'es'
              ? 'Ejemplos de fauna'
              : language === 'en'
                ? 'Fauna examples'
                : language === 'fr'
                  ? 'Exemples de faune'
                  : 'Exemplos de fauna',
          a:
            language === 'es'
              ? 'Jutía y Solenodonte, especies endémicas en peligro o críticas.'
              : language === 'en'
                ? 'Jutia and Solenodon, endemic species in danger or critical.'
                : language === 'fr'
                  ? 'Jutia et Solenodon, espèces endémiques en danger ou critiques.'
                  : 'Jutia e Solenodonte, espécies endêmicas em perigo ou críticas.',
        },
      ],
    },
    {
      title: t.academy,
      items: [
        {
          q:
            language === 'es'
              ? '¿Qué es Master Academy G7?'
              : language === 'en'
                ? 'What is Master Academy G7?'
                : language === 'fr'
                  ? 'Qu’est-ce que Master Academy G7 ?'
                  : 'O que é Master Academy G7?',
          a:
            language === 'es'
              ? 'Programa para dominar arquitectura web con prácticas modernas.'
              : language === 'en'
                ? 'Program to master web architecture with modern practices.'
                : language === 'fr'
                  ? 'Programme pour maîtriser l’architecture web avec des pratiques modernes.'
                  : 'Programa para dominar arquitetura web com práticas modernas.',
        },
        {
          q:
            language === 'es'
              ? '¿Cursos disponibles?'
              : language === 'en'
                ? 'Available courses?'
                : language === 'fr'
                  ? 'Cours disponibles ?'
                  : 'Cursos disponíveis?',
          a:
            language === 'es'
              ? 'HTML, CSS y JavaScript con niveles principiante e intermedio.'
              : language === 'en'
                ? 'HTML, CSS and JavaScript with beginner and intermediate levels.'
                : language === 'fr'
                  ? 'HTML, CSS et JavaScript avec niveaux débutant et intermédiaire.'
                  : 'HTML, CSS e JavaScript com níveis iniciante e intermediário.',
        },
      ],
    },
    {
      title: t.ai,
      items: [
        {
          q:
            language === 'es'
              ? '¿Qué es Ecosistema IA?'
              : language === 'en'
                ? 'What is the AI Ecosystem?'
                : language === 'fr'
                  ? 'Qu’est-ce que l’écosystème IA ?'
                  : 'O que é o Ecossistema de IA?',
          a:
            language === 'es'
              ? 'Mapa curado de herramientas, agentes y modelos para aprender y escalar proyectos.'
              : language === 'en'
                ? 'Curated map of tools, agents and models to learn and scale projects.'
                : language === 'fr'
                  ? 'Carte organisée d’outils, d’agents et de modèles pour apprendre et scaler des projets.'
                  : 'Mapa curado de ferramentas, agentes e modelos para aprender e escalar projetos.',
        },
        {
          q:
            language === 'es'
              ? '¿Acceso?'
              : language === 'en'
                ? 'Access?'
                : language === 'fr'
                  ? 'Accès ?'
                  : 'Acesso?',
          a:
            language === 'es'
              ? 'Sección con acceso restringido mediante clave.'
              : language === 'en'
                ? 'Section with restricted access using a key.'
                : language === 'fr'
                  ? 'Section avec accès restreint via une clé.'
                  : 'Seção com acesso restrito por chave.',
        },
      ],
    },
    {
      title: t.access,
      items: [
        {
          q:
            language === 'es'
              ? '¿Cómo se guarda la sesión?'
              : language === 'en'
                ? 'How is the session saved?'
                : language === 'fr'
                  ? 'Comment la session est-elle enregistrée ?'
                  : 'Como a sessão é salva?',
          a:
            language === 'es'
              ? 'La sesión es local en este dispositivo.'
              : language === 'en'
                ? 'The session is local on this device.'
                : language === 'fr'
                  ? 'La session est locale sur cet appareil.'
                  : 'A sessão é local neste dispositivo.',
        },
        {
          q:
            language === 'es'
              ? '¿Qué hay en Legal?'
              : language === 'en'
                ? 'What is in Legal?'
                : language === 'fr'
                  ? 'Que trouve-t-on dans Légal ?'
                  : 'O que há em Legal?',
          a:
            language === 'es'
              ? 'Términos, privacidad y garantía de calidad.'
              : language === 'en'
                ? 'Terms, privacy and quality guarantee.'
                : language === 'fr'
                  ? 'Conditions, confidentialité et garantie de qualité.'
                  : 'Termos, privacidade e garantia de qualidade.',
        },
      ],
    },
    {
      title: t.contact,
      items: [
        {
          q:
            language === 'es'
              ? '¿Cómo contactar?'
              : language === 'en'
                ? 'How to contact?'
                : language === 'fr'
                  ? 'Comment contacter ?'
                  : 'Como entrar em contato?',
          a:
            language === 'es'
              ? 'Desde la sección Tienda puedes coordinar por WhatsApp.'
              : language === 'en'
                ? 'From the Store section you can coordinate via WhatsApp.'
                : language === 'fr'
                  ? 'Depuis la section Boutique, vous pouvez coordonner via WhatsApp.'
                  : 'Na seção Loja você pode coordenar via WhatsApp.',
        },
      ],
    },
  ],
    [language, t]
  );

  return (
    <div className="assistant-chat-wrapper">
      {isOpen && (
        <div className="assistant-chat">
          <div className="assistant-chat__header">
            <div className="assistant-chat__title">
              <Sparkles className="assistant-chat__icon" />
              {t.header} <span className="assistant-chat__badge">{t.badge}</span>
            </div>
            <div className="assistant-chat__header-actions">
              <div className="assistant-chat__chip">ES</div>
              <select
                className="assistant-chat__chip"
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'es' | 'en' | 'fr' | 'pt')}
                aria-label="Idioma"
              >
                <option value="es">ES</option>
                <option value="en">EN</option>
                <option value="fr">FR</option>
                <option value="pt">BR</option>
              </select>
              <button
                className="assistant-chat__close"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar chat"
              >
                <X className="assistant-chat__close-icon" />
              </button>
            </div>
          </div>

          <div className="assistant-chat__body">
            <div className="assistant-chat__map">
              <div className="assistant-chat__map-title">{t.title}</div>
              <div className="assistant-chat__map-grid">
                {infoMap.map((group) => (
                  <div key={group.title} className="assistant-chat__map-group">
                    <div className="assistant-chat__map-group-title">{group.title}</div>
                    {group.items.map((item, idx) => (
                      <div key={`${group.title}-${idx}`} className="assistant-chat__map-item">
                        <div className="assistant-chat__map-q">{item.q}</div>
                        <div className="assistant-chat__map-a">{item.a}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="assistant-chat__map-title">{t.services}</div>
              <div className="assistant-chat__map-grid">
                <div className="assistant-chat__map-group">
                  {services.map((service) => {
                    const tService =
                      language === 'es' ? service : serviceI18n[language]?.[service.id] ?? service;
                    return (
                    <div key={service.name} className="assistant-chat__map-item">
                      <div className="assistant-chat__map-q">
                        {tService.name} · ${service.price} DOP
                      </div>
                      <div className="assistant-chat__map-a">{tService.description}</div>
                    </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="assistant-chat__input assistant-chat__input--static">
              <div className="assistant-chat__hint">
                {t.hint}
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        className="assistant-chat__launcher"
        onClick={() => setIsOpen((open) => !open)}
        aria-label="Abrir chat"
      >
        <MessageCircle className="assistant-chat__launcher-icon" />
      </button>
    </div>
  );
}
