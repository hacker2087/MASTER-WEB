import { useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import {
  aiTimeline,
  aiAgents,
  aiHiddenGems,
  aiModels,
  aiImageVideo,
  aiDirectories
} from '@/data/aiList';
import { Brain, Bot, Sparkles, Cpu, Image, Video, Globe, Clock, Lock, Unlock } from 'lucide-react';

function AITimelineSection() {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white flex items-center gap-2">
        <Clock className="w-5 h-5 text-blue-400" />
        Línea Temporal de la IA
      </h3>
      <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
        {aiTimeline.map((item, index) => (
          <div key={index} className="ai-list-item">
            <div className="ai-year">{item.year}</div>
            <div className="ai-title">{item.title}</div>
            <div className="ai-description">{item.description}</div>
            <span className="ai-category">{item.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIAgentsSection() {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white flex items-center gap-2">
        <Bot className="w-5 h-5 text-green-400" />
        Agentes Autónomos
      </h3>
      <div className="grid gap-3">
        {aiAgents.map((agent, index) => (
          <div key={index} className="ai-list-item">
            <div className="flex items-start justify-between">
              <div>
                <div className="ai-title">{agent.name}</div>
                <div className="ai-description">{agent.description}</div>
              </div>
              <span className="ai-category">{agent.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIHiddenGemsSection() {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-sky-400" />
        Gemas Ocultas
      </h3>
      <div className="grid gap-3">
        {aiHiddenGems.map((gem, index) => (
          <div key={index} className="ai-list-item border-l-sky-500">
            <div className="flex items-start justify-between">
              <div>
                <div className="ai-title">{gem.name}</div>
                <div className="ai-description">{gem.description}</div>
              </div>
              <span className="ai-category bg-sky-600">{gem.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIModelsSection() {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white flex items-center gap-2">
        <Cpu className="w-5 h-5 text-cyan-400" />
        Modelos de Lenguaje (LLMs)
      </h3>
      <div className="grid gap-3">
        {aiModels.map((model, index) => (
          <div key={index} className="ai-list-item border-l-cyan-500">
            <div className="ai-title">{model.company}</div>
            <div className="ai-description">{model.models}</div>
            <span className="ai-category bg-cyan-600">{model.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIImageVideoSection() {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white flex items-center gap-2">
        <Image className="w-5 h-5 text-sky-400" />
        <Video className="w-5 h-5 text-sky-400" />
        Generación Visual
      </h3>
      <div className="grid gap-3">
        {aiImageVideo.map((item, index) => (
          <div key={index} className="ai-list-item border-l-sky-500">
            <div className="ai-title">{item.type}</div>
            <div className="ai-description">{item.tools}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIDirectoriesSection() {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white flex items-center gap-2">
        <Globe className="w-5 h-5 text-orange-400" />
        Directorios de IA
      </h3>
      <div className="grid gap-3">
        {aiDirectories.map((dir, index) => (
          <div key={index} className="ai-list-item border-l-orange-500">
            <div className="ai-title">{dir.name}</div>
            <div className="ai-description">{dir.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LockedAI() {
  const [accessCode, setAccessCode] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState('');
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();
  const ACCESS_KEY_HASH = '0d3b2454c2e21c3d8af3a9de0a1a7d4b9edf384a06d80f4216ac8c1239f7a61a';

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedInput = accessCode.trim().toUpperCase();
    const encoder = new TextEncoder();
    const data = encoder.encode(normalizedInput);
    const digest = await crypto.subtle.digest('SHA-256', data);
    const hash = Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
    if (hash === ACCESS_KEY_HASH) {
      setIsUnlocked(true);
      setError('');
    } else {
      setError('Clave incorrecta.');
    }
  };

  return (
    <section id="ia" className="section bg-black relative overflow-hidden py-32">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-sky-600/10 blur-[180px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/5 blur-[150px]" />
        <div className="absolute inset-0 grid-pattern opacity-10" />
      </div>

      <div className="container relative z-10 px-6">
        <div
          ref={titleRef}
          className={`text-center mb-20 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 cinematic-glass rounded-full mb-8">
            <Brain className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-white/50">Recursos IA</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-none">
            Ecosistema <span className="crystal-text">IA</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Un mapa curado con herramientas, agentes y modelos para aprender, crear y escalar proyectos reales.
          </p>
        </div>

        {!isUnlocked ? (
          <div className="max-w-3xl mx-auto">
            <div className="p-10 md:p-14 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-3xl text-center">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                <Lock className="w-7 h-7 text-white/70" />
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-3">
                Acceso Restringido
              </h3>
              <p className="text-white/50 mb-8">
                Ingresa la clave de acceso para desbloquear esta sección.
              </p>

              <form onSubmit={handleUnlock} className="space-y-4">
                <input
                  type="text"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  placeholder="Clave de acceso"
                  className="w-full px-6 py-4 rounded-[1.5rem] bg-black/40 border border-white/10 text-white text-center font-black tracking-[0.2em] uppercase placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-all"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-4 rounded-[1.5rem] bg-white text-black font-black tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.99] flex items-center justify-center gap-3"
                >
                  <Unlock className="w-5 h-5" />
                  DESBLOQUEAR
                </button>
                {error && (
                  <p className="text-sm text-red-400 font-semibold">{error}</p>
                )}
              </form>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AITimelineSection />
            <AIAgentsSection />
            <AIHiddenGemsSection />
            <AIModelsSection />
            <AIImageVideoSection />
            <AIDirectoriesSection />
          </div>
        )}
      </div>
    </section>
  );
}
