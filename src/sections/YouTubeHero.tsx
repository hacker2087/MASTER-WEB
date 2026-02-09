import { useEffect, useRef, useState } from 'react';
import { Youtube, Sparkles, ChevronDown, Play, Users, Target } from 'lucide-react';
import { MANUAL_YOUTUBE_STATS } from '@/data/youtubeManualStats';

export function YouTubeHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [stats, setStats] = useState<{ subscribers: string; views: string } | null>(null);
    const [statsStatus, setStatsStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
    const YT_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY as string | undefined;
    const CHANNEL_ID = 'UCIXcQqUGAq04DJZYeWamlEw';

    useEffect(() => {
        const frame = requestAnimationFrame(() => setIsLoaded(true));

        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            const x = (clientX / innerWidth - 0.5) * 20;
            const y = (clientY / innerHeight - 0.5) * 20;
            setMousePos({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    useEffect(() => {
        if (!YT_API_KEY) return;
        const controller = new AbortController();
        const loadStats = async () => {
            setStatsStatus('loading');
            try {
                const url = `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${CHANNEL_ID}&key=${YT_API_KEY}`;
                const response = await fetch(url, { signal: controller.signal });
                if (!response.ok) throw new Error('stats');
                const data = await response.json();
                const statsPayload = data?.items?.[0]?.statistics;
                if (!statsPayload) throw new Error('stats');
                const hidden = Boolean(statsPayload.hiddenSubscriberCount);
                const format = (value: string) =>
                    new Intl.NumberFormat('es-DO').format(Number(value));
                setStats({
                    subscribers: hidden ? 'Ocultos' : format(statsPayload.subscriberCount),
                    views: format(statsPayload.viewCount),
                });
                setStatsStatus('ready');
            } catch {
                if (!controller.signal.aborted) {
                    setStatsStatus('error');
                }
            }
        };
        loadStats();
        return () => controller.abort();
    }, [YT_API_KEY]);

    const scrollToGallery = () => {
        const element = document.getElementById('videos');
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="inicio"
            ref={containerRef}
            className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-[#020202] pt-20"
        >
            {/* Background Cinematic Atmosphere */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 blur-[150px] animate-pulse-glow"
                    style={{ transform: `translate(calc(-50% + ${mousePos.x * 2}px), calc(-50% + ${mousePos.y * 2}px))` }}
                />
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(142,45,226,0.05),transparent_70%)]" />
                <div className="absolute inset-0 grid-pattern opacity-20" />
            </div>

            <div className="container relative z-10 px-4 mx-auto">
                <div className="flex flex-col items-center text-center">

                    {/* Channel Badge */}
                    <div
                        className={`inline-flex items-center gap-3 px-6 py-2 rounded-full cinematic-glass mb-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        <div className="relative">
                            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center animate-pulse">
                                <Youtube className="w-4 h-4 text-white fill-current" />
                            </div>
                            <div className="absolute inset-0 bg-red-500 blur-md opacity-50 rounded-full" />
                        </div>
                        <span className="text-xs font-black tracking-[0.3em] text-white/80">@the.master.ff207</span>
                    </div>

                    {/* Monumental Headline */}
                    <div className="relative mb-8">
                        <h1
                            className={`text-6xl md:text-8xl lg:text-[11rem] font-black leading-[0.9] tracking-tighter transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-90 blur-xl'
                                }`}
                        >
                            <span className="crystal-text block">CREADOR</span>
                            <span className="text-white block">THE MASTER FF207</span>
                        </h1>
                        {/* Subtle light streak */}
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent -rotate-12 blur-xl" />
                    </div>

                    {/* Subheadline with high legibility */}
                    <p
                        className={`text-lg md:text-2xl text-gray-400 max-w-2xl mb-12 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        Explorando los límites de la tecnología, el gaming y la innovación digital.
                        Bienvenido a <span className="text-white font-bold">THE MASTER FF207</span> oficial.
                    </p>

                    {/* Action Hub */}
                    <div
                        className={`flex flex-col sm:flex-row gap-6 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        <a
                            href="https://youtube.com/@the.master.ff207"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative px-10 py-5 bg-white text-black font-black text-lg rounded-[2rem] overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_20px_40px_rgba(255,255,255,0.1)]"
                        >
                            <div className="flex items-center gap-3">
                                SUSCRIBIRSE
                                <Play className="w-5 h-5 fill-current" />
                            </div>
                        </a>

                        <button
                            onClick={scrollToGallery}
                            className="group cinematic-glass px-10 py-5 text-white font-black text-lg rounded-[2rem] overflow-hidden hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
                        >
                            VER CONTENIDO
                        </button>
                    </div>

                    {/* Floating Channel Stats */}
                    <div
                        className={`grid grid-cols-2 md:grid-cols-3 gap-8 mt-24 max-w-4xl w-full transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        {[
                            {
                                icon: Users,
                                value: !YT_API_KEY
                                    ? MANUAL_YOUTUBE_STATS.subscribers
                                    : statsStatus === 'ready'
                                        ? stats?.subscribers ?? 'Sin datos'
                                        : statsStatus === 'error'
                                            ? 'Sin datos'
                                            : 'Cargando',
                                label: 'COMUNIDAD',
                            },
                            {
                                icon: Target,
                                value: !YT_API_KEY
                                    ? MANUAL_YOUTUBE_STATS.views
                                    : statsStatus === 'ready'
                                        ? stats?.views ?? 'Sin datos'
                                        : statsStatus === 'error'
                                            ? 'Sin datos'
                                            : 'Cargando',
                                label: 'REPRODUCCIONES',
                            },
                            { icon: Sparkles, value: 'MASTER', label: 'PREMIUM' },
                        ].map((stat, i) => (
                            <div key={i} className="flex flex-col items-center group cursor-default">
                                <div className="w-12 h-12 rounded-2xl cinematic-glass flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                                    <stat.icon className="w-5 h-5 text-purple-400" />
                                </div>
                                <div className="text-3xl font-black text-white">{stat.value}</div>
                                <div className="text-[10px] font-bold text-gray-500 tracking-[0.3em]">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            {/* Floating Scroll Indicator */}
            <div
                className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-50' : 'opacity-0'
                    }`}
            >
                <button
                    onClick={scrollToGallery}
                    className="flex flex-col items-center gap-2 hover:opacity-100 transition-opacity"
                >
                    <span className="text-[10px] font-black tracking-widest text-white/60">PRÓXIMO NIVEL</span>
                    <ChevronDown className="w-5 h-5 animate-bounce text-purple-500" />
                </button>
            </div>

        </section>
    );
}
