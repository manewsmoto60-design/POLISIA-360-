import React, { useState } from 'react';
import { searchWeb } from '../services/geminiService';

interface WebSearchAgentProps {
    onBack: () => void;
}

const WebSearchAgent: React.FC<WebSearchAgentProps> = ({ onBack }) => {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<{text: string, sources: any[]} | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [activeTab, setActiveTab] = useState<'synthesis' | 'sources' | 'gallery'>('synthesis');

    const handleSearch = async () => {
        if (!query.trim()) return;
        setIsLoading(true);
        const data = await searchWeb(query);
        setResult(data);
        setIsLoading(false);
        setActiveTab('synthesis');
    };

    const handleDownloadSource = (content: string, filename: string) => {
        const element = document.createElement("a");
        const file = new Blob([content], {type: 'text/plain'});
        element.href = URL.createObjectURL(file);
        element.download = filename;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    return (
        <div class="bg-gray-950 min-h-screen flex flex-col font-jakarta text-gray-200 overflow-hidden animate-in fade-in duration-300">
            {/* Professional Terminal Header */}
            <header class="border-b border-gray-800 bg-gray-900/90 backdrop-blur-md sticky top-0 z-50">
                <div class="max-w-[1800px] mx-auto px-6 h-16 flex items-center justify-between">
                    <div class="flex items-center gap-6">
                        <button 
                            onClick={onBack} 
                            class="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                        >
                            <span class="material-symbols-outlined text-[20px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
                            <span class="text-sm font-medium">Retour</span>
                        </button>
                        <div class="h-6 w-px bg-gray-800"></div>
                        <h1 class="text-lg font-bold text-white flex items-center gap-3">
                            <div class="size-8 rounded bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-900/50">
                                <span class="material-symbols-outlined text-white text-[20px]">travel_explore</span>
                            </div>
                            Polisia Research
                            <span class="px-2 py-0.5 rounded text-[10px] bg-gray-800 text-gray-400 font-mono tracking-wider border border-gray-700">PRO v3.0</span>
                        </h1>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-900 border border-gray-800">
                            <span class="size-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span class="text-xs font-mono text-gray-400">INDEX: 2024 - 2050</span>
                        </div>
                    </div>
                </div>
            </header>

            <main class="flex-1 flex overflow-hidden">
                {/* Sidebar History / Context */}
                <aside class="hidden lg:flex w-80 flex-col border-r border-gray-800 bg-gray-900/50">
                    <div class="p-6">
                        <h3 class="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Contexte Temporel</h3>
                        <div class="space-y-4">
                            <div class="relative pt-6 pb-2">
                                <div class="h-1 w-full bg-gray-800 rounded-full"></div>
                                <div class="absolute top-0 left-0 w-full flex justify-between text-[10px] text-gray-500 font-mono">
                                    <span>ACTUEL</span>
                                    <span>PROJECTION</span>
                                    <span>2050</span>
                                </div>
                                <div class="absolute top-5 left-1/4 -translate-x-1/2 size-3 bg-blue-500 rounded-full border-2 border-gray-900 shadow-md"></div>
                            </div>
                            <p class="text-xs text-gray-400 leading-relaxed">
                                Le moteur Polisia Research accède aux archives temps réel et aux projections stratégiques pour une analyse complète 2024-2050.
                            </p>
                        </div>
                    </div>
                    <div class="flex-1 p-6 border-t border-gray-800">
                        <h3 class="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Fonctions Avancées</h3>
                        <div class="space-y-3">
                            <div class="flex items-center gap-3 text-xs text-gray-400">
                                <span class="material-symbols-outlined text-sm text-blue-500">verified</span> Grounding Google Search
                            </div>
                            <div class="flex items-center gap-3 text-xs text-gray-400">
                                <span class="material-symbols-outlined text-sm text-blue-500">timeline</span> Analyse de Tendance
                            </div>
                            <div class="flex items-center gap-3 text-xs text-gray-400">
                                <span class="material-symbols-outlined text-sm text-blue-500">photo_library</span> Extraction de Galerie
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <div class="flex-1 flex flex-col min-w-0 bg-black/20">
                    {/* Search Bar Area */}
                    <div class="p-6 md:p-8 max-w-5xl mx-auto w-full flex flex-col gap-6">
                        <div class="relative group">
                            <div class="absolute inset-0 bg-blue-500/5 rounded-2xl blur-xl transition-all group-focus-within:bg-blue-500/10"></div>
                            <div class="relative bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl flex items-center p-2 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
                                <div class="pl-4 pr-3 text-gray-500">
                                    <span class="material-symbols-outlined text-[24px]">search</span>
                                </div>
                                <input 
                                    type="text" 
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                    placeholder="Rechercher des données, tendances ou archives (Ex: Urbanisme Kinshasa 2040)..." 
                                    class="flex-1 bg-transparent border-none text-white text-lg placeholder:text-gray-600 focus:ring-0 h-12"
                                />
                                <button 
                                    onClick={handleSearch}
                                    disabled={isLoading || !query}
                                    class="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    {isLoading ? <span class="material-symbols-outlined animate-spin text-[20px]">sync</span> : <span class="material-symbols-outlined text-[20px]">radar</span>}
                                    <span class="hidden md:inline">Lancer l'Agent</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Results Area */}
                    <div class="flex-1 overflow-y-auto px-6 md:px-8 pb-10">
                        <div class="max-w-7xl mx-auto w-full h-full">
                            {!result && !isLoading && (
                                <div class="h-full flex flex-col items-center justify-center text-center opacity-40">
                                    <div class="relative">
                                        <div class="absolute inset-0 bg-blue-500/20 blur-[60px] animate-pulse"></div>
                                        <span class="material-symbols-outlined text-[84px] text-gray-600 mb-4 relative z-10">travel_explore</span>
                                    </div>
                                    <h2 class="text-xl font-bold text-gray-400">Agent de Recherche Prêt</h2>
                                    <p class="text-gray-600 max-w-sm mt-2">Le moteur Polisia scanne l'index global pour extraire des synthèses prospectives et des références visuelles réelles.</p>
                                </div>
                            )}

                            {result && (
                                <div class="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
                                    {/* Tabs */}
                                    <div class="flex border-b border-gray-800 sticky top-0 bg-gray-950/80 backdrop-blur z-20">
                                        <button 
                                            onClick={() => setActiveTab('synthesis')}
                                            class={`px-6 py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'synthesis' ? 'border-blue-500 text-blue-400' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
                                        >
                                            <span class="material-symbols-outlined text-[18px]">article</span> Synthèse Prospective
                                        </button>
                                        <button 
                                            onClick={() => setActiveTab('gallery')}
                                            class={`px-6 py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'gallery' ? 'border-blue-500 text-blue-400' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
                                        >
                                            <span class="material-symbols-outlined text-[18px]">imagesmode</span> Galerie de Références
                                        </button>
                                        <button 
                                            onClick={() => setActiveTab('sources')}
                                            class={`px-6 py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'sources' ? 'border-blue-500 text-blue-400' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
                                        >
                                            <span class="material-symbols-outlined text-[18px]">link</span> Index de Sources ({result.sources.length})
                                        </button>
                                    </div>

                                    {/* Content based on Tab */}
                                    
                                    {/* TAB 1: SYNTHESIS */}
                                    {activeTab === 'synthesis' && (
                                        <div class="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 shadow-sm">
                                            <div class="prose prose-invert prose-lg max-w-none prose-headings:text-blue-200 prose-a:text-blue-400">
                                                <div className="whitespace-pre-wrap leading-relaxed text-gray-300 font-newsreader">
                                                    {result.text}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* TAB 2: VISUAL GALLERY (Real Web Thumbnails via Google Grounding) */}
                                    {activeTab === 'gallery' && (
                                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                            {result.sources.filter((s: any) => s.web?.uri).map((chunk: any, idx: number) => {
                                                const urlObj = new URL(chunk.web.uri);
                                                const domain = urlObj.hostname;
                                                // Using high-res favicon as a primary visual asset for the source
                                                const previewImg = `https://www.google.com/s2/favicons?domain=${domain}&sz=256`;
                                                
                                                return (
                                                    <div key={idx} class="group bg-gray-900 border border-gray-800 hover:border-blue-500/50 rounded-2xl overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(59,130,246,0.1)] flex flex-col h-full relative">
                                                        {/* Visual Area */}
                                                        <div class="h-44 bg-gray-950 flex items-center justify-center relative p-8 border-b border-gray-800 group-hover:bg-gray-800/50 transition-colors">
                                                            <img 
                                                                src={previewImg} 
                                                                alt={domain}
                                                                class="max-h-24 max-w-24 object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-500"
                                                                onError={(e) => {
                                                                    (e.target as HTMLImageElement).src = 'https://www.google.com/s2/favicons?domain=google.com&sz=128'; 
                                                                }}
                                                            />
                                                            <div class="absolute top-3 left-3 bg-blue-600/80 text-white text-[9px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter backdrop-blur-md">
                                                                SOURCE AUTHENTIC
                                                            </div>
                                                        </div>
                                                        
                                                        {/* Info Area */}
                                                        <div class="p-5 flex flex-col gap-3 flex-1">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <img src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`} className="size-4 rounded-sm" />
                                                                <span className="text-[10px] text-gray-500 font-mono truncate uppercase">{domain}</span>
                                                            </div>
                                                            <h4 class="text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-blue-400 transition-colors">
                                                                {chunk.web.title}
                                                            </h4>
                                                            
                                                            <div class="mt-auto pt-4 flex gap-2">
                                                                <a 
                                                                    href={chunk.web.uri} 
                                                                    target="_blank" 
                                                                    rel="noreferrer"
                                                                    class="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-black uppercase tracking-widest rounded-lg text-center transition-all shadow-lg shadow-blue-900/20 active:scale-95"
                                                                >
                                                                    Consulter
                                                                </a>
                                                                <button 
                                                                    onClick={() => handleDownloadSource(`TITRE: ${chunk.web.title}\nURL: ${chunk.web.uri}\nPROSPECTIVE: ${query}`, `polisia_ref_${idx}.txt`)}
                                                                    class="px-3 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors border border-gray-700"
                                                                    title="Télécharger la référence"
                                                                >
                                                                    <span class="material-symbols-outlined text-[18px]">download</span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}

                                    {/* TAB 3: SOURCES LIST */}
                                    {activeTab === 'sources' && (
                                        <div class="flex flex-col gap-3">
                                            {result.sources.filter((s: any) => s.web?.uri).map((chunk: any, idx: number) => (
                                                <div key={idx} class="flex items-center gap-4 p-5 bg-gray-900 border border-gray-800 rounded-2xl hover:border-blue-500/30 transition-all group">
                                                    <div class="size-12 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 group-hover:text-blue-400 group-hover:bg-blue-900/20 transition-colors shrink-0">
                                                        <img src={`https://www.google.com/s2/favicons?domain=${new URL(chunk.web.uri).hostname}&sz=64`} class="size-6" />
                                                    </div>
                                                    <div class="flex-1 min-w-0">
                                                        <h4 class="text-sm font-bold text-white truncate">{chunk.web.title}</h4>
                                                        <p class="text-xs text-gray-500 truncate font-mono mt-0.5">{chunk.web.uri}</p>
                                                    </div>
                                                    <a 
                                                        href={chunk.web.uri} 
                                                        target="_blank" 
                                                        rel="noreferrer"
                                                        class="px-5 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all border border-gray-700"
                                                    >
                                                        Ouvrir
                                                    </a>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default WebSearchAgent;
