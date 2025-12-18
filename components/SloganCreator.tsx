
import React, { useState } from 'react';
// Fix: Import SloganResult from types file and separate functions from service
import { generateSlogans } from '../services/geminiService';
import { SloganResult } from '../types';

interface SloganCreatorProps {
    onBack: () => void;
}

const SloganCreator: React.FC<SloganCreatorProps> = ({ onBack }) => {
    const [topic, setTopic] = useState('');
    const [tone, setTone] = useState('');
    const [target, setTarget] = useState('');
    const [length, setLength] = useState('moyen');
    const [includeKeywords, setIncludeKeywords] = useState('');
    const [excludeKeywords, setExcludeKeywords] = useState('');
    const [results, setResults] = useState<SloganResult[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [favorites, setFavorites] = useState<number[]>([]);
    const [filterImpact, setFilterImpact] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!topic.trim()) {
            alert("Veuillez entrer un thème.");
            return;
        }
        setIsGenerating(true);
        const data = await generateSlogans(topic, tone || "Inspirant", target || "Public", length, includeKeywords, excludeKeywords);
        setResults(data);
        setIsGenerating(false);
    };

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        alert(`Slogan copié : "${text}"`);
    };

    const toggleFavorite = (index: number) => {
        setFavorites(prev => 
            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
        );
    };

    const handleExport = () => {
        if (results.length === 0) {
            alert("Aucun slogan à exporter.");
            return;
        }
        const csvContent = "data:text/csv;charset=utf-8," 
            + "Slogan,Impact,Ton,Analyse\n"
            + results.map(r => `"${r.slogan}","${r.impactLevel}","${r.tone}","${r.analysis}"`).join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "slogans_polisia.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleFilter = () => {
        // Toggle simple filter example
        if (filterImpact === null) setFilterImpact('Fort');
        else if (filterImpact === 'Fort') setFilterImpact('Moyen');
        else setFilterImpact(null);
        
        const status = filterImpact === null ? "Filtrer par Impact: Fort" : (filterImpact === 'Fort' ? "Filtrer par Impact: Moyen" : "Filtre désactivé");
        alert(status); // Simple visual feedback for now as no UI for filter dropdown was requested explicitly, but button needs to do something
    };

    const displayedResults = filterImpact 
        ? results.filter(r => r.impactLevel === filterImpact)
        : results;

    return (
        <div class="relative flex h-auto min-h-screen w-full flex-col bg-[#f6f7f8] dark:bg-[#111822] font-display text-slate-900 dark:text-white overflow-x-hidden animate-in fade-in duration-300">
            <div class="layout-container flex h-full grow flex-col">
                {/* Header */}
                <div class="w-full flex justify-center border-b border-solid border-b-[#243347] bg-[#111822] sticky top-0 z-50">
                    <div class="layout-content-container flex flex-col w-full max-w-7xl">
                        <header class="flex items-center justify-between whitespace-nowrap px-4 lg:px-10 py-3">
                            <div class="flex items-center gap-4 text-white cursor-pointer" onClick={onBack}>
                                <div class="size-8 text-[#196ee6]">
                                    <svg class="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                        <path clipRule="evenodd" d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z" fill="currentColor" fillRule="evenodd"></path>
                                        <path clipRule="evenodd" d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z" fill="currentColor" fillRule="evenodd"></path>
                                    </svg>
                                </div>
                                <h2 class="text-white text-xl font-bold leading-tight tracking-[-0.015em]">Polisia</h2>
                            </div>
                            <div class="flex flex-1 justify-end gap-8">
                                <div class="hidden lg:flex items-center gap-9">
                                    <a onClick={onBack} class="text-[#93a9c8] hover:text-white transition-colors text-sm font-medium leading-normal cursor-pointer">Accueil</a>
                                    <a class="text-white text-sm font-medium leading-normal relative cursor-pointer">
                                        Créateur de Slogans
                                        <span class="absolute -bottom-5 left-0 w-full h-1 bg-[#196ee6] rounded-t-lg"></span>
                                    </a>
                                    <a class="text-[#93a9c8] hover:text-white transition-colors text-sm font-medium leading-normal cursor-pointer">Outils</a>
                                    {/* User Avatar in Header */}
                                    <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 border border-[#243347] ml-2" style={{ backgroundImage: 'url("https://picsum.photos/100/100")' }}></div>
                                </div>
                            </div>
                        </header>
                    </div>
                </div>

                {/* Main Content */}
                <div class="flex flex-1 justify-center py-8 px-4 lg:px-10">
                    <div class="layout-content-container flex flex-col w-full max-w-7xl">
                        {/* Page Title Section */}
                        <div class="flex flex-wrap justify-between gap-3 mb-8">
                            <div class="flex flex-col gap-3">
                                <h1 class="text-[#141414] dark:text-white text-3xl lg:text-4xl font-black leading-tight tracking-[-0.033em]">Créateur de Slogans</h1>
                                <p class="text-[#64748b] dark:text-[#93a9c8] text-base font-normal leading-normal max-w-2xl">
                                    Transformez vos idées en messages percutants. Configurez les paramètres ci-dessous pour générer des slogans sur mesure optimisés pour votre audience.
                                </p>
                            </div>
                        </div>

                        {/* Dashboard Layout: 2 Columns */}
                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            {/* Left Column: Controls (4/12) */}
                            <div class="lg:col-span-4 flex flex-col gap-6">
                                {/* Input Card */}
                                <div class="bg-white dark:bg-[#1a2432] border border-gray-200 dark:border-[#344865] rounded-xl p-6 flex flex-col gap-6 shadow-sm">
                                    {/* Thème Text Area */}
                                    <label class="flex flex-col w-full">
                                        <span class="text-[#141414] dark:text-white text-base font-bold leading-normal pb-2 flex items-center gap-2">
                                            <span class="material-symbols-outlined text-[#196ee6] text-xl">edit_note</span>
                                            Thème / Message Clé
                                        </span>
                                        <textarea 
                                            value={topic}
                                            onChange={(e) => setTopic(e.target.value)}
                                            class="form-input flex w-full resize-none overflow-hidden rounded-xl text-[#141414] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#196ee6] border border-gray-200 dark:border-[#344865] bg-gray-50 dark:bg-[#111822] focus:border-[#344865] min-h-32 placeholder:text-gray-400 dark:placeholder:text-[#93a9c8] p-4 text-base font-normal leading-normal" 
                                            placeholder="Entrez le sujet principal (ex: La sécurité dans les transports, L'avenir de l'éducation...)"
                                        ></textarea>
                                    </label>
                                    <div class="w-full h-px bg-gray-200 dark:bg-[#344865]"></div>
                                    {/* Dropdowns Grid */}
                                    <div class="flex flex-col gap-4">
                                        {/* Ton */}
                                        <label class="flex flex-col w-full">
                                            <span class="text-[#141414] dark:text-white text-sm font-semibold leading-normal pb-2">Ton souhaité</span>
                                            <div class="relative">
                                                <select 
                                                    value={tone}
                                                    onChange={(e) => setTone(e.target.value)}
                                                    class="form-select flex w-full rounded-xl text-[#141414] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#196ee6] border border-gray-200 dark:border-[#344865] bg-gray-50 dark:bg-[#111822] focus:border-[#344865] h-12 px-4 text-sm font-medium outline-none appearance-none cursor-pointer"
                                                >
                                                    <option disabled value="">Choisir un ton...</option>
                                                    <option value="inspirant">Inspirant & Visionnaire</option>
                                                    <option value="direct">Direct & Percutant</option>
                                                    <option value="humoristique">Humoristique & Décalé</option>
                                                    <option value="strategique">Stratégique & Prudent</option>
                                                    <option value="urgent">Urgent & Alarmiste</option>
                                                </select>
                                                <span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">expand_more</span>
                                            </div>
                                        </label>
                                        {/* Cible */}
                                        <label class="flex flex-col w-full">
                                            <span class="text-[#141414] dark:text-white text-sm font-semibold leading-normal pb-2">Cible</span>
                                            <div class="relative">
                                                <select 
                                                    value={target}
                                                    onChange={(e) => setTarget(e.target.value)}
                                                    class="form-select flex w-full rounded-xl text-[#141414] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#196ee6] border border-gray-200 dark:border-[#344865] bg-gray-50 dark:bg-[#111822] focus:border-[#344865] h-12 px-4 text-sm font-medium outline-none appearance-none cursor-pointer"
                                                >
                                                    <option disabled value="">Choisir une cible...</option>
                                                    <option value="public">Grand public</option>
                                                    <option value="electeurs">Électeurs</option>
                                                    <option value="partenaires">Partenaires Commerciaux</option>
                                                    <option value="jeunes">Jeunesse / Étudiants</option>
                                                </select>
                                                <span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">expand_more</span>
                                            </div>
                                        </label>
                                        {/* Longueur */}
                                        <label class="flex flex-col w-full">
                                            <span class="text-[#141414] dark:text-white text-sm font-semibold leading-normal pb-2">Longueur</span>
                                            <div class="relative">
                                                <select 
                                                    value={length}
                                                    onChange={(e) => setLength(e.target.value)}
                                                    class="form-select flex w-full rounded-xl text-[#141414] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#196ee6] border border-gray-200 dark:border-[#344865] bg-gray-50 dark:bg-[#111822] focus:border-[#344865] h-12 px-4 text-sm font-medium outline-none appearance-none cursor-pointer"
                                                >
                                                    <option value="court">Court (2-5 mots)</option>
                                                    <option value="moyen">Moyen (6-10 mots)</option>
                                                    <option value="long">Long (10+ mots)</option>
                                                </select>
                                                <span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">expand_more</span>
                                            </div>
                                        </label>
                                    </div>

                                    <div class="w-full h-px bg-gray-200 dark:bg-[#344865]"></div>

                                    {/* Keyword Constraints */}
                                    <div class="grid grid-cols-2 gap-4">
                                        <label class="flex flex-col w-full">
                                            <span class="text-[#141414] dark:text-white text-sm font-semibold leading-normal pb-2 flex items-center gap-1">
                                                <span class="material-symbols-outlined text-green-500 text-[16px]">check_circle</span>
                                                À inclure
                                            </span>
                                            <input 
                                                type="text"
                                                value={includeKeywords}
                                                onChange={(e) => setIncludeKeywords(e.target.value)}
                                                class="form-input flex w-full rounded-xl text-[#141414] dark:text-white focus:outline-0 focus:ring-2 focus:ring-green-500/50 border border-gray-200 dark:border-[#344865] bg-gray-50 dark:bg-[#111822] h-10 px-3 text-xs placeholder:text-gray-400" 
                                                placeholder="Mots obligatoires..."
                                            />
                                        </label>
                                        <label class="flex flex-col w-full">
                                            <span class="text-[#141414] dark:text-white text-sm font-semibold leading-normal pb-2 flex items-center gap-1">
                                                <span class="material-symbols-outlined text-red-500 text-[16px]">block</span>
                                                À éviter
                                            </span>
                                            <input 
                                                type="text"
                                                value={excludeKeywords}
                                                onChange={(e) => setExcludeKeywords(e.target.value)}
                                                class="form-input flex w-full rounded-xl text-[#141414] dark:text-white focus:outline-0 focus:ring-2 focus:ring-red-500/50 border border-gray-200 dark:border-[#344865] bg-gray-50 dark:bg-[#111822] h-10 px-3 text-xs placeholder:text-gray-400" 
                                                placeholder="Mots interdits..."
                                            />
                                        </label>
                                    </div>

                                    {/* Generate Button */}
                                    <button 
                                        onClick={handleGenerate}
                                        disabled={isGenerating || !topic}
                                        class="w-full flex items-center justify-center gap-2 rounded-xl h-12 bg-[#196ee6] hover:bg-blue-600 active:scale-95 transition-all text-white text-base font-bold leading-normal tracking-[0.015em] shadow-lg shadow-blue-900/50 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isGenerating ? (
                                            <>
                                                <span class="material-symbols-outlined text-[20px] animate-spin">sync</span>
                                                Génération...
                                            </>
                                        ) : (
                                            <>
                                                <span class="material-symbols-outlined text-[20px]">auto_fix_high</span>
                                                Générer Slogans
                                            </>
                                        )}
                                    </button>
                                </div>

                                {/* History Mini-View */}
                                <div class="bg-white/50 dark:bg-[#1a2432]/50 border border-gray-200 dark:border-[#344865]/50 rounded-xl p-4 hidden lg:flex flex-col">
                                    <h3 class="text-gray-500 dark:text-[#93a9c8] text-xs font-bold uppercase tracking-wider mb-3 px-1">Dernières créations</h3>
                                    <div class="flex flex-col gap-2">
                                        <div class="flex items-center gap-3 p-2 hover:bg-gray-100 dark:hover:bg-[#344865]/40 rounded-lg group transition-colors cursor-pointer">
                                            <div class="size-8 rounded-full bg-gray-200 dark:bg-[#344865]/50 flex items-center justify-center text-gray-600 dark:text-white text-xs group-hover:bg-[#196ee6] group-hover:text-white transition-colors">
                                                <span class="material-symbols-outlined text-[16px]">history</span>
                                            </div>
                                            <div class="flex flex-col overflow-hidden">
                                                <span class="text-[#141414] dark:text-white text-sm font-medium truncate">Campagne Sécurité Routière</span>
                                                <span class="text-gray-500 dark:text-[#64748b] text-xs truncate">Il y a 2 heures</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Results (8/12) */}
                            <div class="lg:col-span-8 flex flex-col gap-6">
                                <div class="flex items-center justify-between">
                                    <h2 class="text-[#141414] dark:text-white text-xl font-bold flex items-center gap-2">
                                        <span class="material-symbols-outlined text-[#196ee6]">dynamic_feed</span>
                                        Résultats
                                    </h2>
                                    <div class="flex gap-2">
                                        <button 
                                            onClick={handleFilter}
                                            class={`text-sm font-medium flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${filterImpact ? 'bg-[#196ee6]/10 text-[#196ee6]' : 'text-gray-600 dark:text-[#93a9c8] hover:bg-gray-100 dark:hover:bg-[#243347] hover:text-[#141414] dark:hover:text-white'}`}
                                        >
                                            <span class="material-symbols-outlined text-[18px]">tune</span> 
                                            {filterImpact ? `Impact: ${filterImpact}` : 'Filtrer'}
                                        </button>
                                        <button 
                                            onClick={handleExport}
                                            class="text-gray-600 dark:text-[#93a9c8] hover:text-[#141414] dark:hover:text-white text-sm font-medium flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-[#243347] transition-colors"
                                        >
                                            <span class="material-symbols-outlined text-[18px]">save_alt</span> Exporter
                                        </button>
                                    </div>
                                </div>

                                {/* Results List */}
                                <div class="flex flex-col gap-4">
                                    {!isGenerating && results.length === 0 && (
                                        <div class="bg-white dark:bg-[#1a2432] border border-gray-200 dark:border-[#344865] rounded-xl p-12 text-center flex flex-col items-center justify-center gap-4">
                                            <div class="size-16 rounded-full bg-gray-100 dark:bg-[#111822] flex items-center justify-center text-gray-400 dark:text-[#344865]">
                                                <span class="material-symbols-outlined text-[32px]">campaign</span>
                                            </div>
                                            <div class="max-w-md">
                                                <h3 class="text-[#141414] dark:text-white text-lg font-bold mb-2">Prêt à créer ?</h3>
                                                <p class="text-gray-500 dark:text-[#93a9c8]">Configurez votre demande à gauche et lancez la génération pour voir apparaître vos slogans ici.</p>
                                            </div>
                                        </div>
                                    )}

                                    {displayedResults.map((result, idx) => (
                                        <div key={idx} class="group bg-white dark:bg-[#1a2432] border border-gray-200 dark:border-[#344865] hover:border-[#196ee6]/50 rounded-xl p-6 transition-all duration-200 shadow-sm relative overflow-hidden">
                                            <div class="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: result.color }}></div>
                                            <div class="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-3">
                                                <div class="flex items-center gap-2">
                                                    <span 
                                                        class="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold"
                                                        style={{ 
                                                            backgroundColor: `${result.color}20`, 
                                                            color: result.color,
                                                            borderColor: `${result.color}40`,
                                                            borderWidth: '1px'
                                                        }}
                                                    >
                                                        <span class="material-symbols-outlined text-[14px] fill-current">bolt</span>
                                                        {result.impactLevel}
                                                    </span>
                                                    <span class="inline-flex items-center gap-1 rounded-full bg-gray-100 dark:bg-[#344865]/30 px-2 py-1 text-xs font-medium text-gray-600 dark:text-[#93a9c8]">
                                                        Ton: {result.tone}
                                                    </span>
                                                </div>
                                                <div class="flex items-center gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button 
                                                        onClick={() => handleCopy(result.slogan)}
                                                        class="size-9 rounded-lg flex items-center justify-center text-gray-400 dark:text-[#93a9c8] hover:text-[#141414] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#344865] transition-colors" 
                                                        title="Copier"
                                                    >
                                                        <span class="material-symbols-outlined text-[20px]">content_copy</span>
                                                    </button>
                                                    <button 
                                                        onClick={() => toggleFavorite(idx)}
                                                        class={`size-9 rounded-lg flex items-center justify-center transition-colors hover:bg-gray-100 dark:hover:bg-[#344865] ${favorites.includes(idx) ? 'text-[#FF4444]' : 'text-gray-400 dark:text-[#93a9c8] hover:text-[#FF4444]'}`} 
                                                        title="Favoris"
                                                    >
                                                        <span class={`material-symbols-outlined text-[20px] ${favorites.includes(idx) ? 'fill-current' : ''}`}>favorite</span>
                                                    </button>
                                                </div>
                                            </div>
                                            <p class="text-[#141414] dark:text-white text-2xl font-extrabold leading-tight tracking-tight mb-3">
                                                "{result.slogan}"
                                            </p>
                                            <div class="bg-gray-50 dark:bg-[#111822] rounded-lg p-3 border border-gray-200 dark:border-[#243347]">
                                                <p class="text-gray-600 dark:text-[#93a9c8] text-sm">
                                                    <strong class="text-[#141414] dark:text-white">Analyse :</strong> {result.analysis}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SloganCreator;
