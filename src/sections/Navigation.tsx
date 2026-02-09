import { useState, useEffect, useMemo } from 'react';
import { Menu, X, Home, ShoppingBag, Brain, Code2, Phone, Youtube, LogIn } from 'lucide-react';

const navItems = [
  { id: 'inicio', key: 'home', icon: Home },
  { id: 'videos', key: 'youtube', icon: Youtube },
  { id: 'tienda', key: 'store', icon: ShoppingBag },
  { id: 'programacion', key: 'academy', icon: Code2 },
  { id: 'ia', key: 'agents', icon: Brain },
  { id: 'acceso', key: 'access', icon: LogIn },
];

// Languages selector removed per request.

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  const t = useMemo(() => {
    const labels = {
      es: {
        home: 'Inicio',
        youtube: 'YouTube',
        store: 'Tienda',
        academy: 'Academia',
        agents: 'Agentes IA',
        access: 'Acceso',
        contact: 'Contactar',
        menu: 'Menú',
        nav: 'Navegación',
        support: 'Soporte Master',
        theme: 'Tema',
      },
      en: {
        home: 'Home',
        youtube: 'YouTube',
        store: 'Store',
        academy: 'Academy',
        agents: 'AI Agents',
        access: 'Access',
        contact: 'Contact',
        menu: 'Menu',
        nav: 'Navigation',
        support: 'Master Support',
        theme: 'Theme',
      },
      fr: {
        home: 'Accueil',
        youtube: 'YouTube',
        store: 'Boutique',
        academy: 'Académie',
        agents: 'Agents IA',
        access: 'Accès',
        contact: 'Contacter',
        menu: 'Menu',
        nav: 'Navigation',
        support: 'Support Master',
        theme: 'Thème',
      },
      pt: {
        home: 'Início',
        youtube: 'YouTube',
        store: 'Loja',
        academy: 'Academia',
        agents: 'Agentes IA',
        access: 'Acesso',
        contact: 'Contatar',
        menu: 'Menu',
        nav: 'Navegação',
        support: 'Suporte Master',
        theme: 'Tema',
      },
    };
    return labels.es;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      sections.forEach((section, index) => {
        if (section) {
          const top = section.offsetTop;
          const bottom = top + section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < bottom) {
            setActiveSection(navItems[index].id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = 'es';
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'backdrop-blur-3xl bg-black/60 border-b border-white/10 shadow-ultra'
          : 'backdrop-blur-2xl bg-black/30 border-b border-white/5'
          }`}
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="container mx-auto px-8">
          <div className="flex items-center justify-between py-4">
            <button onClick={() => scrollToSection('inicio')} className="flex items-center gap-5 group">
              <div className="relative w-14 h-14 overflow-hidden rounded-2xl cinematic-glass flex items-center justify-center p-2 group-hover:scale-110 transition-transform duration-700">
                <img
                  src="./nav-logo.png"
                  alt="Logo"
                  className="w-full h-full object-contain brightness-125 saturate-150"
                />
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex flex-col items-start leading-none gap-1">
                <span className="font-black text-2xl tracking-tighter text-white">MASTER WEB</span>
                <span className="text-[9px] font-black uppercase tracking-[0.5em] text-white/30">
                  OFFICIAL HUB 2026
                </span>
              </div>
            </button>

            <div className="hidden lg:flex items-center gap-2 p-1.5 rounded-[2rem] bg-white/[0.03] border border-white/5 backdrop-blur-3xl">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`relative px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-500 group ${isActive
                      ? 'text-white'
                      : 'text-white/40 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <span className="flex items-center gap-3 relative z-10">
                      <Icon
                        className={`w-4 h-4 transition-all duration-500 ${isActive ? 'text-sky-400 scale-125 rotate-12' : 'group-hover:text-white'
                          }`}
                      />
                      {t[item.key as keyof typeof t]}
                    </span>
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 via-white/5 to-transparent rounded-2xl animate-pulse" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href="https://wa.me/+18297702378"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-10 py-4 rounded-[2rem] font-black text-[11px] tracking-[0.3em] transition-all duration-700 overflow-hidden cinematic-glass hover:scale-105 active:scale-95"
              >
                <div className="relative flex items-center gap-3 text-white">
                  <Phone className="w-4 h-4 text-sky-400 group-hover:animate-shake" />
                  {t.contact}
                </div>
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-14 h-14 rounded-2xl cinematic-glass flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />

        <div
          className={`absolute top-0 right-0 w-80 max-w-full h-full cinematic-glass border-l border-white/5 transition-transform duration-500 rounded-l-[3rem] ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
          <div className="p-8 h-full flex flex-col">
            <div className="flex items-center justify-between mb-12">
              <div className="flex flex-col">
                <span className="font-black text-xl text-white tracking-tighter">{t.menu}</span>
                <span className="text-[9px] font-black text-white/20 tracking-widest uppercase">{t.nav}</span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-12 h-12 rounded-2xl cinematic-glass flex items-center justify-center text-white/40 hover:text-white transition-all"
                title="Cerrar menú"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 flex-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-left transition-all duration-500 group ${isActive
                      ? 'bg-white/10 text-white shadow-lg'
                      : 'text-white/40 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <Icon
                      className={`w-5 h-5 transition-transform duration-500 ${isActive ? 'scale-110 text-sky-400' : 'group-hover:scale-110'
                        }`}
                    />
                    <span className="font-black text-[11px] uppercase tracking-[0.2em]">
                      {t[item.key as keyof typeof t]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-3" />

            <div className="mt-8 pt-8 border-t border-white/5">
              <a
                href="https://wa.me/+18297702378"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 px-6 py-5 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.3em] transition-all duration-700 cinematic-glass text-white hover:scale-[1.02]"
              >
                <Phone className="w-4 h-4 text-sky-400" />
                {t.support}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
