import { useEffect, useState } from 'react';
import { Play, Eye, Clock, Youtube, ExternalLink } from 'lucide-react';

const FEATURED_VIDEOS = [
    {
        id: 'RPn_Yx7L5qQ',
        title: 'Video de YouTube',
        views: '',
        date: '',
        thumb: 'https://i.ytimg.com/vi/RPn_Yx7L5qQ/hqdefault.jpg',
        duration: '',
        url: 'https://youtu.be/RPn_Yx7L5qQ'
    },
    {
        id: '_YZsykdXEDQ',
        title: 'Video de YouTube',
        views: '',
        date: '',
        thumb: 'https://i.ytimg.com/vi/_YZsykdXEDQ/hqdefault.jpg',
        duration: '',
        url: 'https://youtu.be/_YZsykdXEDQ'
    },
    {
        id: 'dYMjaMl5D8k',
        title: 'Video de YouTube',
        views: '',
        date: '',
        thumb: 'https://i.ytimg.com/vi/dYMjaMl5D8k/hqdefault.jpg',
        duration: '',
        url: 'https://youtu.be/dYMjaMl5D8k'
    },
    {
        id: 'dsbrLY2YjOg',
        title: 'Video de YouTube',
        views: '',
        date: '',
        thumb: 'https://i.ytimg.com/vi/dsbrLY2YjOg/hqdefault.jpg',
        duration: '',
        url: 'https://youtu.be/dsbrLY2YjOg'
    }
];

export function VideoGallery() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1 }
        );

        const el = document.getElementById('videos');
        if (el) observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="videos" className="section relative bg-black overflow-hidden py-32">
            <div className="container relative z-10 px-4 mx-auto">

                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
                    <div className={`max-w-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="h-[1px] w-12 bg-sky-500" />
                            <span className="text-xs font-black tracking-[0.3em] text-sky-400 uppercase">Contenido Exclusivo</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
                            ÚLTIMOS <br /> <span className="crystal-text">LANZAMIENTOS</span>
                        </h2>
                    </div>

                    <a
                        href="https://youtube.com/@the.master.ff207"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex items-center gap-4 px-8 py-4 cinematic-glass rounded-2xl hover:bg-white/5 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <Youtube className="w-6 h-6 text-red-500" />
                        <span className="font-bold text-white uppercase tracking-widest text-sm">Canal Principal</span>
                        <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                    </a>
                </div>

                {/* Video Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {FEATURED_VIDEOS.map((video, i) => (
                        <a
                            key={video.id}
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`video-card group transition-all duration-1000`}
                            style={{ transitionDelay: `${i * 150}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(40px)' }}
                        >
                            {/* Thumbnail Container */}
                            <div className="relative aspect-video overflow-hidden">
                                <img
                                    src={video.thumb}
                                    alt={video.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="video-card-overlay" />

                                {/* Play Button Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-xl border border-white/30 transform scale-75 group-hover:scale-100 transition-transform duration-500">
                                        <Play className="w-8 h-8 text-white fill-current" />
                                    </div>
                                </div>

                                {/* Duration Badge */}
                                {video.duration && (
                                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/80 backdrop-blur-sm text-[10px] font-black text-white rounded-md border border-white/10">
                                        {video.duration}
                                    </div>
                                )}
                            </div>

                            {/* Info Area */}
                            <div className="p-6">
                                <h3 className="text-white font-bold text-lg mb-4 line-clamp-2 min-h-[3.5rem] group-hover:text-sky-400 transition-colors">
                                    {video.title}
                                </h3>

                                <div className="flex items-center justify-between mt-auto">
                                    {video.views || video.date ? (
                                        <div className="flex items-center gap-4 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                                            {video.views && (
                                                <div className="flex items-center gap-1.5">
                                                    <Eye className="w-3 h-3" />
                                                    {video.views}
                                                </div>
                                            )}
                                            {video.date && (
                                                <div className="flex items-center gap-1.5">
                                                    <Clock className="w-3 h-3" />
                                                    {video.date}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
                                            Video oficial
                                        </div>
                                    )}

                                    <div className="w-8 h-8 rounded-lg cinematic-glass flex items-center justify-center group-hover:bg-sky-500/20 group-hover:border-sky-500/50 transition-all">
                                        <Youtube className="w-4 h-4 text-white/20 group-hover:text-red-500 transition-colors" />
                                    </div>
                                </div>
                            </div>

                            {/* Hover Light Effect */}
                            <div className="absolute -inset-0.5 bg-gradient-to-tr from-sky-500 to-blue-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity pointer-events-none" />
                        </a>
                    ))}
                </div>

                {/* Experience Background Deco */}
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent -rotate-6" />
            </div>
        </section>
    );
}
