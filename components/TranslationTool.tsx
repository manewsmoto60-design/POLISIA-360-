import React, { useState, useEffect, useCallback } from 'react';
import { translateText } from '../services/geminiService';

interface TranslationToolProps {
    onBack: () => void;
}

// Supported languages configuration
const LANGUAGES = [
    { name: 'Français', code: 'fr-FR' },
    { name: 'Anglais', code: 'en-US' },
    { name: 'Lingala', code: 'ln' },
    { name: 'Kikongo', code: 'kg' },
    { name: 'Tshiluba', code: 'lua' },
    { name: 'Swahili', code: 'sw' },
];

const TranslationTool: React.FC<TranslationToolProps> = ({ onBack }) => {
    const [sourceLang, setSourceLang] = useState('Détecter la langue');
    const [targetLang, setTargetLang] = useState('Lingala');
    const [inputText, setInputText] = useState('');
    const [outputText, setOutputText] = useState('');
    const [isTranslating, setIsTranslating] = useState(false);
    const [isCopied, setIsCopied] = useState(false);

    // Debounce translation
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (inputText.trim()) {
                setIsTranslating(true);
                const result = await translateText(inputText, targetLang, sourceLang);
                setOutputText(result);
                setIsTranslating(false);
            } else {
                setOutputText('');
            }
        }, 800); // 800ms delay to avoid spamming API

        return () => clearTimeout(timer);
    }, [inputText, sourceLang, targetLang]);

    const handleSwap = () => {
        if (sourceLang === 'Détecter la langue') {
            // Can't swap if source is auto, so we default to English or just alert/do nothing
            setSourceLang(targetLang);
            setTargetLang('Français'); // Default fallback
        } else {
            setSourceLang(targetLang);
            setTargetLang(sourceLang);
        }
        // Swap text
        setInputText(outputText);
        setOutputText(inputText);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(outputText);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const handleListen = () => {
        if (!outputText) return;
        
        // Find ISO code
        const langObj = LANGUAGES.find(l => l.name === targetLang);
        const langCode = langObj ? langObj.code : 'fr-FR'; // Fallback to FR

        const utterance = new SpeechSynthesisUtterance(outputText);
        utterance.lang = langCode;
        window.speechSynthesis.speak(utterance);
    };

    return (
        <div class="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-slate-900 dark:text-white overflow-x-hidden animate-in fade-in duration-300">
            {/* Top Navigation Bar */}
            <header class="w-full border-b border-border-light dark:border-[#232f48] bg-surface-light dark:bg-background-dark px-4 lg:px-10 py-3 sticky top-0 z-50">
                <div class="max-w-[1440px] mx-auto flex items-center justify-between whitespace-nowrap">
                    {/* Logo Section */}
                    <div class="flex items-center gap-3 cursor-pointer" onClick={onBack}>
                        <div class="size-8 text-primary relative">
                            {/* Custom Logo SVG based on request */}
                            <svg class="h-full w-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M24 4L42 12V24C42 35.0457 34.2091 44.8954 24 48C13.7909 44.8954 6 35.0457 6 24V12L24 4Z" fill="currentColor" fillOpacity="0.2"></path>
                                <path d="M24 8L38 14V24C38 32.72 31.97 40.58 24 43C16.03 40.58 10 32.72 10 24V14L24 8Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path>
                                <circle cx="24" cy="24" fill="#fbbf24" r="6"></circle>
                                <circle cx="24" cy="24" fill="#ef4444" r="2"></circle>
                            </svg>
                        </div>
                        <h2 class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Polisia</h2>
                    </div>
                    {/* Navigation Links */}
                    <div class="hidden md:flex flex-1 justify-center gap-8 items-center">
                        <a onClick={onBack} class="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors cursor-pointer">Retour</a>
                        <a class="text-primary text-sm font-bold border-b-2 border-primary pb-0.5 cursor-pointer">Traduction</a>
                        <a href="#" class="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors cursor-pointer">Aide</a>
                    </div>
                    {/* Theme Toggle & Profile */}
                    <div class="flex items-center justify-end gap-4">
                        <button class="flex items-center justify-center rounded-lg h-9 w-9 hover:bg-slate-100 dark:hover:bg-[#232f48] text-slate-500 dark:text-white transition-colors">
                            <span class="material-symbols-outlined text-[20px]">light_mode</span>
                        </button>
                        <div class="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-polisia-red p-[2px] cursor-pointer" title="Profil">
                            <div class="h-full w-full rounded-full bg-surface-light dark:bg-background-dark flex items-center justify-center overflow-hidden">
                                <img alt="Profile" class="h-full w-full object-cover" src="https://picsum.photos/100/100" />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main class="flex-1 w-full max-w-[1440px] mx-auto px-4 lg:px-10 py-6 lg:py-8 flex flex-col gap-4">
                {/* Language Control Bar */}
                <div class="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-2 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
                    
                    {/* Source Languages (Circle 1) */}
                    <div class="flex items-center gap-1 w-full md:w-auto overflow-x-auto no-scrollbar">
                        <button 
                            onClick={() => setSourceLang('Détecter la langue')}
                            class={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition-colors ${sourceLang === 'Détecter la langue' ? 'bg-primary text-white shadow-md' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#232f48]'}`}
                        >
                            <span class="material-symbols-outlined text-[18px]">language</span>
                            Détecter la langue
                        </button>
                        {['Français', 'Anglais', 'Lingala'].map(lang => (
                            <button 
                                key={lang}
                                onClick={() => setSourceLang(lang)}
                                class={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${sourceLang === lang ? 'bg-primary text-white font-semibold shadow-md' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#232f48]'}`}
                            >
                                {lang}
                            </button>
                        ))}
                        <div class="relative group">
                            <button class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-[#232f48] text-slate-500 dark:text-slate-400">
                                <span class="material-symbols-outlined text-[20px]">expand_more</span>
                            </button>
                            {/* Dropdown for Source */}
                            <div class="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-[#192233] border border-gray-200 dark:border-[#324467] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 h-64 overflow-y-auto">
                                {LANGUAGES.map(l => (
                                    <button 
                                        key={l.name} 
                                        onClick={() => setSourceLang(l.name)}
                                        class="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#232f48]"
                                    >
                                        {l.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Swap Button (Circle 2) */}
                    <button 
                        onClick={handleSwap}
                        class="h-10 w-10 flex-shrink-0 rounded-full border border-border-light dark:border-border-dark flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-primary hover:border-primary transition-all bg-surface-light dark:bg-surface-dark absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:static md:translate-x-0 md:translate-y-0 shadow-sm z-20"
                    >
                        <span class="material-symbols-outlined">swap_horiz</span>
                    </button>

                    {/* Target Languages (Circle 3) */}
                    <div class="flex items-center justify-end gap-1 w-full md:w-auto overflow-x-auto no-scrollbar mt-8 md:mt-0">
                        {['Français', 'Anglais', 'Lingala'].map(lang => (
                            <button 
                                key={lang}
                                onClick={() => setTargetLang(lang)}
                                class={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${targetLang === lang ? 'bg-primary text-white font-semibold shadow-md' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#232f48]'}`}
                            >
                                {lang}
                            </button>
                        ))}
                        <div class="relative group">
                            <button class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-[#232f48] text-slate-500 dark:text-slate-400">
                                <span class="material-symbols-outlined text-[20px]">expand_more</span>
                            </button>
                             {/* Dropdown for Target */}
                             <div class="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-[#192233] border border-gray-200 dark:border-[#324467] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 h-64 overflow-y-auto">
                                {LANGUAGES.map(l => (
                                    <button 
                                        key={l.name} 
                                        onClick={() => setTargetLang(l.name)}
                                        class="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#232f48]"
                                    >
                                        {l.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Translation Workspace */}
                <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Source Input Card */}
                    <div class="group relative flex flex-col bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary/50 transition-shadow">
                        <div class="flex-1 p-4 lg:p-6">
                            <div class="flex justify-between items-start mb-2">
                                <label class="sr-only" htmlFor="source-text">Texte source</label>
                            </div>
                            <textarea 
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                class="w-full h-full min-h-[300px] bg-transparent border-none p-0 text-lg lg:text-xl text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none focus:ring-0 leading-relaxed outline-none" 
                                id="source-text" 
                                placeholder="Écrivez ou collez le texte à traduire"
                            ></textarea>
                            {/* Close button shown when content exists */}
                            {inputText && (
                                <button 
                                    onClick={() => setInputText('')}
                                    class="absolute top-4 right-4 p-1 rounded-full hover:bg-slate-200 dark:hover:bg-[#324467] text-slate-400 transition-colors"
                                >
                                    <span class="material-symbols-outlined text-[20px]">close</span>
                                </button>
                            )}
                        </div>
                        {/* Source Tools Footer */}
                        <div class="px-4 py-3 flex items-center justify-between border-t border-border-light dark:border-border-dark/50">
                            <div class="flex gap-2">
                                <button class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#232f48] text-primary transition-colors" title="Entrée vocale">
                                    <span class="material-symbols-outlined text-[22px] filled">mic</span>
                                </button>
                            </div>
                            <span class="text-xs font-medium text-slate-400">{inputText.length} / 5,000</span>
                        </div>
                    </div>

                    {/* Translation Output Card */}
                    <div class="relative flex flex-col bg-slate-100 dark:bg-[#151b28] border border-border-light dark:border-border-dark rounded-xl shadow-inner">
                        <div class="flex-1 p-4 lg:p-6 flex flex-col">
                            {/* Loading State / Result */}
                            <div class="flex-1">
                                {isTranslating ? (
                                    <div class="flex items-center gap-3 text-slate-500 dark:text-slate-400 animate-pulse mt-4">
                                        <span class="material-symbols-outlined animate-spin">sync</span>
                                        <span>Traduction en cours...</span>
                                    </div>
                                ) : (
                                    /* Result Text */
                                    <p class="text-lg lg:text-xl text-slate-800 dark:text-white leading-relaxed animate-[fadeIn_0.5s_ease-in-out] whitespace-pre-wrap">
                                        {outputText || (
                                            <span class="text-slate-400 dark:text-slate-600 italic">La traduction s'affichera ici...</span>
                                        )}
                                    </p>
                                )}
                            </div>
                        </div>
                        {/* Output Tools Footer (Circle 5) */}
                        <div class="px-4 py-3 flex items-center justify-between border-t border-slate-200 dark:border-border-dark/50">
                            <div class="flex items-center gap-2">
                                <button 
                                    onClick={handleListen}
                                    disabled={!outputText}
                                    class="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white dark:hover:bg-[#232f48] text-slate-600 dark:text-slate-300 transition-colors border border-transparent hover:border-border-light dark:hover:border-border-dark hover:shadow-sm disabled:opacity-50" 
                                    title="Écouter"
                                >
                                    <span class="material-symbols-outlined text-[20px]">volume_up</span>
                                    <span class="text-xs font-semibold hidden lg:inline-block">Écouter</span>
                                </button>
                                <button 
                                    onClick={handleCopy}
                                    disabled={!outputText}
                                    class="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white dark:hover:bg-[#232f48] text-primary transition-colors border border-transparent hover:border-border-light dark:hover:border-border-dark hover:shadow-sm group disabled:opacity-50" 
                                    title="Copier"
                                >
                                    <span class="material-symbols-outlined text-[20px] group-active:scale-90 transition-transform">
                                        {isCopied ? 'check' : 'content_copy'}
                                    </span>
                                    <span class="text-xs font-semibold hidden lg:inline-block">
                                        {isCopied ? 'Copié !' : 'Copier'}
                                    </span>
                                </button>
                            </div>
                            <div class="flex gap-1">
                                <button class="p-2 rounded-lg hover:bg-white dark:hover:bg-[#232f48] text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors" title="Bonne traduction">
                                    <span class="material-symbols-outlined text-[20px]">thumb_up</span>
                                </button>
                                <button class="p-2 rounded-lg hover:bg-white dark:hover:bg-[#232f48] text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors" title="Mauvaise traduction">
                                    <span class="material-symbols-outlined text-[20px]">thumb_down</span>
                                </button>
                                <button class="p-2 rounded-lg hover:bg-white dark:hover:bg-[#232f48] text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors ml-2" title="Partager">
                                    <span class="material-symbols-outlined text-[20px]">share</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* History / Suggestions Section */}
                <div class="mt-4 flex flex-col gap-4">
                    <h3 class="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider px-1">Historique récent</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div class="bg-surface-light dark:bg-surface-dark p-4 rounded-lg border border-border-light dark:border-border-dark flex flex-col gap-2 cursor-pointer hover:border-primary/50 transition-colors group">
                            <div class="flex justify-between items-start">
                                <span class="text-xs font-medium text-slate-400">Anglais → Français</span>
                                <button class="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-primary transition-all">
                                    <span class="material-symbols-outlined text-[18px]">star</span>
                                </button>
                            </div>
                            <p class="text-slate-800 dark:text-slate-200 text-sm truncate">Hello, how are you doing today?</p>
                            <p class="text-slate-500 dark:text-slate-400 text-sm truncate">Bonjour, comment allez-vous aujourd'hui ?</p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Simple Footer */}
            <footer class="w-full py-6 text-center text-slate-500 dark:text-slate-600 text-xs">
                <p>© 2024 Polisia Inc. Tous droits réservés.</p>
            </footer>
        </div>
    );
};

export default TranslationTool;