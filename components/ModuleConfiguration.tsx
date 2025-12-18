import React, { useState } from 'react';
import { ModuleData, GeneratedData } from '../types';
import { generateText } from '../services/geminiService';

interface ModuleConfigurationProps {
    module: ModuleData;
    onBack: () => void;
    onGenerateComplete: (data: GeneratedData) => void;
}

const TONALITIES = [
    "Autorité Doctorale (Ferme & Pédagogique)", "Conseiller Stratégique (Pragmatique)", "Expert Juridique (Précis & Conforme)", 
    "Copywriter Politique (Persuasif & Viral)", "Médiateur Kongo (Apaisant & Social)", "Veilleur Prospectif (Analytique)",
    "Institutionnelle formelle", "Factuelle et vérifiée", "Neutre et équilibrée", "Inspirante et mobilisatrice", 
    "Diplomatique et mesurée", "Offensive argumentée", "Proximité citoyenne", "Solennelle et protocolaire"
];

const ModuleConfiguration: React.FC<ModuleConfigurationProps> = ({ module, onBack, onGenerateComplete }) => {
    const [title, setTitle] = useState('');
    const [docType, setDocType] = useState('');
    const [target, setTarget] = useState('');
    const [tone, setTone] = useState('Autorité Doctorale (Ferme & Pédagogique)');
    const [keywords, setKeywords] = useState('');
    const [context, setContext] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [dataSource, setDataSource] = useState<'knowledge' | 'web'>('knowledge');

    const handleGenerate = async () => {
        if (!context && !title && !keywords) {
            alert("Veuillez fournir au moins un titre ou un contexte pour orienter l'Expert.");
            return;
        }

        setIsGenerating(true);
        const startTime = Date.now();

        try {
            const prompt = `
                IDENTITÉ : Tu es le Docteur Expert Polisia (Juriste et Consultant Stratégique RDC).
                MODULE UTILISÉ : ${module.title}.
                DOCUMENT À RÉDIGER : ${docType || 'Analyse Spécialisée'}.
                
                PARAMÈTRES :
                - Titre : ${title}
                - Audience : ${target || "Cible Professionnelle"}
                - Tonalité : "${tone}"
                - Mots-clés : ${keywords}
                - Recherche Web active : ${dataSource === 'web' ? 'OUI (Utilise Google Search pour les faits récents)' : 'NON'}

                BRIEF UTILISATEUR :
                "${context}"

                RÈGLE : Rédige le document final avec l'autorité d'un Docteur Expert, en enracinant l'analyse dans les réalités de la RDC et du Kongo Central quand pertinent.
            `;

            const resultText = await generateText(prompt, 'gemini-3-flash-preview', dataSource === 'web');
            
            const endTime = Date.now();
            const timeTaken = ((endTime - startTime) / 1000).toFixed(1) + 's';

            const generatedData: GeneratedData = {
                text: resultText,
                metadata: {
                    date: new Date().toLocaleDateString(),
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    wordCountSource: context.trim().split(/\s+/).length,
                    wordCountFinal: resultText.trim().split(/\s+/).length,
                    moduleName: module.title,
                    docType: docType || 'Expertise Spécialisée',
                    timeTaken: timeTaken,
                    title: title || 'Rapport d\'Expertise'
                }
            };

            onGenerateComplete(generatedData);
        } catch (error) {
            alert("Une erreur technique est survenue lors de la consultation.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div class="flex flex-col h-full w-full gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div class="flex flex-wrap items-center gap-2 text-sm">
                <button onClick={() => window.location.reload()} class="text-text-secondary hover:text-primary transition-colors font-medium">Tableau de Bord</button>
                <span class="material-symbols-outlined text-text-secondary text-sm">chevron_right</span>
                <button onClick={onBack} class="text-text-secondary hover:text-primary transition-colors font-medium">Modules d'Expertise</button>
                <span class="material-symbols-outlined text-text-secondary text-sm">chevron_right</span>
                <span class="text-slate-900 dark:text-white font-bold uppercase tracking-widest text-xs">Configuration Cabinet</span>
            </div>

            <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 dark:border-[#232f48] pb-6">
                <div class="flex flex-col gap-2">
                    <h2 class="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tighter uppercase italic">
                        {module.title}
                    </h2>
                    <p class="text-slate-500 dark:text-text-secondary text-lg font-newsreader">{module.description}</p>
                </div>
                <div class="flex items-center gap-3">
                    <span class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black bg-blue-500/10 text-blue-500 border border-blue-500/20 uppercase tracking-widest">
                        <span class="size-2 rounded-full bg-blue-500 animate-pulse"></span>
                        Cabinet Connecté
                    </span>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
                <div class="lg:col-span-5 flex flex-col gap-6">
                    <div class="bg-white dark:bg-card-dark rounded-2xl p-6 border border-gray-200 dark:border-[#232f48] shadow-xl">
                        <h3 class="text-slate-900 dark:text-white text-base font-black uppercase tracking-widest mb-6 flex items-center gap-3 text-primary">
                            <span class="material-symbols-outlined">analytics</span>
                            Paramètres de Stratégie
                        </h3>
                        <div class="flex flex-col gap-5">
                            <label class="flex flex-col gap-2 group">
                                <span class="text-slate-500 dark:text-text-secondary text-[10px] font-black uppercase tracking-wider">Objet de l'Expertise</span>
                                <input 
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    class="w-full bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] rounded-xl text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all h-12 px-4 outline-none font-bold" 
                                    placeholder="Ex: Analyse Réforme Fiscale" 
                                />
                            </label>
                            <label class="flex flex-col gap-2 group">
                                <span class="text-slate-500 dark:text-text-secondary text-[10px] font-black uppercase tracking-wider">Module Spécifique</span>
                                <div class="relative">
                                    <select 
                                        value={docType}
                                        onChange={(e) => setDocType(e.target.value)}
                                        class="w-full bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] rounded-xl text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary h-12 px-4 appearance-none cursor-pointer outline-none font-medium"
                                    >
                                        <option disabled value="">Choisir un format...</option>
                                        {module.types.map((type, idx) => (
                                            <option key={idx} value={type}>{type}</option>
                                        ))}
                                    </select>
                                    <span class="material-symbols-outlined absolute right-4 top-3 text-slate-400 pointer-events-none">expand_more</span>
                                </div>
                            </label>
                            <div class="grid grid-cols-2 gap-4">
                                <label class="flex flex-col gap-2">
                                    <span class="text-slate-500 dark:text-text-secondary text-[10px] font-black uppercase tracking-wider">Destinataire</span>
                                    <input 
                                        value={target}
                                        onChange={(e) => setTarget(e.target.value)}
                                        class="w-full bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] rounded-xl text-slate-900 dark:text-white h-12 px-4 text-sm font-medium outline-none" 
                                        placeholder="Ex: COMEX / Leaders" 
                                    />
                                </label>
                                <label class="flex flex-col gap-2">
                                    <span class="text-slate-500 dark:text-text-secondary text-[10px] font-black uppercase tracking-wider">Tonalité Experte</span>
                                    <div class="relative">
                                        <select 
                                            value={tone}
                                            onChange={(e) => setTone(e.target.value)}
                                            class="w-full bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] rounded-xl text-slate-900 dark:text-white h-12 px-4 text-xs font-bold outline-none appearance-none cursor-pointer"
                                        >
                                            {TONALITIES.map((t, idx) => <option key={idx} value={t}>{t}</option>)}
                                        </select>
                                        <span class="material-symbols-outlined absolute right-3 top-3 text-slate-400 pointer-events-none">expand_more</span>
                                    </div>
                                </label>
                            </div>

                            <div class="flex flex-col gap-2">
                                <span class="text-slate-500 dark:text-text-secondary text-[10px] font-black uppercase tracking-wider">Source d'Information</span>
                                <div class="grid grid-cols-2 gap-3">
                                    <button 
                                        onClick={() => setDataSource('knowledge')}
                                        className={`flex items-center justify-center gap-2 h-12 rounded-xl border-2 transition-all text-[10px] font-black uppercase tracking-widest ${dataSource === 'knowledge' ? 'bg-primary/10 border-primary text-primary shadow-lg shadow-primary/20' : 'bg-gray-50 dark:bg-[#111722] border-gray-200 dark:border-[#324467] text-slate-500'}`}
                                    >
                                        <span class="material-symbols-outlined text-[18px]">school</span>
                                        Archives Docteur
                                    </button>
                                    <button 
                                        onClick={() => setDataSource('web')}
                                        className={`flex items-center justify-center gap-2 h-12 rounded-xl border-2 transition-all text-[10px] font-black uppercase tracking-widest ${dataSource === 'web' ? 'bg-blue-100 dark:bg-blue-900/30 border-blue-500 text-blue-600 shadow-lg shadow-blue-500/20' : 'bg-gray-50 dark:bg-[#111722] border-gray-200 dark:border-[#324467] text-slate-500'}`}
                                    >
                                        <span class="material-symbols-outlined text-[18px]">travel_explore</span>
                                        Actualité Web
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        class="w-full bg-slate-900 dark:bg-primary hover:scale-[1.02] active:scale-[0.98] text-white font-black uppercase tracking-[0.2em] py-5 px-8 rounded-2xl transition-all shadow-2xl flex justify-center items-center gap-3 group disabled:opacity-50"
                    >
                        {isGenerating ? <><span class="material-symbols-outlined animate-spin">sync</span> Analyse Doctorale...</> : <><span class="material-symbols-outlined relative z-10">draw</span> Produire l'Expertise</>}
                    </button>
                </div>

                <div class="lg:col-span-7 flex flex-col h-full">
                    <div class="bg-white dark:bg-card-dark rounded-2xl border border-gray-200 dark:border-[#324467] shadow-2xl flex flex-col flex-1 min-h-[500px] overflow-hidden">
                        <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-[#324467] bg-gray-50 dark:bg-[#1a2333]">
                            <h3 class="text-slate-900 dark:text-white text-sm font-black uppercase tracking-widest flex items-center gap-3">
                                <span class="material-symbols-outlined text-primary">description</span>
                                Cabinet de Rédaction
                            </h3>
                            <div class="flex gap-2">
                                <button class="px-4 py-2 rounded-xl bg-primary/10 text-primary text-xs font-black uppercase tracking-widest hover:bg-primary/20 transition-all">Brouillon IA</button>
                            </div>
                        </div>
                        <div class="flex-1 relative">
                            <textarea 
                                value={context}
                                onChange={(e) => setContext(e.target.value)}
                                class="w-full h-full bg-white dark:bg-[#111722] text-slate-900 dark:text-white p-8 resize-none border-none focus:ring-0 text-lg leading-relaxed font-newsreader outline-none placeholder:text-slate-400 dark:placeholder:text-slate-700" 
                                placeholder="Détaillez ici l'objet de votre demande doctorale ou collez les éléments de base du dossier..."
                            ></textarea>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModuleConfiguration;