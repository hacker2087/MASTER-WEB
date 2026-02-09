import {
  Heart,
  MapPin,
  Phone,
  ExternalLink,
  Flag,
  Shield,
  Code
} from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    servicios: [
      { label: 'Resúmenes Académicos', href: '#tienda' },
      { label: 'Trabajos Digitales', href: '#tienda' },
      { label: 'Diseño Gráfico', href: '#tienda' },
      { label: 'Edición de Contenido', href: '#tienda' },
    ],
    navegacion: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Historia RD', href: '#historia' },
      { label: 'Tienda MASTER', href: '#tienda' },
      { label: 'IA Exclusiva', href: '#ia' },
    ],
    legal: [
      { label: 'Términos de Servicio', href: '#terminos' },
      { label: 'Política de Privacidad', href: '#privacidad' },
      { label: 'Garantía de Calidad', href: '#garantia' },
    ]
  };

  return (
    <footer className="relative bg-black text-white pt-32 pb-16 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full -z-0" />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Identity */}
          <div className="space-y-10">
            <div className="flex items-center gap-5 group">
              <div className="relative w-16 h-16 cinematic-glass rounded-2xl flex items-center justify-center p-3 border-white/5 hover:scale-110 transition-transform duration-700 shadow-ultra">
                <img src="./logo.png" alt="Logo" className="w-full h-full object-contain brightness-125 saturate-150" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-black text-3xl tracking-tighter text-white">MASTER WEB</span>
                <span className="text-[10px] font-black text-sky-400 tracking-[0.5em] uppercase">RD • 2026</span>
              </div>
            </div>

            <p className="text-white/40 leading-relaxed font-medium text-sm max-w-xs uppercase tracking-tighter">
              Elevando el estándar digital en República Dominicana. Creatividad, tecnología y excelencia sin compromisos.
            </p>

            <div className="flex gap-4">
              <a
                href="https://wa.me/+18297702378"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 cinematic-glass rounded-2xl flex items-center justify-center text-white/30 hover:text-white hover:scale-110 transition-all duration-700"
              >
                <Phone className="w-6 h-6" />
              </a>
              <div className="w-14 h-14 cinematic-glass rounded-2xl flex items-center justify-center text-white/20">
                <MapPin className="w-6 h-6" />
              </div>
            </div>
          </div>

          {[
            { title: 'SERVICIOS', links: footerLinks.servicios, icon: Flag, accent: 'text-blue-500' },
            { title: 'NAVEGACIÓN', links: footerLinks.navegacion, icon: ExternalLink, accent: 'text-sky-500' },
            { title: 'LEGAL', links: footerLinks.legal, icon: Shield, accent: 'text-red-500' }
          ].map((col) => (
            <div key={col.title}>
              <div className="flex items-center gap-3 mb-12">
                <col.icon className={`w-4 h-4 ${col.accent}`} />
                <h4 className="text-[10px] font-black tracking-[0.5em] text-white/20 uppercase">{col.title}</h4>
              </div>
              <ul className="space-y-6">
                {col.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className="text-white/30 hover:text-white transition-all duration-500 font-bold text-sm tracking-tight flex items-center gap-4 group"
                    >
                      <span className="w-1 h-px bg-white/10 group-hover:w-6 group-hover:bg-sky-500 transition-all duration-500" />
                      {link.label.toUpperCase()}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Dynamic Bottom Bar */}
        <div className="pt-20 border-t border-white/5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Copyright & Location */}
            <div className="flex flex-col items-center lg:items-start gap-5">
              <div className="flex items-center gap-4 cinematic-glass px-6 py-3 rounded-full border-white/5">
                <div className="w-8 h-5 rounded-[3px] shadow-lg overflow-hidden">
                  <svg viewBox="0 0 48 30" className="w-full h-full" aria-hidden="true">
                    <rect width="48" height="30" fill="#ffffff" />
                    <rect x="0" y="0" width="22" height="13" fill="#002D62" />
                    <rect x="26" y="0" width="22" height="13" fill="#CE1126" />
                    <rect x="0" y="17" width="22" height="13" fill="#CE1126" />
                    <rect x="26" y="17" width="22" height="13" fill="#002D62" />
                    <rect x="22" y="0" width="4" height="30" fill="#ffffff" />
                    <rect x="0" y="13" width="48" height="4" fill="#ffffff" />
                    <circle cx="24" cy="15" r="3.2" fill="#0b4d2e" />
                    <rect x="21.2" y="12.2" width="5.6" height="5.6" fill="#ffffff" />
                    <rect x="22.1" y="13.1" width="3.8" height="3.8" fill="#CE1126" />
                  </svg>
                </div>
                <span className="text-[11px] font-black tracking-[0.3em] text-white/50 uppercase">República Dominicana</span>
              </div>
              <p className="text-[10px] font-black text-white/10 tracking-[0.4em] uppercase">
                © {currentYear} MASTER ENTERPRISE. TODOS LOS DERECHOS RESERVADOS.
              </p>
            </div>

            {/* Central Heartbeat */}
            <div className="flex items-center gap-6 text-white/10">
              <span className="h-px w-12 bg-white/5 hidden sm:block" />
              <div className="flex items-center gap-3">
                <Heart className="w-4 h-4 text-red-600 animate-pulse fill-red-600/20" />
                <span className="text-[11px] font-black tracking-[0.4em] uppercase">Passion for Excellence</span>
              </div>
              <span className="h-px w-12 bg-white/5 hidden sm:block" />
            </div>

            {/* Tech Badge */}
            <div className="flex items-center gap-8">
              <div className="flex flex-col items-end gap-1">
                <span className="text-[9px] font-black text-white/10 tracking-[0.5em] uppercase">Powered By</span>
                <span className="text-sm font-black text-white tracking-widest uppercase crystal-text">THE MASTER FF207</span>
              </div>
              <div className="w-12 h-12 cinematic-glass rounded-2xl flex items-center justify-center border-white/5 shadow-ultra">
                <Code className="w-5 h-5 text-sky-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}



