import React, { useState, useRef, useEffect } from 'react';
import { generateVideo } from '../services/geminiService';

interface VideoStudioProps {
    onBack: () => void;
}

const VideoStudio: React.FC<VideoStudioProps> = ({ onBack }) => {
    // Core Logic States
    const [prompt, setPrompt] = useState('');
    const [visualStyle, setVisualStyle] = useState('Cinématique');
    const [narrativeTone, setNarrativeTone] = useState('Dramatique & Intense');
    const [duration, setDuration] = useState('30 secondes (Standard)');
    const [voice, setVoice] = useState('Marie (FR - Féminin)');
    const [music, setMusic] = useState('Epic Orchestral');
    
    // File & Generation States
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageBase64, setImageBase64] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [hasApiKey, setHasApiKey] = useState(false);
    
    const fileInputRef = useRef<HTMLInputElement>(null);

    // API Key Check
    useEffect(() => {
        const checkKey = async () => {
            if ((window as any).aistudio) {
                const has = await (window as any).aistudio.hasSelectedApiKey();
                setHasApiKey(has);
            } else {
                setHasApiKey(true);
            }
        };
        checkKey();
    }, []);

    const handleSelectKey = async () => {
        if ((window as any).aistudio) {
            await (window as any).aistudio.openSelectKey();
            setHasApiKey(true);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onload = (ev) => setImageBase64(ev.target?.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleGenerate = async () => {
        if (!prompt && !imageFile) return;
        setIsGenerating(true);
        setVideoUrl(null);

        let rawBase64 = undefined;
        if (imageBase64) {
            rawBase64 = imageBase64.split(',')[1];
        }

        // Enhance prompt with UI settings for the model
        const fullPrompt = `${prompt}. Visual Style: ${visualStyle}. Tone: ${narrativeTone}. Music Mood: ${music}.`;

        try {
            const url = await generateVideo(fullPrompt, '16:9', rawBase64, imageFile?.type);
            setVideoUrl(url);
        } catch (error: any) {
            console.error("Video Generation Failed", error);
            if (error?.status === 404 || (error?.message && error?.message.includes("Requested entity was not found")) || error?.code === 404) {
                setHasApiKey(false);
            } else {
                alert("Une erreur est survenue lors de la génération de la vidéo.");
            }
        } finally {
            setIsGenerating(false);
        }
    };

    const visualStyles = [
        { id: 'Cinématique', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZpt108KZeDEgjmojjOTUrDnJiLIx23jwu5T3os4-oj30l5wFRZw-nLv6ORwtO6qrhM33bC9eIL954FAoGt-FmEvKyDPNg_fn6vIui8P-4fZVMZPdTPVGOUoIaEG9y8_aN2CSEeVxQj2t8WH4_-c0wtW8C4mNE-B6z4GYg7mN1YDyScHf3dy1Yk6cuAbd3EnDk1YVR-ppR4ZHEeFlu99mUbqCQ7xCcwCGeLvAD6RfSJ7vDgShRoejVJ7msECLiV1bR1D7pmu3s29oh' },
        { id: 'Animé', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD47jkdtWAAhbDJ9mVNiMp0bFlwRtynMm2bMzCFUEuLobM2kNfLQZLYRfw4p8aq8YWLSyW1QvOy1Ck57zv64jVmGP6oZWN0MDJyYQsKRpE9wv_hp-uCC7ox9nuuNZ-giijk-_yu_4xcKop9ocFMiHpeju2u7GtHlcGdzDu_dg-1P2IoWEQXVfXX5LPeIDX9299MGuumaGU3P3OjHxj5z-WsU8zzXhREG1_QWQealiHJeNvbVFvHMvIoZF91illwnlDv7my7pD6FCzPQ' },
        { id: 'Réalisme', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClfPW6MmCnmLS2kH_2qS3pfISZLgBkeEBB1enn1ZaN-2tptoproGGDUn0E2JCbXer80p3b6svmqb99Dtw5N9zsIXeqlVJKnGEEQ0TveDh5NtIiZQDYiKm1ziqtT_EUfQK7zjiHwRi8uek5TpoRozObBXDdl6iRJEv68nLLg-0BBQYtRzQvV5UHOQMVQcynJg0ASjEMbz0nAntXmZi0Oh15b0vcGnAgi-eitB4fVoZaN9hLdB9nKfwtkw2QC-4VjkTBRJO4yVhTTzp7' },
        { id: 'Autre', icon: 'add' }
    ];

    return (
        <div class="fixed inset-0 z-50 bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display min-h-screen flex flex-col overflow-x-hidden animate-in fade-in duration-300">
            {/* Top Navigation Bar */}
            <header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-[#232f48] bg-surface-light dark:bg-[#111722]/80 backdrop-blur-md px-6 py-3 lg:px-10">
                <div class="flex items-center gap-4 cursor-pointer" onClick={onBack}>
                    <div class="size-8 text-primary">
                        <svg class="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path clipRule="evenodd" d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z" fill="currentColor" fillRule="evenodd"></path>
                            <path clipRule="evenodd" d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z" fill="currentColor" fillRule="evenodd"></path>
                        </svg>
                    </div>
                    <h2 class="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight">Polisia</h2>
                </div>
                <nav class="hidden lg:flex flex-1 justify-center gap-8">
                    <a onClick={onBack} class="text-slate-500 dark:text-[#92a4c9] hover:text-primary dark:hover:text-white text-sm font-medium transition-colors cursor-pointer">Accueil</a>
                    <a class="text-primary dark:text-white text-sm font-bold border-b-2 border-primary pb-0.5 cursor-pointer">Générateur Vidéo</a>
                    <a class="text-slate-500 dark:text-[#92a4c9] hover:text-primary dark:hover:text-white text-sm font-medium transition-colors cursor-pointer">Archives</a>
                </nav>
                <div class="flex items-center gap-4">
                    <button onClick={onBack} class="p-2 hover:bg-slate-100 dark:hover:bg-[#232f48] rounded-full transition-colors text-slate-500 dark:text-white">
                        <span class="material-symbols-outlined text-[20px]">close</span>
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main class="flex-1 w-full max-w-[1600px] mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 relative">
                
                {/* API Key Blocking Overlay */}
                {!hasApiKey && (
                    <div class="absolute inset-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center rounded-2xl">
                        <div class="max-w-md bg-white dark:bg-[#192233] p-8 rounded-2xl shadow-2xl border border-gray-200 dark:border-[#324467]">
                            <div class="size-16 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-4 mx-auto">
                                <span class="material-symbols-outlined text-3xl">lock</span>
                            </div>
                            <h3 class="text-xl font-bold mb-2">Accès Veo Requis</h3>
                            <p class="text-sm text-slate-500 dark:text-gray-400 mb-6">
                                Pour générer des vidéos haute qualité avec le modèle Veo, vous devez connecter une clé API liée à un projet Google Cloud facturable.
                            </p>
                            <button 
                                onClick={handleSelectKey}
                                class="w-full px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover transition-colors flex items-center justify-center gap-2"
                            >
                                <span class="material-symbols-outlined">key</span>
                                Sélectionner une clé
                            </button>
                        </div>
                    </div>
                )}

                {/* Left Column: Configuration */}
                <div class={`lg:col-span-5 flex flex-col gap-6 ${!hasApiKey ? 'blur-sm pointer-events-none' : ''}`}>
                    {/* Breadcrumbs */}
                    <div class="flex flex-wrap items-center gap-2 text-sm">
                        <a onClick={onBack} class="text-slate-500 dark:text-[#92a4c9] hover:underline cursor-pointer">Accueil</a>
                        <span class="text-slate-400 dark:text-[#526079] material-symbols-outlined text-xs">chevron_right</span>
                        <a onClick={onBack} class="text-slate-500 dark:text-[#92a4c9] hover:underline cursor-pointer">Outils IA</a>
                        <span class="text-slate-400 dark:text-[#526079] material-symbols-outlined text-xs">chevron_right</span>
                        <span class="text-slate-900 dark:text-white font-medium">Studio Vidéo</span>
                    </div>
                    {/* Page Heading */}
                    <div>
                        <h1 class="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">Génération de Vidéo</h1>
                        <p class="text-slate-500 dark:text-[#92a4c9] text-base">Créez des vidéos professionnelles à partir de texte en quelques secondes.</p>
                    </div>
                    
                    {/* Main Input Form */}
                    <div class="flex flex-col gap-6 bg-surface-light dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-[#232f48] shadow-sm">
                        {/* Prompt Input */}
                        <div class="flex flex-col gap-2">
                            <div class="flex justify-between items-center">
                                <label class="text-sm font-bold text-slate-700 dark:text-white uppercase tracking-wider">Script / Prompt Détaillé</label>
                                <button class="text-primary text-xs font-semibold flex items-center gap-1 hover:text-primary/80">
                                    <span class="material-symbols-outlined text-base">auto_awesome</span>
                                    Améliorer avec IA
                                </button>
                            </div>
                            <div class="relative group">
                                <textarea 
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    class="w-full h-40 bg-slate-50 dark:bg-[#111722] border border-slate-200 dark:border-[#324467] rounded-xl p-4 text-base text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#526079] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all shadow-inner" 
                                    placeholder="Décrivez la scène, les personnages, l'atmosphère et l'action en détail. Ex: 'Un plan drone cinématographique au-dessus d'une ville futuriste la nuit, avec des néons bleus et roses reflétant sur la pluie...'"
                                ></textarea>
                                <div class="absolute bottom-3 right-3 text-xs text-slate-400 dark:text-[#526079] bg-slate-100 dark:bg-[#232f48] px-2 py-1 rounded-md">
                                    {prompt.length}/2000
                                </div>
                            </div>
                        </div>
                        <div class="h-px bg-slate-200 dark:bg-[#232f48] w-full"></div>
                        
                        {/* Visual Style Selection */}
                        <div class="flex flex-col gap-3">
                            <label class="text-sm font-bold text-slate-700 dark:text-white uppercase tracking-wider">Style Visuel</label>
                            <div class="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                {visualStyles.map((style) => (
                                    <button 
                                        key={style.id}
                                        onClick={() => setVisualStyle(style.id)}
                                        class={`flex flex-col items-center gap-2 p-2 rounded-xl border-2 transition-all group ${visualStyle === style.id ? 'border-primary bg-primary/10' : 'border-transparent hover:border-slate-300 dark:hover:border-[#324467] hover:bg-slate-50 dark:hover:bg-[#111722]'}`}
                                    >
                                        <div class="w-full aspect-video rounded-lg bg-cover bg-center overflow-hidden relative bg-slate-200 dark:bg-[#111722] flex items-center justify-center text-slate-400" style={style.img ? { backgroundImage: `url('${style.img}')` } : {}}>
                                            {style.img && <div class={`absolute inset-0 bg-primary/20 transition-colors ${visualStyle === style.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}></div>}
                                            {style.icon && <span class="material-symbols-outlined">{style.icon}</span>}
                                        </div>
                                        <span class={`text-xs font-bold ${visualStyle === style.id ? 'text-primary' : 'text-slate-600 dark:text-slate-400'}`}>{style.id}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Advanced Settings Grid */}
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Narrative Tone */}
                            <div class="flex flex-col gap-2">
                                <label class="text-xs font-bold text-slate-500 dark:text-[#92a4c9] uppercase">Ton Narratif</label>
                                <div class="relative">
                                    <select 
                                        value={narrativeTone}
                                        onChange={(e) => setNarrativeTone(e.target.value)}
                                        class="w-full appearance-none bg-slate-50 dark:bg-[#111722] border border-slate-200 dark:border-[#324467] text-slate-900 dark:text-white rounded-lg py-2.5 px-3 pr-8 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm font-medium"
                                    >
                                        <option>Dramatique & Intense</option>
                                        <option>Informatif & Neutre</option>
                                        <option>Enjoué & Dynamique</option>
                                    </select>
                                    <span class="material-symbols-outlined absolute right-2.5 top-2.5 text-slate-400 pointer-events-none text-lg">expand_more</span>
                                </div>
                            </div>
                            {/* Duration */}
                            <div class="flex flex-col gap-2">
                                <label class="text-xs font-bold text-slate-500 dark:text-[#92a4c9] uppercase">Durée Estimée</label>
                                <div class="relative">
                                    <select 
                                        value={duration}
                                        onChange={(e) => setDuration(e.target.value)}
                                        class="w-full appearance-none bg-slate-50 dark:bg-[#111722] border border-slate-200 dark:border-[#324467] text-slate-900 dark:text-white rounded-lg py-2.5 px-3 pr-8 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm font-medium"
                                    >
                                        <option>15 secondes (Short)</option>
                                        <option>30 secondes (Standard)</option>
                                        <option>60 secondes (Long)</option>
                                    </select>
                                    <span class="material-symbols-outlined absolute right-2.5 top-2.5 text-slate-400 pointer-events-none text-lg">timer</span>
                                </div>
                            </div>
                            {/* Voiceover */}
                            <div class="flex flex-col gap-2">
                                <label class="text-xs font-bold text-slate-500 dark:text-[#92a4c9] uppercase">Voix Off</label>
                                <div class="flex gap-2">
                                    <div class="relative flex-1">
                                        <select 
                                            value={voice}
                                            onChange={(e) => setVoice(e.target.value)}
                                            class="w-full appearance-none bg-slate-50 dark:bg-[#111722] border border-slate-200 dark:border-[#324467] text-slate-900 dark:text-white rounded-lg py-2.5 px-3 pr-8 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm font-medium"
                                        >
                                            <option>Marie (FR - Féminin)</option>
                                            <option>Thomas (FR - Masculin)</option>
                                            <option>Sarah (EN - Féminin)</option>
                                        </select>
                                        <span class="material-symbols-outlined absolute right-2.5 top-2.5 text-slate-400 pointer-events-none text-lg">mic</span>
                                    </div>
                                    <button class="flex items-center justify-center p-2.5 rounded-lg border border-slate-200 dark:border-[#324467] bg-slate-50 dark:bg-[#111722] text-primary hover:bg-slate-100 dark:hover:bg-[#232f48]">
                                        <span class="material-symbols-outlined text-lg">play_arrow</span>
                                    </button>
                                </div>
                            </div>
                            {/* Music */}
                            <div class="flex flex-col gap-2">
                                <label class="text-xs font-bold text-slate-500 dark:text-[#92a4c9] uppercase">Musique de Fond</label>
                                <div class="relative">
                                    <select 
                                        value={music}
                                        onChange={(e) => setMusic(e.target.value)}
                                        class="w-full appearance-none bg-slate-50 dark:bg-[#111722] border border-slate-200 dark:border-[#324467] text-slate-900 dark:text-white rounded-lg py-2.5 px-3 pr-8 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm font-medium"
                                    >
                                        <option>Epic Orchestral</option>
                                        <option>Lo-Fi Beats</option>
                                        <option>Corporate Uplifting</option>
                                        <option>Pas de musique</option>
                                    </select>
                                    <span class="material-symbols-outlined absolute right-2.5 top-2.5 text-slate-400 pointer-events-none text-lg">music_note</span>
                                </div>
                            </div>
                        </div>

                        {/* Asset Upload */}
                        <div class="flex flex-col gap-2">
                            <label class="text-xs font-bold text-slate-500 dark:text-[#92a4c9] uppercase">Actifs Visuels Spécifiques (Optionnel)</label>
                            <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*" />
                            <div 
                                onClick={() => fileInputRef.current?.click()}
                                class="border-2 border-dashed border-slate-300 dark:border-[#324467] rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors cursor-pointer bg-slate-50/50 dark:bg-[#111722]/50"
                            >
                                <span class="material-symbols-outlined text-3xl text-slate-400">{imageBase64 ? 'check_circle' : 'cloud_upload'}</span>
                                <p class="text-xs text-slate-500 dark:text-[#92a4c9]">{imageBase64 ? 'Image chargée avec succès' : 'Glissez-déposez vos logos ou images ici'}</p>
                            </div>
                        </div>

                        {/* Generate Button */}
                        <button 
                            onClick={handleGenerate}
                            disabled={isGenerating || (!prompt && !imageFile)}
                            class="mt-2 w-full bg-primary hover:bg-blue-600 text-white font-bold text-lg py-3 px-6 rounded-xl shadow-[0_0_20px_rgba(19,91,236,0.3)] transition-all hover:shadow-[0_0_30px_rgba(19,91,236,0.5)] active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isGenerating ? (
                                <span class="material-symbols-outlined animate-spin">sync</span>
                            ) : (
                                <span class="material-symbols-outlined">movie_filter</span>
                            )}
                            {isGenerating ? "Génération..." : "Générer la Vidéo"}
                        </button>
                    </div>
                </div>

                {/* Right Column: Results & Interaction */}
                <div class={`lg:col-span-7 flex flex-col gap-6 ${!hasApiKey ? 'blur-sm pointer-events-none' : ''}`}>
                    {/* Result Container */}
                    <div class="flex flex-col bg-surface-light dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-[#232f48] shadow-sm overflow-hidden h-full">
                        {/* Video Header */}
                        <div class="flex items-center justify-between p-4 border-b border-slate-200 dark:border-[#232f48]">
                            <div class="flex items-center gap-3">
                                <div class="size-2 rounded-full bg-green-500 animate-pulse"></div>
                                <span class="font-bold text-slate-700 dark:text-white text-sm">Aperçu du Rendu</span>
                            </div>
                            <div class="flex gap-2">
                                <button class="text-xs font-bold text-slate-500 dark:text-[#92a4c9] hover:text-slate-900 dark:hover:text-white flex items-center gap-1 px-3 py-1.5 rounded-lg border border-transparent hover:bg-slate-100 dark:hover:bg-[#232f48] transition-colors">
                                    <span class="material-symbols-outlined text-base">history</span>
                                    Historique
                                </button>
                            </div>
                        </div>

                        {/* Video Player Placeholder */}
                        <div class="relative w-full aspect-video bg-black group">
                            {videoUrl ? (
                                <video controls autoPlay loop className="w-full h-full object-contain">
                                    <source src={videoUrl} type="video/mp4" />
                                    Votre navigateur ne supporte pas la vidéo.
                                </video>
                            ) : (
                                <div class="absolute inset-0 flex flex-col items-center justify-center bg-[#0d121c]">
                                    <div class="flex flex-col items-center gap-4 p-8 text-center max-w-md">
                                        <div class="size-20 rounded-full bg-[#1e2a3f] flex items-center justify-center text-primary mb-2">
                                            <span class="material-symbols-outlined text-4xl">{isGenerating ? 'sync' : 'video_library'}</span>
                                        </div>
                                        <h3 class="text-white text-xl font-bold">{isGenerating ? 'Création en cours...' : 'Prêt à créer ?'}</h3>
                                        <p class="text-[#92a4c9] text-sm leading-relaxed">
                                            {isGenerating 
                                                ? "L'IA transforme votre script en vidéo. Cela peut prendre 1 à 2 minutes." 
                                                : "Configurez vos paramètres à gauche et lancez la génération. L'IA de Polisia transformera votre script en une vidéo captivante en quelques instants."
                                            }
                                        </p>
                                    </div>
                                    {isGenerating && (
                                        <div class="absolute bottom-0 left-0 right-0 h-1 bg-[#232f48]">
                                            <div class="h-full w-[40%] bg-gradient-to-r from-primary to-blue-400 animate-[shimmer_2s_infinite]"></div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Video Actions */}
                        <div class="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#111722] border-t border-slate-200 dark:border-[#232f48]">
                            <div class="flex gap-4">
                                <button 
                                    disabled={!videoUrl}
                                    class="text-slate-400 dark:text-[#526079] disabled:cursor-not-allowed hover:text-slate-900 dark:hover:text-white flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border border-slate-200 dark:border-[#324467] transition-colors"
                                >
                                    <span class="material-symbols-outlined">download</span>
                                    Télécharger
                                </button>
                                <button 
                                    disabled={!videoUrl}
                                    class="text-slate-400 dark:text-[#526079] disabled:cursor-not-allowed hover:text-slate-900 dark:hover:text-white flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border border-slate-200 dark:border-[#324467] transition-colors"
                                >
                                    <span class="material-symbols-outlined">share</span>
                                    Partager
                                </button>
                            </div>
                            <div class="text-xs text-slate-400 dark:text-[#526079] font-mono">
                                00:00 / {duration.split(' ')[0]}
                            </div>
                        </div>

                        {/* AI Chat / Editor Section */}
                        <div class="flex-1 flex flex-col border-t border-slate-200 dark:border-[#232f48]">
                            <div class="flex-1 p-6 overflow-y-auto min-h-[200px] flex flex-col gap-4">
                                {/* System Message */}
                                <div class="flex gap-3">
                                    <div class="size-8 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg flex-shrink-0">
                                        <span class="material-symbols-outlined text-white text-sm">smart_toy</span>
                                    </div>
                                    <div class="flex flex-col gap-1 max-w-[85%]">
                                        <span class="text-xs font-bold text-slate-500 dark:text-[#92a4c9]">Assistant Polisia</span>
                                        <div class="bg-slate-100 dark:bg-[#232f48] text-slate-800 dark:text-white text-sm p-3 rounded-2xl rounded-tl-none leading-relaxed">
                                            Bonjour ! Je suis votre assistant vidéo. Une fois la vidéo générée, vous pourrez me demander des modifications comme <span class="text-primary italic">"Change la musique pour quelque chose de plus triste"</span> ou <span class="text-primary italic">"Ajoute des sous-titres en jaune"</span>.
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Chat Input */}
                            <div class="p-4 bg-white dark:bg-surface-dark border-t border-slate-200 dark:border-[#232f48]">
                                <div class="relative flex items-center gap-2">
                                    <button class="p-2 text-slate-400 hover:text-primary transition-colors">
                                        <span class="material-symbols-outlined">add_circle</span>
                                    </button>
                                    <input 
                                        class="flex-1 bg-slate-50 dark:bg-[#111722] text-slate-900 dark:text-white rounded-full py-3 px-5 border border-slate-200 dark:border-[#324467] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-slate-400 dark:placeholder:text-[#526079] text-sm" 
                                        placeholder="Demander une modification à l'IA..." 
                                        type="text"
                                    />
                                    <button class="absolute right-2 p-2 bg-primary text-white rounded-full hover:bg-blue-600 transition-colors shadow-md">
                                        <span class="material-symbols-outlined text-sm">arrow_upward</span>
                                    </button>
                                </div>
                                <div class="mt-2 text-center">
                                    <span class="text-[10px] text-slate-400 dark:text-[#526079]">L'IA peut faire des erreurs. Vérifiez les informations importantes.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default VideoStudio;