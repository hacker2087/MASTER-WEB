import { useState } from 'react';
import {
  faunaDominicana,
  floraDominicana,
  personajesHistoricos,
  callesFamosas,
  culturaTradiciones,
  lugaresTuristicos,
  datosCuriosos
} from '@/data/dominicanaCompleta';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import {
  PawPrint,
  TreePine,
  Users,
  MapPin,
  Music,
  Building2,
  Palmtree,
  Lightbulb
} from 'lucide-react';

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
}

interface Species {
  name: string;
  scientificName?: string;
  description: string;
  habitat?: string;
  status?: string;
  uses?: string[];
  flowers?: Flower[];
  curiosities?: string[];
}

interface Flower {
  name: string;
  scientificName: string;
  description: string;
  color?: string;
  colors?: string[];
  bloom?: string;
}

interface Person {
  name: string;
  birthDeath: string;
  title: string;
  description: string;
  achievements?: string[];
  quote?: string;
}

interface Street {
  name: string;
  description: string;
  length: string;
  highlights?: string[];
}

interface Tradition {
  name: string;
  description: string;
  date?: string;
  dishes?: { name: string; description?: string }[];
}

interface Place {
  name: string;
  location: string;
  description: string;
}

function TabButton({ active, onClick, icon: Icon, label }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-8 py-5 rounded-[2rem] font-black text-[10px] tracking-[0.3em] transition-all duration-700 whitespace-nowrap min-w-[200px] justify-center ${active
        ? 'bg-white text-black shadow-ultra scale-110'
        : 'cinematic-glass text-white/40 hover:text-white hover:bg-white/5'
        }`}
    >
      <Icon className={`w-4 h-4 ${active ? 'text-black' : 'text-sky-400'}`} />
      <span className="hidden sm:inline uppercase">{label}</span>
      {active && <div className="absolute inset-0 bg-white/10 blur-xl rounded-full" />}
    </button>
  );
}

// Sección de Fauna
function FaunaSection() {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const category = faunaDominicana.categories[selectedCategory];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center mb-12">
        <h3 className="text-4xl font-black text-white mb-4 tracking-tighter">{faunaDominicana.title}</h3>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium">{faunaDominicana.description}</p>
      </div>

      {/* Categorías Fauna */}
      <div className="flex flex-wrap gap-3 justify-center">
        {faunaDominicana.categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(idx)}
            className={`px-6 py-2.5 rounded-full text-[10px] font-black tracking-widest transition-all duration-500 ${selectedCategory === idx
              ? 'bg-white text-black'
              : 'cinematic-glass text-white/40 hover:text-white'
              }`}
          >
            {cat.name.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Especies Fauna */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {category.species.map((animal: Species, idx: number) => (
          <div key={idx} className="group cinematic-glass rounded-[2rem] p-8 border-white/5 hover:scale-[1.02] transition-all duration-500">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h4 className="text-2xl font-black text-white mb-1 tracking-tight">{animal.name}</h4>
                <p className="text-xs text-sky-400 font-bold uppercase tracking-widest">{animal.scientificName}</p>
              </div>
              <span className={`px-4 py-1.5 text-[9px] font-black rounded-full uppercase tracking-widest ${animal.status?.includes('peligro')
                ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                : 'bg-green-500/10 text-green-400 border border-green-500/20'
                }`}>
                {animal.status || 'Estable'}
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed font-medium">{animal.description}</p>
            <div className="flex items-center gap-2 pt-6 border-t border-white/5">
              <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Hábitat</span>
              <span className="text-xs text-white/60 font-bold">{animal.habitat}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Sección de Flora
function FloraSection() {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const category = floraDominicana.categories[selectedCategory];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center mb-12">
        <h3 className="text-4xl font-black text-white mb-4 tracking-tighter">{floraDominicana.title}</h3>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium">{floraDominicana.description}</p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {floraDominicana.categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(idx)}
            className={`px-6 py-2.5 rounded-full text-[10px] font-black tracking-widest transition-all duration-500 ${selectedCategory === idx
              ? 'bg-white text-black'
              : 'cinematic-glass text-white/40 hover:text-white'
              }`}
          >
            {cat.name.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {category.species?.map((plant: Species, idx: number) => (
          <div key={idx} className="group cinematic-glass rounded-[2rem] p-8 border-white/5 hover:scale-[1.02] transition-all duration-500">
            <h4 className="text-2xl font-black text-white mb-1 tracking-tight">{plant.name}</h4>
            <p className="text-xs text-emerald-400 font-bold uppercase tracking-widest mb-4">{plant.scientificName}</p>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed font-medium">{plant.description}</p>
            {plant.uses && (
              <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                {plant.uses.map((use: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-black rounded-full uppercase tracking-wider">
                    {use}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
        {category.flowers?.map((flower: Flower, idx: number) => (
          <div key={idx} className="group cinematic-glass rounded-[2rem] p-8 border-white/5 hover:scale-[1.02] transition-all duration-500">
            <h4 className="text-2xl font-black text-white mb-1 tracking-tight">{flower.name}</h4>
            <p className="text-xs text-sky-400 font-bold uppercase tracking-widest mb-4">{flower.scientificName}</p>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">{flower.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Sección de Personajes
function PersonajesSection() {
  const [selectedEra, setSelectedEra] = useState(0);
  const era = personajesHistoricos.categories[selectedEra];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center mb-12">
        <h3 className="text-4xl font-black text-white mb-4 tracking-tighter">{personajesHistoricos.title}</h3>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium">{personajesHistoricos.description}</p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center mb-12">
        {personajesHistoricos.categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedEra(idx)}
            className={`px-6 py-2.5 rounded-full text-[10px] font-black tracking-widest transition-all duration-500 ${selectedEra === idx
              ? 'bg-white text-black'
              : 'cinematic-glass text-white/40 hover:text-white'
              }`}
          >
            {cat.era.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8">
        {era.people.map((person: Person, idx: number) => (
          <div key={idx} className="group cinematic-glass rounded-[2rem] p-10 border-white/5 hover:scale-[1.01] transition-all duration-500">
            <div className="flex flex-col md:flex-row md:items-start gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <h4 className="text-3xl font-black text-white tracking-tight">{person.name}</h4>
                  <span className="px-4 py-1.5 bg-amber-500/10 text-amber-400 text-[10px] font-black rounded-full uppercase tracking-widest border border-amber-500/20">
                    {person.birthDeath}
                  </span>
                </div>
                <p className="text-amber-400/80 font-black text-xs uppercase tracking-[0.3em] mb-4">{person.title}</p>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed font-medium">{person.description}</p>
                {person.achievements && (
                  <div className="space-y-4 pt-8 border-t border-white/5">
                    <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Logros Destacados</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {person.achievements.map((ach: string, i: number) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0" />
                          <span className="text-gray-400 text-sm font-medium">{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
            {person.quote && (
              <div className="mt-10 relative p-8 rounded-2xl bg-white/5 border border-white/5 overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
                <p className="text-amber-300 italic text-lg leading-relaxed font-medium">
                  "{person.quote}"
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Sección de Calles
function CallesSection() {
  const [selectedCity, setSelectedCity] = useState(0);
  const city = callesFamosas.cities[selectedCity];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center mb-12">
        <h3 className="text-4xl font-black text-white mb-4 tracking-tighter">{callesFamosas.title}</h3>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium">{callesFamosas.description}</p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center mb-12">
        {callesFamosas.cities.map((c, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCity(idx)}
            className={`px-6 py-2.5 rounded-full text-[10px] font-black tracking-widest transition-all duration-500 ${selectedCity === idx
              ? 'bg-white text-black'
              : 'cinematic-glass text-white/40 hover:text-white'
              }`}
          >
            {c.city.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {city.streets.map((street: Street, idx: number) => (
          <div key={idx} className="group cinematic-glass rounded-[2rem] p-8 border-white/5 hover:scale-[1.02] transition-all duration-500">
            <h4 className="text-2xl font-black text-white mb-4 tracking-tight">{street.name}</h4>
            <p className="text-gray-400 font-medium leading-relaxed mb-6">{street.description}</p>
            <div className="flex items-center gap-4 pt-6 border-t border-white/5">
              <span className="text-sky-400 font-black text-[10px] tracking-widest uppercase shrink-0">Longitud: {street.length}</span>
              {street.highlights && (
                <div className="flex flex-wrap gap-2">
                  {street.highlights.map((h: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-sky-500/10 text-sky-400 text-[9px] font-black rounded-full uppercase">
                      {h}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Sección de Cultura
function CulturaSection() {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center mb-12">
        <h3 className="text-4xl font-black text-white mb-4 tracking-tighter">{culturaTradiciones.title}</h3>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium">{culturaTradiciones.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {culturaTradiciones.traditions.map((tradition: Tradition, idx: number) => (
          <div key={idx} className="group cinematic-glass rounded-[2rem] p-8 border-white/5 hover:scale-[1.02] transition-all duration-500">
            <h4 className="text-2xl font-black text-white mb-4 tracking-tight">{tradition.name}</h4>
            <p className="text-gray-400 font-medium leading-relaxed mb-6">{tradition.description}</p>
            {tradition.date && (
              <div className="mb-6 px-4 py-2 bg-sky-500/10 rounded-xl border border-sky-500/20 inline-block font-black text-[10px] text-sky-400 tracking-widest uppercase">
                📅 {tradition.date}
              </div>
            )}
            {tradition.dishes && (
              <div className="space-y-3 pt-6 border-t border-white/5">
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Delicias Sugeridas</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {tradition.dishes.map((dish, i: number) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                      <div className="w-1.5 h-1.5 bg-sky-500 rounded-full" />
                      <span className="text-xs text-white/80 font-bold">{dish.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Sección de Lugares Turísticos
function TurismoSection() {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const category = lugaresTuristicos.categories[selectedCategory];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center mb-12">
        <h3 className="text-4xl font-black text-white mb-4 tracking-tighter">{lugaresTuristicos.title}</h3>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium">{lugaresTuristicos.description}</p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center mb-12">
        {lugaresTuristicos.categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(idx)}
            className={`px-6 py-2.5 rounded-full text-[10px] font-black tracking-widest transition-all duration-500 ${selectedCategory === idx
              ? 'bg-white text-black'
              : 'cinematic-glass text-white/40 hover:text-white'
              }`}
          >
            {cat.category.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.places.map((place: Place, idx: number) => (
          <div key={idx} className="group cinematic-glass rounded-[2rem] p-8 border-white/5 hover:scale-[1.02] transition-all duration-500 flex flex-col">
            <h4 className="text-2xl font-black text-white mb-2 tracking-tight">{place.name}</h4>
            <p className="text-xs text-cyan-400 font-bold uppercase tracking-widest mb-6">📍 {place.location}</p>
            <p className="text-gray-400 font-medium leading-relaxed flex-1">{place.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Sección de Datos Curiosos
function CuriosidadesSection() {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center mb-12">
        <h3 className="text-4xl font-black text-white tracking-tighter">{datosCuriosos.title}</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {datosCuriosos.facts.map((fact: string, idx: number) => (
          <div
            key={idx}
            className="group relative cinematic-glass rounded-[2rem] p-8 border-white/5 hover:scale-[1.02] transition-all duration-500 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-yellow-500/10 to-transparent blur-2xl" />
            <div className="flex items-start gap-6">
              <span className="flex-shrink-0 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center font-black text-lg">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="text-gray-300 text-lg leading-relaxed font-medium">{fact}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HistoriaCompleta() {
  const [activeTab, setActiveTab] = useState('fauna');
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();

  const tabs = [
    { id: 'fauna', label: 'Fauna', icon: PawPrint, component: FaunaSection },
    { id: 'flora', label: 'Flora', icon: TreePine, component: FloraSection },
    { id: 'personajes', label: 'Personajes', icon: Users, component: PersonajesSection },
    { id: 'calles', label: 'Calles', icon: MapPin, component: CallesSection },
    { id: 'cultura', label: 'Cultura', icon: Music, component: CulturaSection },
    { id: 'turismo', label: 'Turismo', icon: Palmtree, component: TurismoSection },
    { id: 'curiosidades', label: 'Curiosidades', icon: Lightbulb, component: CuriosidadesSection },
  ];

  const ActiveComponent = tabs.find(t => t.id === activeTab)?.component || FaunaSection;

  return (
    <section id="historia-completa" className="section relative overflow-hidden bg-black py-40">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-sky-600/5 blur-[150px]" />
      </div>

      <div className="container relative z-10 px-4">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 cinematic-glass rounded-full mb-8">
            <Building2 className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-white/50">Enciclopedia Dominicana</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
            LEGADO <span className="crystal-text">PRO</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium leading-relaxed">
            Explora la riqueza infinita de nuestra biodiversidad, cultura y los personajes que forjaron el destino de Quisqueya.
          </p>
        </div>

        {/* Tabs - Advanced Glass */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 overflow-x-auto pb-6 no-scrollbar">
          {tabs.map((tab) => (
            <TabButton
              key={tab.id}
              active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              icon={tab.icon}
              label={tab.label}
            />
          ))}
        </div>

        {/* Content Area */}
        <div className="min-h-[600px]">
          <ActiveComponent />
        </div>

        {/* Monumental Footer Section */}
        <div className="mt-32 text-center">
          <div className="inline-flex items-center gap-6 px-12 py-6 cinematic-glass rounded-[3rem] border-white/5 animate-pulse-glow">
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full" />
              <div className="w-3 h-3 bg-white rounded-full" />
              <div className="w-3 h-3 bg-red-600 rounded-full" />
            </div>
            <span className="text-xl font-black text-white tracking-widest uppercase">Quisqueya la Bella • 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
