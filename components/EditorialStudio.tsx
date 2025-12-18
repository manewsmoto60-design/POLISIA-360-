import React, { useState } from 'react';
import { generateEditorialContent } from '../services/geminiService';

interface EditorialStudioProps {
    onBack: () => void;
}

const EditorialStudio: React.FC<EditorialStudioProps> = ({ onBack }) => {
    const [step, setStep] = useState<'config' | 'editor'>('config');
    const [promptConfig, setPromptConfig] = useState('');
    const [generatedContent, setGeneratedContent] = useState('');
    const [isThinking, setIsThinking] = useState(false);

    const handleLaunch = async () => {
        setStep('editor');
        setIsThinking(true);
        // Using Gemini 3 Pro with thinking requires a bit of time, so we show a specific UI state
        const content = await generateEditorialContent(`Sujet: ${promptConfig}. Génère un plan détaillé et une introduction de qualité éditoriale.`);
        setGeneratedContent(content);
        setIsThinking(false);
    };

    const fillPromptWithAI = () => {
        const topics = [
            "L'impact de l'intelligence artificielle sur l'administration publique de demain.",
            "Analyse des enjeux géopolitiques actuels en Afrique de l'Ouest.",
            "Stratégies pour une communication de crise efficace en politique.",
            "Le rôle des réseaux sociaux dans les campagnes électorales modernes."
        ];
        const randomTopic = topics[Math.floor(Math.random() * topics.length)];
        setPromptConfig(randomTopic);
    };

    if (step === 'config') {
        return (
            <div class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased min-h-screen flex flex-col animate-in fade-in duration-300">
                {/* Top Navigation */}
                <header class="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-surface-light/95 dark:bg-[#111722]/95 backdrop-blur supports-[backdrop-filter]:bg-surface-light/60 dark:supports-[backdrop-filter]:bg-[#111722]/60">
                    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                        <div class="flex items-center gap-4">
                            <div class="flex items-center gap-2 text-primary dark:text-white cursor-pointer" onClick={onBack}>
                                <div class="size-8 rounded bg-primary flex items-center justify-center text-white">
                                    <span class="material-symbols-outlined text-[20px]">local_police</span>
                                </div>
                                <h2 class="text-xl font-bold tracking-tight">Polisia</h2>
                            </div>
                            {/* Breadcrumbs (Hidden on mobile) */}
                            <div class="hidden md:flex items-center ml-8 text-sm font-medium text-slate-500 dark:text-slate-400">
                                <a onClick={onBack} class="hover:text-primary dark:hover:text-white transition-colors cursor-pointer">Génération</a>
                                <span class="mx-2 text-slate-300 dark:text-slate-600">/</span>
                                <span class="text-slate-900 dark:text-white font-semibold">Contenu Long</span>
                            </div>
                        </div>
                        <div class="flex items-center gap-6">
                            <nav class="hidden md:flex items-center gap-6">
                                <a class="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white transition-colors cursor-pointer" onClick={() => alert("Accès Projets")}>Projets</a>
                                <a class="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white transition-colors cursor-pointer" onClick={() => alert("Accès Archives")}>Archives</a>
                            </nav>
                            <div class="h-6 w-px bg-gray-200 dark:bg-gray-700 hidden md:block"></div>
                            <button class="relative rounded-full bg-slate-100 dark:bg-surface-dark p-1 ring-1 ring-gray-200 dark:ring-gray-700 hover:ring-primary dark:hover:ring-primary transition-all">
                                <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8" style={{ backgroundImage: 'url("https://picsum.photos/100/100")' }}></div>
                            </button>
                        </div>
                    </div>
                </header>
                <main class="flex-1 py-10">
                    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                        {/* Page Heading */}
                        <div class="mb-10">
                            <h1 class="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl mb-2">Config. Contenu Long</h1>
                            <p class="text-lg text-slate-600 dark:text-slate-400">Paramétrez les détails pour la génération de vos documents complexes et longs formats.</p>
                        </div>
                        {/* Main Form Container */}
                        <div class="space-y-8">
                            {/* Section 1: Document Type */}
                            <section class="rounded-xl bg-surface-light dark:bg-surface-dark p-6 shadow-sm ring-1 ring-gray-200 dark:ring-gray-800">
                                <div class="flex items-center gap-3 mb-6">
                                    <span class="material-symbols-outlined text-primary text-2xl">description</span>
                                    <h3 class="text-lg font-semibold text-slate-900 dark:text-white">Format du Document</h3>
                                </div>
                                <div class="grid gap-6 sm:grid-cols-2">
                                    <div class="col-span-2 sm:col-span-1">
                                        <label class="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-200 mb-2">Type de Document</label>
                                        <div class="relative">
                                            <select class="block w-full rounded-lg border-0 py-3 pl-4 pr-10 text-slate-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-primary sm:text-sm sm:leading-6 dark:bg-[#111722] dark:text-white dark:ring-gray-700 dark:focus:ring-primary">
                                                <option>Livres (100 pages)</option>
                                                <option>Biographies</option>
                                                <option>Brochures</option>
                                                <option>Magazines</option>
                                                <option>Tracts</option>
                                                <option>Journaux</option>
                                            </select>
                                        </div>
                                        <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">Le format affectera la structure des chapitres générés.</p>
                                    </div>
                                    <div class="col-span-2 sm:col-span-1">
                                        <label class="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-200 mb-2">Langue cible</label>
                                        <div class="flex items-center w-full rounded-lg border-0 bg-gray-50 dark:bg-[#111722] py-3 px-4 ring-1 ring-inset ring-gray-300 dark:ring-gray-700 opacity-80 cursor-not-allowed">
                                            <span class="text-lg mr-2">🇫🇷</span>
                                            <span class="text-sm text-slate-900 dark:text-white font-medium">Français</span>
                                            <span class="ml-auto material-symbols-outlined text-gray-400 text-sm">lock</span>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            {/* Section 2: Tone & Style */}
                            <section class="rounded-xl bg-surface-light dark:bg-surface-dark p-6 shadow-sm ring-1 ring-gray-200 dark:ring-gray-800">
                                <div class="flex items-center gap-3 mb-6">
                                    <span class="material-symbols-outlined text-accent-yellow text-2xl">tune</span>
                                    <h3 class="text-lg font-semibold text-slate-900 dark:text-white">Tonalité et Style</h3>
                                </div>
                                <div class="grid gap-6 sm:grid-cols-2">
                                    <div class="col-span-2 sm:col-span-1">
                                        <label class="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-200 mb-2">Tonalité (Preset)</label>
                                        <select class="block w-full rounded-lg border-0 py-3 pl-4 pr-10 text-slate-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-primary sm:text-sm sm:leading-6 dark:bg-[#111722] dark:text-white dark:ring-gray-700 dark:focus:ring-primary">
                                            <option>Professionnel</option>
                                            <option>Satirique</option>
                                            <option>Académique</option>
                                            <option>Journalistique</option>
                                            <option>Storytelling</option>
                                        </select>
                                    </div>
                                    <div class="col-span-2 sm:col-span-1">
                                        <label class="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-200 mb-2">Nuance spécifique <span class="text-slate-400 font-normal">(Optionnel)</span></label>
                                        <input class="block w-full rounded-lg border-0 py-3 px-4 text-slate-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-primary sm:text-sm sm:leading-6 dark:bg-[#111722] dark:text-white dark:ring-gray-700 dark:focus:ring-primary" placeholder="Ex: Empathique, incisif..." type="text"/>
                                    </div>
                                </div>
                            </section>
                            {/* Section 3: Subject & Prompt */}
                            <section class="rounded-xl bg-surface-light dark:bg-surface-dark p-6 shadow-sm ring-1 ring-gray-200 dark:ring-gray-800">
                                <div class="flex items-center justify-between mb-6 flex-wrap gap-4">
                                    <div class="flex items-center gap-3">
                                        <span class="material-symbols-outlined text-accent-red text-2xl">edit_note</span>
                                        <h3 class="text-lg font-semibold text-slate-900 dark:text-white">Sujet de rédaction</h3>
                                    </div>
                                    <button 
                                        onClick={fillPromptWithAI}
                                        class="group inline-flex items-center gap-2 rounded-full bg-accent-yellow/10 px-4 py-2 text-sm font-medium text-yellow-700 dark:text-yellow-400 hover:bg-accent-yellow/20 transition-colors border border-yellow-200 dark:border-yellow-900/50" 
                                        type="button"
                                    >
                                        <span class="material-symbols-outlined text-lg animate-pulse">auto_awesome</span>
                                        <span>Générer par IA</span>
                                    </button>
                                </div>
                                <div class="relative">
                                    <label class="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-200 mb-2" htmlFor="prompt">Intitulé de l'Invité (Prompt)</label>
                                    <textarea 
                                        value={promptConfig}
                                        onChange={(e) => setPromptConfig(e.target.value)}
                                        class="block w-full rounded-lg border-0 py-3 px-4 text-slate-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-primary sm:text-sm sm:leading-6 dark:bg-[#111722] dark:text-white dark:ring-gray-700 dark:focus:ring-primary" 
                                        id="prompt" 
                                        placeholder="Décrivez le sujet principal, les thèmes clés à aborder et les objectifs de ce document..." 
                                        rows={5}
                                    ></textarea>
                                    <div class="mt-2 flex justify-end">
                                        <span class="text-xs text-slate-400">{promptConfig.length} / 2000 caractères</span>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </main>
                {/* Sticky Footer Action */}
                <div class="sticky bottom-0 z-30 border-t border-gray-200 dark:border-gray-800 bg-surface-light dark:bg-surface-dark py-4 px-4 sm:px-6 lg:px-8 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] dark:shadow-none">
                    <div class="mx-auto flex max-w-4xl items-center justify-between">
                        <div class="hidden sm:flex flex-col">
                            <span class="text-sm font-medium text-slate-900 dark:text-white">Estimation</span>
                            <span class="text-xs text-slate-500 dark:text-slate-400">Temps de génération: ~5 mins</span>
                        </div>
                        <div class="flex w-full sm:w-auto items-center gap-4 justify-end">
                            <button onClick={onBack} class="text-sm font-semibold leading-6 text-slate-900 dark:text-slate-300 hover:text-primary dark:hover:text-white px-3 py-2" type="button">
                                Annuler
                            </button>
                            <button 
                                onClick={handleLaunch}
                                disabled={!promptConfig}
                                class="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all disabled:opacity-50" 
                                type="button"
                            >
                                <span class="material-symbols-outlined">rocket_launch</span>
                                Lancer la génération
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Editor Step
    return (
        <div class="bg-background-light dark:bg-background-dark font-display text-white overflow-hidden h-screen flex flex-col animate-in fade-in duration-300">
            {/* Top Navigation Bar */}
            <header class="flex-none flex items-center justify-between whitespace-nowrap border-b border-solid border-b-surface-dark px-6 py-3 bg-background-dark z-20">
                <div class="flex items-center gap-4 text-white cursor-pointer" onClick={onBack}>
                    <div class="size-8 flex items-center justify-center bg-primary/20 rounded-lg text-primary">
                        <span class="material-symbols-outlined">shield</span>
                    </div>
                    <h2 class="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Polisia</h2>
                </div>
                <div class="flex flex-1 justify-end gap-8">
                    <div class="flex items-center gap-9 hidden md:flex">
                        <a class="text-white text-sm font-medium leading-normal hover:text-primary transition-colors cursor-pointer">Projets</a>
                        <a class="text-white text-sm font-medium leading-normal hover:text-primary transition-colors cursor-pointer">Archives</a>
                        <a onClick={() => setStep('config')} class="text-white text-sm font-medium leading-normal hover:text-primary transition-colors cursor-pointer">Paramètres</a>
                    </div>
                    <div class="flex gap-3">
                        <button class="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-surface-dark hover:bg-[#2f3e5c] text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors">
                            <span class="material-symbols-outlined mr-2 text-[20px]">save</span>
                            <span class="truncate">Sauvegarder</span>
                        </button>
                    </div>
                </div>
            </header>
            <div class="flex flex-1 overflow-hidden">
                {/* Sidebar: Table of Contents */}
                <aside class="w-80 flex-none bg-background-dark border-r border-surface-dark flex flex-col h-full hidden lg:flex">
                    <div class="p-4 pb-0 flex flex-col gap-1">
                        <h1 class="text-white text-base font-bold leading-normal">Structure</h1>
                        <p class="text-text-muted text-xs font-normal leading-normal">Plan du document</p>
                    </div>
                    <div class="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
                        {/* Completed Item */}
                        <div class="group flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface-dark cursor-pointer transition-colors">
                            <span class="material-symbols-filled text-accent-green text-[20px]">check_circle</span>
                            <div class="flex-1">
                                <p class="text-white text-sm font-medium leading-normal">1. Introduction</p>
                            </div>
                        </div>
                        {/* Active Item */}
                        <div class="group flex flex-col gap-2 p-3 rounded-lg bg-surface-dark border border-primary/30 relative">
                            <div class="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-l-lg"></div>
                            <div class="flex items-center gap-3">
                                {isThinking ? (
                                     <span class="material-symbols-outlined text-primary text-[20px] animate-spin">psychology</span>
                                ) : (
                                    <span class="material-symbols-outlined text-primary text-[20px]">radio_button_checked</span>
                                )}
                                <p class="text-white text-sm font-bold leading-normal">2. Développement</p>
                            </div>
                        </div>
                    </div>
                </aside>
                {/* Main Content Area: Chat & Editor */}
                <main class="flex-1 flex flex-col h-full bg-background-dark relative">
                    {/* Context Header */}
                    <div class="flex-none px-6 py-4 border-b border-surface-dark flex items-center justify-between bg-background-dark/95 backdrop-blur z-10">
                        <div class="flex flex-col gap-1">
                            <div class="flex items-center gap-2">
                                <span class={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${isThinking ? 'bg-primary/20 text-primary border-primary/20' : 'bg-green-500/20 text-green-500 border-green-500/20'}`}>
                                    {isThinking ? 'Génération' : 'Terminé'}
                                </span>
                                <h1 class="text-white text-xl font-bold leading-tight">{promptConfig || "Nouveau Document"}</h1>
                            </div>
                            <p class="text-text-muted text-sm flex items-center gap-1">
                                <span class="material-symbols-outlined text-[16px]">forum</span>
                                Mode conversationnel actif • Polisia IA
                            </p>
                        </div>
                    </div>
                    {/* Chat Stream */}
                    <div class="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
                        {isThinking && (
                             <div class="flex flex-col items-center justify-center gap-4 py-20 opacity-70">
                                <span class="material-symbols-outlined animate-spin text-white text-4xl">psychology</span>
                                <div class="text-center">
                                    <p class="text-white font-bold text-lg">Gemini réfléchit...</p>
                                    <p class="text-slate-400 text-sm">Le modèle analyse votre demande complexe.</p>
                                </div>
                             </div>
                        )}
                        {generatedContent && (
                            <div class="flex items-end gap-3 max-w-4xl animate-in fade-in slide-in-from-bottom-4">
                                <div class="bg-primary/20 p-1 rounded-full shrink-0 border border-primary/30">
                                    <div class="w-8 h-8 rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://picsum.photos/100/100?random=1")' }}></div>
                                </div>
                                <div class="flex flex-col gap-1 w-full">
                                    <span class="text-text-muted text-xs ml-1">Polisia AI</span>
                                    <div class="bg-surface-dark text-white p-6 rounded-2xl rounded-bl-none border border-white/5 flex flex-col gap-4">
                                        <div class="prose prose-invert prose-sm max-w-none whitespace-pre-wrap">
                                            {generatedContent}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default EditorialStudio;