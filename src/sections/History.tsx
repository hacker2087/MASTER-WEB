import { useState } from 'react';
import { historyEvents, categoryLabels } from '@/data/history';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ChevronDown, ChevronUp, BookOpen, Flag } from 'lucide-react';

function TimelineItem({ event, index }: { event: typeof historyEvents[0]; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`relative pl-12 md:pl-0 md:grid md:grid-cols-2 gap-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Connector Dot - Cinematic Style */}
      <div className="absolute left-[11px] md:left-1/2 top-10 w-8 h-8 -translate-x-1/2 cinematic-glass border-4 border-black/50 rounded-full z-20 flex items-center justify-center group-hover:scale-125 transition-all duration-500">
        <div className={`w-2 h-2 rounded-full bg-sky-500 animate-pulse`} />
      </div>

      {/* Content Card */}
      <div className={`md:flex ${index % 2 === 0 ? 'md:justify-end' : 'md:col-start-2'}`}>
        <div
          className={`group relative p-10 cinematic-glass rounded-[3rem] border-white/5 cursor-pointer transition-all duration-700 hover:scale-[1.02] hover:-translate-y-2 w-full max-w-xl ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'
            }`}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {/* Visual Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-sky-500/10 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
            <span className={`inline-block px-4 py-1.5 text-[9px] font-black rounded-full mb-4 tracking-[0.3em] uppercase bg-white/5 border border-white/10 text-sky-400`}>
              {categoryLabels[event.category]}
            </span>

            <div className={`text-4xl font-black text-white mb-2 tracking-tighter crystal-text`}>{event.year}</div>

            <h3 className="text-3xl font-black text-white mb-4 tracking-tighter leading-tight group-hover:text-sky-400 transition-colors">
              {event.title}
            </h3>

            <div
              className={`overflow-hidden transition-all duration-700 ease-out ${isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-20 opacity-40'
                }`}
            >
              <p className="text-white/80 font-medium leading-relaxed">
                {event.description}
              </p>
            </div>

            <button
              className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/20 group-hover:text-white transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(!isExpanded);
              }}
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  MENOS DETALLES
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  EXPLORAR MÁS
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function History() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();

  const filteredEvents = activeCategory
    ? historyEvents.filter(e => e.category === activeCategory)
    : historyEvents;

  const categories = Object.keys(categoryLabels);

  return (
    <section id="historia" className="section relative overflow-hidden bg-black py-40">
      {/* Deep Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-0 w-[800px] h-[800px] bg-sky-600/5 blur-[150px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-0 w-[800px] h-[800px] bg-blue-600/5 blur-[150px] animate-pulse-glow" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(142,45,226,0.1),transparent_50%)]" />
      </div>

      <div className="container relative z-10">
        {/* Monumental Header */}
        <div
          ref={titleRef}
          className={`text-center mb-32 transition-all duration-1000 ease-out ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 cinematic-glass rounded-full mb-8">
            <BookOpen className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-white/50">
              Legacy • Edición 2026
            </span>
          </div>
          <h2 className="text-6xl md:text-9xl font-black text-white mb-8 tracking-tighter leading-none">
            RAICES <br /> <span className="crystal-text">ETERNAS</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Un legado inmortal forjado en el corazón del Caribe.
            Explora los hitos que definieron nuestra identidad soberana.
          </p>
        </div>

        {/* Categories Bar - Cinematic Style */}
        <div className="flex flex-wrap justify-center gap-6 mb-32">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-10 py-4 rounded-2xl text-[10px] font-black tracking-[0.3em] transition-all duration-500 ${activeCategory === null
              ? 'bg-white text-black shadow-xl'
              : 'cinematic-glass text-white/40 hover:text-white hover:bg-white/10'
              }`}
          >
            TODOS
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-10 py-4 rounded-2xl text-[10px] font-black tracking-[0.3em] transition-all duration-500 ${activeCategory === cat
                ? 'bg-sky-600 text-white shadow-lg'
                : 'cinematic-glass text-white/40 hover:text-white hover:bg-white/10'
                }`}
            >
              {categoryLabels[cat].toUpperCase()}
            </button>
          ))}
        </div>

        {/* Timeline with Premium Path */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Path */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block" />

          <div className="space-y-16">
            {filteredEvents.map((event, index) => (
              <TimelineItem key={event.year} event={event} index={index} />
            ))}
          </div>
        </div>

        {/* Monumental Finish */}
        <div className="mt-40 text-center">
          <div className="inline-flex flex-col items-center gap-10 p-16 cinematic-glass rounded-[5rem] border-white/5 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

            <div className="relative w-32 h-32">
              <div className="absolute inset-0 bg-sky-500/20 blur-3xl rounded-full group-hover:bg-sky-500/40 transition-all duration-1000" />
              <div className="relative w-full h-full flex items-center justify-center">
                <Flag className="w-16 h-16 text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]" />
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-4xl md:text-5xl font-black text-white tracking-tighter">¡DIOS, PATRIA Y LIBERTAD!</h4>
              <p className="text-[10px] font-black text-white/20 tracking-[0.5em] uppercase">Lema Nacional de la República Dominicana</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
