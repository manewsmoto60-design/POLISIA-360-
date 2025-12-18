
import React, { useState } from 'react';
// Fix: Import StrategicNameResult from the types file where it is defined
import { generateStrategicNames } from '../services/geminiService';
import { StrategicNameResult } from '../types';

interface StrategicNamesProps {
    onBack: () => void;
}

const StrategicNames: React.FC<StrategicNamesProps> = ({ onBack }) => {
    // State for inputs
    const [targetType, setTargetType] = useState('Adversaire politique');
    const [tone, setTone] = useState('Critique stratégique');
    const [region, setRegion] = useState('');
    const [context, setContext] = useState('');
    const [impact, setImpact] = useState(3);
    const [length, setLength] = useState('Court');
    
    // State for results
    const [results, setResults] = useState<StrategicNameResult[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = async () => {
        if (!context.trim()) {
            alert("Veuillez décrire le contexte de la campagne.");
            return;
        }

        setIsGenerating(true);
        const data = await generateStrategicNames(targetType, tone, region, context, impact, length);
        setResults(data);
        setIsGenerating(false);
    };

    return (
        <div class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 transition-colors duration-200 min-h-screen flex flex-col animate-in fade-in duration-300">
            {/* Top Navigation Bar */}
            <header class="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur supports-[backdrop-filter]:bg-surface-light/60">
                <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div class="flex items-center gap-4 cursor-pointer" onClick={onBack}>
                        {/* Logo Icon */}
                        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                            <span class="material-symbols-outlined">policy</span>
                        </div>
                        <h1 class="text-xl font-black tracking-tight text-slate-900 dark:text-white">Polisia</h1>
                    </div>
                    {/* Desktop Nav */}
                    <nav class="hidden md:flex flex-1 items-center justify-center gap-8">
                        <a onClick={onBack} class="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors cursor-pointer">Accueil</a>
                        <a onClick={onBack} class="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors cursor-pointer">Outils</a>
                        <a class="text-sm font-bold text-primary dark:text-primary border-b-2 border-primary pb-0.5 cursor-pointer">Noms Stratégiques</a>
                    </nav>
                    {/* Right Actions */}
                    <div class="flex items-center gap-4">
                        <div class="h-8 w-8 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                            <img alt="User profile" class="h-full w-full object-cover" src="https://picsum.photos/100/100" />
                        </div>
                    </div>
                </div>
            </header>

            <main class="flex-1 flex flex-col">
                {/* Page Heading */}
                <div class="border-b border-slate-200 bg-white dark:bg-surface-dark dark:border-slate-800">
                    <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                        <div class="flex flex-col gap-2">
                            <h2 class="text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                                Générateur de Noms Stratégiques
                            </h2>
                            <p class="max-w-2xl text-lg text-slate-600 dark:text-slate-400">
                                Créez des appellations percutantes pour vos adversaires, concepts et mouvements.
                            </p>
                        </div>
                    </div>
                </div>

                <div class="mx-auto flex w-full max-w-7xl flex-1 flex-col lg:flex-row">
                    {/* Left Column: Configuration */}
                    <aside class="w-full border-b border-slate-200 bg-slate-50 p-6 dark:bg-surface-dark dark:border-slate-800 lg:w-[400px] lg:border-b-0 lg:border-r shrink-0">
                        <form class="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                            <div class="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-700">
                                <span class="material-symbols-outlined text-primary">tune</span>
                                <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Configuration</h3>
                            </div>
                            {/* Type de cible */}
                            <div class="flex flex-col gap-2">
                                <label class="text-sm font-semibold text-slate-900 dark:text-slate-200">Type de cible</label>
                                <div class="relative">
                                    <select 
                                        value={targetType}
                                        onChange={(e) => setTargetType(e.target.value)}
                                        class="w-full appearance-none rounded-lg border border-slate-300 bg-white px-4 py-3 pr-10 text-slate-900 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                    >
                                        <option>Adversaire politique</option>
                                        <option>Groupe opposé</option>
                                        <option>Courant idéologique</option>
                                        <option>Projet de loi</option>
                                        <option>Scandale potentiel</option>
                                    </select>
                                    <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                                        <span class="material-symbols-outlined">expand_more</span>
                                    </span>
                                </div>
                            </div>
                            {/* Ton souhaité */}
                            <div class="flex flex-col gap-2">
                                <label class="text-sm font-semibold text-slate-900 dark:text-slate-200">Ton souhaité</label>
                                <div class="relative">
                                    <select 
                                        value={tone}
                                        onChange={(e) => setTone(e.target.value)}
                                        class="w-full appearance-none rounded-lg border border-slate-300 bg-white px-4 py-3 pr-10 text-slate-900 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                    >
                                        <option>Critique stratégique</option>
                                        <option>Neutre institutionnel</option>
                                        <option>Ironique subtil</option>
                                        <option>Alarmiste</option>
                                        <option>Technocratique</option>
                                    </select>
                                    <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                                        <span class="material-symbols-outlined">expand_more</span>
                                    </span>
                                </div>
                            </div>
                            {/* Région / Culture */}
                            <div class="flex flex-col gap-2">
                                <label class="text-sm font-semibold text-slate-900 dark:text-slate-200">Région / Culture <span class="text-xs font-normal text-slate-500">(Optionnel)</span></label>
                                <div class="relative">
                                    <select 
                                        value={region}
                                        onChange={(e) => setRegion(e.target.value)}
                                        class="w-full appearance-none rounded-lg border border-slate-300 bg-white px-4 py-3 pr-10 text-slate-900 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                    >
                                        <option value="">Global / Standard</option>
                                        <option>France - National</option>
                                        <option>France - Local / Rural</option>
                                        <option>Europe</option>
                                        <option>International</option>
                                    </select>
                                    <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                                        <span class="material-symbols-outlined">expand_more</span>
                                    </span>
                                </div>
                            </div>
                            {/* Contexte de campagne */}
                            <div class="flex flex-col gap-2">
                                <label class="text-sm font-semibold text-slate-900 dark:text-slate-200">Contexte de campagne</label>
                                <textarea 
                                    value={context}
                                    onChange={(e) => setContext(e.target.value)}
                                    class="min-h-[120px] w-full resize-y rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-600 dark:bg-slate-800 dark:text-white" 
                                    placeholder="Décrivez le contexte politique, le message à faire passer, le public ciblé... Ex: Opposition à une réforme des retraites jugée injuste."
                                ></textarea>
                            </div>
                            {/* Options Intelligentes */}
                            <div class="flex flex-col gap-4 rounded-lg border border-slate-200 bg-slate-100 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                                <p class="text-xs font-bold uppercase text-slate-500">Options Intelligentes</p>
                                {/* Niveau d'impact */}
                                <div>
                                    <div class="mb-1 flex justify-between">
                                        <span class="text-sm text-slate-700 dark:text-slate-300">Niveau d'impact</span>
                                        <span class="text-sm font-medium text-[#d92b2b]">{impact === 1 ? 'Subtil' : impact === 2 ? 'Modéré' : 'Fort'}</span>
                                    </div>
                                    <input 
                                        class="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-300 accent-[#d92b2b] dark:bg-slate-600" 
                                        max="3" 
                                        min="1" 
                                        type="range" 
                                        value={impact}
                                        onChange={(e) => setImpact(parseInt(e.target.value))}
                                    />
                                    <div class="flex justify-between text-[10px] text-slate-500 mt-1">
                                        <span>Subtil</span>
                                        <span>Modéré</span>
                                        <span>Fort</span>
                                    </div>
                                </div>
                                {/* Longueur */}
                                <div>
                                    <span class="mb-2 block text-sm text-slate-700 dark:text-slate-300">Longueur du nom</span>
                                    <div class="flex gap-2">
                                        {['Court', 'Moyen', 'Long'].map((len) => (
                                            <label key={len} class="flex-1 cursor-pointer">
                                                <input 
                                                    checked={length === len}
                                                    onChange={() => setLength(len)}
                                                    class="peer sr-only" 
                                                    name="length" 
                                                    type="radio"
                                                />
                                                <div class="flex items-center justify-center rounded border border-slate-300 bg-white py-1.5 text-xs font-medium text-slate-600 peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-primary dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400 dark:peer-checked:border-primary dark:peer-checked:text-primary">
                                                    {len}
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            {/* CTA */}
                            <button 
                                onClick={handleGenerate}
                                disabled={isGenerating || !context}
                                class="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#d92b2b] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-red-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span class="relative z-10 flex items-center gap-2">
                                    {isGenerating ? (
                                        <>
                                            <span class="material-symbols-outlined animate-spin">sync</span>
                                            Génération...
                                        </>
                                    ) : (
                                        <>
                                            <span class="material-symbols-outlined">auto_awesome</span>
                                            Générer les noms
                                        </>
                                    )}
                                </span>
                                {/* Subtle shine effect */}
                                {!isGenerating && <div class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full"></div>}
                            </button>
                        </form>
                    </aside>
                    
                    {/* Right Column: Results */}
                    <section class="flex-1 bg-background-light p-6 dark:bg-background-dark lg:p-10">
                        <div class="mx-auto max-w-3xl">
                            <div class="mb-6 flex items-center justify-between">
                                <h3 class="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                                    <span class="material-symbols-outlined text-primary">format_list_bulleted</span>
                                    Résultats générés
                                </h3>
                                <div class="flex gap-2">
                                    <button class="flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors">
                                        <span class="material-symbols-outlined text-[16px]">history</span>
                                        Historique
                                    </button>
                                    <button class="flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors">
                                        <span class="material-symbols-outlined text-[16px]">download</span>
                                        Exporter
                                    </button>
                                </div>
                            </div>
                            
                            {/* Results List */}
                            <div class="flex flex-col gap-4">
                                {results.length === 0 && !isGenerating && (
                                    <div class="text-center py-12 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl">
                                        <span class="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-600 mb-2">lightbulb</span>
                                        <p class="text-slate-500 dark:text-slate-400">Configurez et lancez la génération pour voir les idées.</p>
                                    </div>
                                )}

                                {results.map((item, index) => (
                                    <div key={index} class={`group relative overflow-hidden rounded-xl border bg-white p-5 shadow-sm transition-all hover:shadow-md dark:bg-surface-dark ${item.isHighImpact ? 'border-[#d92b2b]/20 ring-1 ring-[#d92b2b]/10 dark:border-[#d92b2b]/30' : 'border-slate-200 hover:border-primary/50 dark:border-slate-700 dark:hover:border-primary/50'}`}>
                                        
                                        {/* Badge High Impact */}
                                        {item.isHighImpact && (
                                            <div class="absolute -right-8 top-4 rotate-45 bg-[#d92b2b] px-10 py-1 text-[10px] font-bold text-white shadow-sm">
                                                IMPACT FORT
                                            </div>
                                        )}
                                        
                                        {!item.isHighImpact && (
                                            <div class="absolute right-0 top-0 h-16 w-16 -translate-y-8 translate-x-8 rounded-full bg-amber-400/10 transition-all group-hover:bg-amber-400/20"></div>
                                        )}

                                        <div class="relative z-10">
                                            <div class="mb-1 flex items-start justify-between">
                                                <div class="flex flex-col pr-12">
                                                    <h4 class={`text-xl font-bold ${item.isHighImpact ? 'text-[#d92b2b] dark:text-red-400' : 'text-slate-900 dark:text-white'}`}>
                                                        {item.name}
                                                    </h4>
                                                    <span class="mt-1 inline-flex w-fit items-center rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                                                        {item.tag}
                                                    </span>
                                                </div>
                                                <div class="flex gap-1">
                                                    <button class="rounded p-1.5 text-slate-400 hover:bg-slate-50 hover:text-primary dark:hover:bg-slate-800 transition-colors" title="Favoris">
                                                        <span class="material-symbols-outlined text-[20px]">star</span>
                                                    </button>
                                                    <button 
                                                        onClick={() => navigator.clipboard.writeText(item.name)}
                                                        class="rounded p-1.5 text-slate-400 hover:bg-slate-50 hover:text-primary dark:hover:bg-slate-800 transition-colors" title="Copier"
                                                    >
                                                        <span class="material-symbols-outlined text-[20px]">content_copy</span>
                                                    </button>
                                                </div>
                                            </div>
                                            <div class="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-3 dark:border-slate-700/50">
                                                <div>
                                                    <span class="text-xs font-bold uppercase text-slate-400">Signification</span>
                                                    <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.meaning}</p>
                                                </div>
                                                <div>
                                                    <span class="text-xs font-bold uppercase text-slate-400">Intention Stratégique</span>
                                                    <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.intention}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Ethical Disclaimer */}
                            <div class="mt-12 rounded-lg border border-blue-100 bg-blue-50/50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/30">
                                <p class="text-xs text-slate-500 dark:text-slate-500">
                                    <span class="material-symbols-outlined mr-1 inline-block align-bottom text-[16px]">info</span>
                                    Note éthique : Les noms générés sont des constructions symboliques destinées à la communication stratégique et au débat d'idées.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default StrategicNames;
