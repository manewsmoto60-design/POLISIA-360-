
import React, { useState } from 'react';
// Fix: Import types from types file and service functions from service file
import { analyzeLegalText } from '../services/geminiService';
import { LegalAnalysisResult } from '../types';

interface LegalExpertiseProps {
    onBack: () => void;
}

const LegalExpertise: React.FC<LegalExpertiseProps> = ({ onBack }) => {
    const [domain, setDomain] = useState('Droit Constitutionnel Congolais');
    const [mode, setMode] = useState('Interprétation');
    const [inputText, setInputText] = useState('');
    const [result, setResult] = useState<LegalAnalysisResult | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAnalyze = async () => {
        if (!inputText.trim()) {
            alert("Veuillez saisir un texte juridique à analyser.");
            return;
        }
        setIsAnalyzing(true);
        
        // Call Gemini Service
        const data = await analyzeLegalText(inputText, domain, mode);
        setResult(data);
        setIsAnalyzing(false);
    };

    return (
        <div class="bg-background-light dark:bg-background-dark text-[#0e131b] dark:text-white font-newsreader overflow-hidden h-screen flex flex-col animate-in fade-in duration-300">
            {/* Header */}
            <header class="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e7ecf3] dark:border-b-gray-800 bg-white dark:bg-[#1a222e] px-6 py-3 shrink-0 z-20 font-sans">
                <div class="flex items-center gap-8">
                    <div class="flex items-center gap-4 text-[#0e131b] dark:text-white cursor-pointer" onClick={onBack}>
                        <div class="size-8 rounded bg-[#196ee6] flex items-center justify-center text-white">
                            <span class="material-symbols-outlined">balance</span>
                        </div>
                        <h2 class="text-lg font-bold leading-tight tracking-[-0.015em]">Polisia | Expertise Juriste</h2>
                    </div>
                    <div class="hidden lg:flex items-center gap-6">
                        <a onClick={onBack} class="text-[#0e131b] dark:text-gray-300 text-sm font-medium leading-normal hover:text-[#196ee6] transition-colors cursor-pointer">Accueil</a>
                        <a class="text-[#196ee6] text-sm font-bold leading-normal cursor-pointer">Expertise Juriste</a>
                        <a class="text-[#0e131b] dark:text-gray-300 text-sm font-medium leading-normal hover:text-[#196ee6] transition-colors cursor-pointer">Documents</a>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <button class="flex items-center justify-center rounded-full size-10 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                        <span class="material-symbols-outlined text-[#4e6d97]">notifications</span>
                    </button>
                    <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-9 border border-gray-200" style={{ backgroundImage: 'url("https://picsum.photos/100/100")' }}></div>
                </div>
            </header>

            {/* Main Workspace (Split View) */}
            <div class="flex flex-1 overflow-hidden font-sans">
                {/* Left Panel: Configuration & Input */}
                <div class="w-full lg:w-[45%] flex flex-col border-r border-[#e7ecf3] dark:border-gray-800 bg-white dark:bg-[#1a222e] overflow-y-auto">
                    <div class="p-8 flex flex-col gap-6">
                        {/* Page Heading */}
                        <div class="flex flex-col gap-2">
                            <h1 class="text-3xl font-black leading-tight tracking-[-0.033em] text-[#0e131b] dark:text-white font-newsreader">Analyse Juridique</h1>
                            <p class="text-[#4e6d97] text-base font-normal">Expertise dédiée au Droit Congolais (Public & Privé).</p>
                        </div>
                        
                        {/* Configuration Form */}
                        <div class="flex flex-col gap-6">
                            {/* Domain Selector */}
                            <div class="flex flex-col gap-2">
                                <label class="text-[#0e131b] dark:text-gray-200 text-sm font-bold uppercase tracking-wider">Domaine du Droit</label>
                                <div class="relative">
                                    <select 
                                        value={domain}
                                        onChange={(e) => setDomain(e.target.value)}
                                        class="w-full appearance-none rounded-lg border border-[#d0d9e7] dark:border-gray-700 bg-background-light dark:bg-background-dark h-12 px-4 text-base font-medium focus:ring-2 focus:ring-[#196ee6] focus:border-transparent dark:text-white outline-none cursor-pointer"
                                    >
                                        <option>Droit Constitutionnel Congolais</option>
                                        <option>Marchés Publics (Loi n°10/010 & Édit Kongo Central)</option>
                                        <option>Libre Administration des Provinces (Loi n°08/012)</option>
                                        <option>Règlement Intérieur (Assemblées Provinciales)</option>
                                        <option>Droit des Affaires (OHADA/RDC)</option>
                                        <option>Code de la Famille</option>
                                        <option>Droit Minier & Hydrocarbures</option>
                                        <option>Droit Pénal Congolais</option>
                                    </select>
                                    <span class="material-symbols-outlined absolute right-4 top-3 text-[#4e6d97] pointer-events-none">expand_more</span>
                                </div>
                            </div>

                            {/* Mode Selector (Radio List) */}
                            <div class="flex flex-col gap-2">
                                <label class="text-[#0e131b] dark:text-gray-200 text-sm font-bold uppercase tracking-wider">Mode d'Analyse</label>
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <label class="cursor-pointer">
                                        <input 
                                            type="radio" 
                                            name="mode" 
                                            checked={mode === 'Interprétation'}
                                            onChange={() => setMode('Interprétation')}
                                            class="peer sr-only" 
                                        />
                                        <div class="flex flex-col items-center justify-center p-3 rounded-lg border border-[#d0d9e7] dark:border-gray-700 bg-white dark:bg-[#1a222e] text-[#4e6d97] hover:bg-gray-50 dark:hover:bg-gray-800 peer-checked:border-[#196ee6] peer-checked:bg-[#196ee6]/5 peer-checked:text-[#196ee6] transition-all">
                                            <span class="material-symbols-outlined mb-1">policy</span>
                                            <span class="text-sm font-bold">Interprétation</span>
                                        </div>
                                    </label>
                                    <label class="cursor-pointer">
                                        <input 
                                            type="radio" 
                                            name="mode" 
                                            checked={mode === 'Comparaison'}
                                            onChange={() => setMode('Comparaison')}
                                            class="peer sr-only" 
                                        />
                                        <div class="flex flex-col items-center justify-center p-3 rounded-lg border border-[#d0d9e7] dark:border-gray-700 bg-white dark:bg-[#1a222e] text-[#4e6d97] hover:bg-gray-50 dark:hover:bg-gray-800 peer-checked:border-[#196ee6] peer-checked:bg-[#196ee6]/5 peer-checked:text-[#196ee6] transition-all">
                                            <span class="material-symbols-outlined mb-1">compare_arrows</span>
                                            <span class="text-sm font-bold">Comparaison</span>
                                        </div>
                                    </label>
                                    <label class="cursor-pointer">
                                        <input 
                                            type="radio" 
                                            name="mode" 
                                            checked={mode === 'Synthèse'}
                                            onChange={() => setMode('Synthèse')}
                                            class="peer sr-only" 
                                        />
                                        <div class="flex flex-col items-center justify-center p-3 rounded-lg border border-[#d0d9e7] dark:border-gray-700 bg-white dark:bg-[#1a222e] text-[#4e6d97] hover:bg-gray-50 dark:hover:bg-gray-800 peer-checked:border-[#196ee6] peer-checked:bg-[#196ee6]/5 peer-checked:text-[#196ee6] transition-all">
                                            <span class="material-symbols-outlined mb-1">content_cut</span>
                                            <span class="text-sm font-bold">Synthèse</span>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            {/* Text Input */}
                            <div class="flex flex-col gap-2 grow">
                                <div class="flex justify-between items-end">
                                    <label class="text-[#0e131b] dark:text-gray-200 text-sm font-bold uppercase tracking-wider">Texte Juridique Source</label>
                                    <button 
                                        onClick={() => setInputText('')}
                                        class="text-xs text-[#196ee6] font-medium hover:underline flex items-center gap-1"
                                    >
                                        <span class="material-symbols-outlined text-[14px]">delete</span> Effacer
                                    </button>
                                </div>
                                <textarea 
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    class="w-full flex-1 min-h-[300px] resize-y rounded-lg border border-[#d0d9e7] dark:border-gray-700 bg-background-light dark:bg-background-dark p-4 text-base font-normal placeholder:text-[#4e6d97] focus:ring-2 focus:ring-[#196ee6] focus:border-transparent dark:text-white leading-relaxed outline-none font-newsreader" 
                                    placeholder="Collez ici l'article de loi, l'arrêt ou le texte juridique congolais à analyser..."
                                ></textarea>
                                <div class="flex justify-between items-center text-xs text-[#4e6d97]">
                                    <span>{inputText.length} caractères</span>
                                    <span>Supporte PDF, DOCX</span>
                                </div>
                            </div>

                            {/* Action Button */}
                            <button 
                                onClick={handleAnalyze}
                                disabled={isAnalyzing || !inputText}
                                class="w-full h-12 bg-[#196ee6] hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isAnalyzing ? (
                                    <>
                                        <span class="material-symbols-outlined animate-spin">sync</span>
                                        Analyse Doctorale en cours...
                                    </>
                                ) : (
                                    <>
                                        <span class="material-symbols-outlined">school</span>
                                        Lancer l'Analyse Doctorale
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Results & Intelligence */}
                <div class="w-full lg:w-[55%] flex flex-col bg-[#f0f4f9] dark:bg-black overflow-y-auto">
                    <div class="p-8 max-w-4xl mx-auto w-full flex flex-col gap-6">
                        {/* Result Header */}
                        <div class="flex items-center justify-between">
                            <h3 class="text-xl font-bold text-[#0e131b] dark:text-white flex items-center gap-2">
                                <span class="material-symbols-outlined text-[#196ee6]">verified_user</span>
                                Conclusion de l'Expertise
                            </h3>
                            <div class="flex gap-2">
                                <button class="size-8 flex items-center justify-center rounded hover:bg-gray-200 dark:hover:bg-gray-800 text-[#4e6d97]" title="Imprimer">
                                    <span class="material-symbols-outlined text-[20px]">print</span>
                                </button>
                                <button class="size-8 flex items-center justify-center rounded hover:bg-gray-200 dark:hover:bg-gray-800 text-[#4e6d97]" title="Exporter PDF">
                                    <span class="material-symbols-outlined text-[20px]">picture_as_pdf</span>
                                </button>
                                <button class="size-8 flex items-center justify-center rounded hover:bg-gray-200 dark:hover:bg-gray-800 text-[#4e6d97]" title="Partager">
                                    <span class="material-symbols-outlined text-[20px]">share</span>
                                </button>
                            </div>
                        </div>

                        {/* Analysis Content */}
                        {!result ? (
                            <div class="flex flex-col items-center justify-center h-full py-20 text-center">
                                <div class="size-16 rounded-full bg-white dark:bg-[#1a222e] flex items-center justify-center mb-4 shadow-sm">
                                    <span class="material-symbols-outlined text-4xl text-[#4e6d97]">gavel</span>
                                </div>
                                <h3 class="text-lg font-bold text-[#0e131b] dark:text-white">Prêt pour l'expertise</h3>
                                <p class="text-[#4e6d97] max-w-sm mt-2">Soumettez votre texte pour une analyse rigoureuse basée sur la Constitution, les lois nationales et les édits provinciaux de la RDC.</p>
                            </div>
                        ) : (
                            <div class="flex flex-col gap-4 animate-in slide-in-from-bottom-4 duration-500">
                                {/* Main Interpretation Card */}
                                <div class="bg-white dark:bg-[#1a222e] rounded-xl border border-[#e7ecf3] dark:border-gray-800 shadow-sm p-6 relative overflow-hidden group">
                                    <div class="absolute top-0 left-0 w-1 h-full bg-[#196ee6]"></div>
                                    <div class="flex items-start justify-between mb-4">
                                        <div class="flex items-center gap-2">
                                            <span class="px-2 py-1 rounded bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">Avis Doctoral</span>
                                            <span class="text-xs text-gray-500">Docteur IA Polisia</span>
                                        </div>
                                    </div>
                                    <div class="text-[#0e131b] dark:text-gray-200 text-lg leading-loose font-medium font-newsreader">
                                        <p className="mb-4">{result.interpretation}</p>
                                        {result.keyPoints && (
                                            <div className="bg-blue-50 dark:bg-blue-900/10 p-5 rounded-lg border-l-4 border-[#196ee6] text-sm text-[#0e131b] dark:text-gray-200" dangerouslySetInnerHTML={{ __html: result.keyPoints }}></div>
                                        )}
                                    </div>
                                </div>

                                {/* Comparison / Linked Articles */}
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {result.linkedArticles.map((article, idx) => (
                                        <div key={idx} class="bg-white dark:bg-[#1a222e] rounded-xl border border-[#e7ecf3] dark:border-gray-800 shadow-sm p-5 hover:border-[#196ee6]/50 transition-colors cursor-pointer group">
                                            <div class="flex items-start gap-3">
                                                <div class={`size-10 rounded-full flex items-center justify-center shrink-0 ${article.type === 'constitution' ? 'bg-red-50 dark:bg-red-900/20 text-[#ef4444]' : 'bg-blue-50 dark:bg-blue-900/20 text-[#196ee6]'}`}>
                                                    <span class="material-symbols-outlined">{article.type === 'constitution' ? 'warning' : 'gavel'}</span>
                                                </div>
                                                <div>
                                                    <h4 class="font-bold text-[#0e131b] dark:text-white text-base font-newsreader">{article.title}</h4>
                                                    <p class="text-sm text-[#4e6d97] mt-1 line-clamp-3">{article.content}</p>
                                                    <span class="inline-flex items-center gap-1 text-xs font-bold text-[#196ee6] mt-3 group-hover:underline">
                                                        Consulter l'article <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Jurisprudence Section */}
                                <div class="bg-white dark:bg-[#1a222e] rounded-xl border border-[#e7ecf3] dark:border-gray-800 shadow-sm p-6">
                                    <h4 class="text-sm font-bold uppercase tracking-wider text-[#4e6d97] mb-4 flex items-center gap-2">
                                        <span class="material-symbols-outlined text-[18px]">history_edu</span>
                                        Base Légale & Jurisprudence
                                    </h4>
                                    <div class="divide-y divide-gray-100 dark:divide-gray-800">
                                        {result.jurisprudence.map((item, idx) => (
                                            <div key={idx} class="py-3 flex gap-4 group cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg px-2 transition-colors">
                                                <div class="flex flex-col items-center justify-center w-14 h-14 bg-gray-50 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 shrink-0 text-center p-1">
                                                    <span class="text-[10px] font-bold text-gray-500 uppercase">{item.date.split(' ')[1] || 'REF'}</span>
                                                    <span class="text-lg font-black text-[#0e131b] dark:text-white leading-none">{item.date.split(' ')[0] || 'L'}</span>
                                                    <span class="text-[10px] font-bold text-gray-500">{item.date.split(' ')[2] || ''}</span>
                                                </div>
                                                <div>
                                                    <h5 class="text-[#0e131b] dark:text-white font-bold group-hover:text-[#196ee6] transition-colors font-newsreader">{item.title}</h5>
                                                    <p class="text-sm text-[#4e6d97] mt-1">{item.court}</p>
                                                    <p class="text-sm text-[#0e131b] dark:text-gray-300 mt-1 italic">"{item.summary}"</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Footer for results */}
                        <div class="flex justify-center py-4">
                            <p class="text-xs text-[#4e6d97] text-center max-w-md">
                                L'IA Polisia fournit des analyses expertes basées sur le droit positif de la RDC. Pour toute démarche officielle, l'avis d'un avocat reste indispensable.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LegalExpertise;
