
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
    onHistoryClick: () => void;
    userName: string;
}

const Hero: React.FC<HeroProps> = ({ onHistoryClick, userName }) => {
    const { t } = useLanguage();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const images = [
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=2073&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=2070&auto=format&fit=crop"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div class="relative w-full rounded-2xl overflow-hidden bg-gradient-to-r from-slate-900 to-blue-900 shadow-2xl min-h-[260px] flex items-center group transition-all duration-700">
            {images.map((img, index) => (
                <div 
                    key={index}
                    class={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                    style={{ backgroundImage: `url("${img}")`, filter: 'blur(4px) brightness(0.4)' }}
                ></div>
            ))}
            
            <div class="absolute inset-0 bg-gradient-to-r from-black/80 via-primary/10 to-transparent mix-blend-multiply z-0"></div>
            
            <div class="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-end justify-between w-full gap-6">
                <div class="max-w-3xl">
                    <div class="flex items-center gap-2 mb-3">
                        <span class="px-3 py-1 rounded-full bg-primary/20 text-blue-400 text-[10px] font-black tracking-widest uppercase border border-primary/30">
                            {t('hero.badge')}
                        </span>
                    </div>
                    <h1 class="text-3xl md:text-5xl font-black text-white mb-3 tracking-tighter drop-shadow-2xl animate-in fade-in slide-in-from-left-4 duration-700">
                        {t('hero.greeting')} {userName}.
                    </h1>
                    <p class="text-blue-100 text-xl font-medium drop-shadow-md max-w-xl">
                        {t('hero.sub')}
                    </p>
                </div>
                <div class="flex gap-3">
                    <button 
                        onClick={onHistoryClick}
                        class="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 font-bold py-3 px-6 rounded-xl transition-all text-sm flex items-center gap-2 shadow-xl hover:-translate-y-1"
                    >
                        <span class="material-symbols-outlined text-[20px]">history</span>
                        {t('hero.archives')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;
