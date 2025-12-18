import React, { useState, useRef, useEffect } from 'react';
import { enhancePrompt, imageToPrompt, translateText } from '../services/geminiService';

interface PromptGeneratorProps {
    onBack: () => void;
    onNavigate: (view: 'dashboard' | 'polisia-design' | 'translation-tool' | 'transcription-tool') => void;
}

const STYLES = ['Réaliste', 'Cinématique', 'Anime', '3D Render', 'Peinture à l\'huile', 'Cyberpunk', 'Minimaliste'];
const TONES = ['Épique', 'Sombre', 'Joyeux', 'Professionnel', 'Dramatique', 'MystÉRIEUX', 'Romantique'];
const FORMATS = ['16:9', '9:16', '1:1', '4:3', '21:9', '2:3'];

const PromptGenerator: React.FC<PromptGeneratorProps> = ({ onBack, onNavigate }) => {
    const [promptIdea, setPromptIdea] = useState('');
    const [generatedPrompt, setGeneratedPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [tab, setTab] = useState<'image' | 'video' | 'text' | 'reverse' | 'analysis'>('image');
    
    const [history, setHistory] = useState<string[]>([]);
    const [showHistory, setShowHistory] = useState(false);

    // DUAL REVERSE IMAGE STATE
    const [subjectImg, setSubjectImg] = useState<{file: File, base64: string} | null>(null);
    const [backgroundImg, setBackgroundImg] = useState<{file: File, base64: string} | null>(null);
    const [analysisImg, setAnalysisImg] = useState<{file: File, base64: string} | null>(null);
    const [mergeInstruction, setMergeInstruction] = useState('');

    const [selectedStyle, setSelectedStyle] = useState('Réaliste');
    const [selectedTone, setSelectedTone] = useState('Épique');
    const [selectedFormat, setSelectedFormat] = useState('16:9');
    
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [copyFeedback, setCopyFeedback] = useState(false);
    const [isImproving, setIsImproving] = useState(false);
    const [isTranslating, setIsTranslating] = useState(false);
    
    const dropdownRef = useRef<HTMLDivElement>(null);
    const analysisInputRef = useRef<HTMLInputElement>(null);
    const subjectInputRef = useRef<HTMLInputElement>(null);
    const bgInputRef = useRef<HTMLInputElement>(null);
    const historyRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) setActiveDropdown(null);
            if (historyRef.current && !historyRef.current.contains(event.target as Node)) setShowHistory(false);
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const addToHistory = (p: string) => {
        if (!p) return;
        setHistory(prev => [p, ...prev.slice(0, 9)]);
    };

    const handleGenerate = async () => {
        setIsGenerating(true);
        if (tab === 'reverse') {
            const imgs = [];
            if (subjectImg) imgs.push({ data: subjectImg.base64.split(',')[1], mimeType: subjectImg.file.type });
            if (backgroundImg) imgs.push({ data: backgroundImg.base64.split(',')[1], mimeType: backgroundImg.file.type });
            
            if (imgs.length > 0) {
                const result = await imageToPrompt(imgs, mergeInstruction);
                setGeneratedPrompt(result);
                addToHistory(result);
            }
        } else if (tab === 'analysis') {
            if (analysisImg) {
                const result = await imageToPrompt([{ data: analysisImg.base64.split(',')[1], mimeType: analysisImg.file.type }]);
                setGeneratedPrompt(result);
                addToHistory(result);
            } else {
                alert("Veuillez importer une image à analyser.");
            }
        } else {
            const options = `Style: ${selectedStyle}, Tone: ${selectedTone}, Format: ${selectedFormat}`;
            const result = await enhancePrompt(promptIdea, tab, options);
            setGeneratedPrompt(result);
            addToHistory(result);
        }
        setIsGenerating(false);
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, type: 'subject' | 'bg' | 'analysis') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                const base64 = ev.target?.result as string;
                if (type === 'subject') setSubjectImg({ file, base64 });
                else if (type === 'bg') setBackgroundImg({ file, base64 });
                else setAnalysisImg({ file, base64 });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleImprove = async () => {
        if (!generatedPrompt) return;
        setIsImproving(true);
        const result = await enhancePrompt(generatedPrompt, tab, "Technical, high precision, detailed lighting");
        setGeneratedPrompt(result);
        setIsImproving(false);
    };

    const handleTranslate = async () => {
        if (!generatedPrompt) return;
        setIsTranslating(true);
        const result = await translateText(generatedPrompt, "Français");
        setGeneratedPrompt(result);
        setIsTranslating(false);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedPrompt);
        setCopyFeedback(true);
        setTimeout(() => setCopyFeedback(false), 2000);
    };

    return (
        <div class="bg-white dark:bg-[#191919] text-[#141414] dark:text-white font-jakarta min-h-screen flex flex-col animate-in fade-in duration-300">
            <header class="sticky top-0 z-50 w-full border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
                    <div class="flex items-center gap-3 cursor-pointer" onClick={onBack}>
                        <div class="relative flex items-center justify-center size-8 bg-[#141414] dark:bg-white rounded-lg text-white dark:text-[#141414]">
                            <span class="material-symbols-outlined text-[20px]">auto_awesome</span>
                        </div>
                        <h2 class="text-xl font-bold tracking-tight">Polisia</h2>
                    </div>
                    <nav class="hidden md:flex items-center gap-1">
                        <a onClick={() => onNavigate('dashboard')} class="px-3 py-2 text-sm font-medium hover:text-polisia-blue transition-colors cursor-pointer">Accueil</a>
                        <a class="px-3 py-2 text-sm font-bold text-polisia-blue bg-polisia-blue/5 rounded-md cursor-pointer">Prompt Generator</a>
                    </nav>
                </div>
            </header>

            <main class="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                <div class="mb-8">
                    <h1 class="text-3xl md:text-4xl font-extrabold tracking-tight">Architecte de Prompts</h1>
                    <p class="text-neutral-500 dark:text-neutral-400 text-lg">Optimisez, fusionnez ou décodez des images pour vos créations IA.</p>
                </div>

                <div class="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-800 overflow-hidden">
                    <div class="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900">
                        <nav class="flex overflow-x-auto no-scrollbar">
                            {[
                                { id: 'image', icon: 'image', label: 'Image' },
                                { id: 'video', icon: 'movie', label: 'Vidéo' },
                                { id: 'text', icon: 'article', label: 'Texte' },
                                { id: 'analysis', icon: 'image_search', label: 'Reverse Prompt' },
                                { id: 'reverse', icon: 'auto_fix_high', label: 'Fusion Studio' }
                            ].map((t) => (
                                <button 
                                    key={t.id}
                                    onClick={() => setTab(t.id as any)}
                                    class={`flex-none md:flex-1 py-4 px-6 text-center text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap ${tab === t.id ? 'text-polisia-blue border-b-2 border-polisia-blue' : 'text-neutral-500'}`}
                                >
                                    <span class="material-symbols-outlined">{t.icon}</span>
                                    {t.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div class="p-6 md:p-8 space-y-6">
                        {tab === 'analysis' ? (
                             <div class="flex flex-col gap-6">
                                <div class="space-y-2">
                                    <label class="text-xs font-bold uppercase text-primary flex items-center gap-1">
                                        <span class="material-symbols-outlined text-sm">photo_camera</span> Image à décoder
                                    </label>
                                    <p class="text-xs text-neutral-500 dark:text-neutral-400">Importez une photo pour que l'IA génère le prompt technique capable de la recréer.</p>
                                    <input type="file" ref={analysisInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileSelect(e, 'analysis')} />
                                    <div 
                                        onClick={() => analysisInputRef.current?.click()} 
                                        class={`aspect-video max-h-80 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all group ${analysisImg ? 'border-polisia-blue bg-polisia-blue/5' : 'border-neutral-300 hover:border-polisia-blue'}`}
                                    >
                                        {analysisImg ? (
                                            <img src={analysisImg.base64} class="w-full h-full object-contain animate-in fade-in" />
                                        ) : (
                                            <>
                                                <span class="material-symbols-outlined text-4xl text-neutral-400 group-hover:scale-110 transition-transform">add_a_photo</span>
                                                <span class="text-sm font-bold text-neutral-400 mt-2">Cliquer pour importer une photo</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                             </div>
                        ) : tab === 'reverse' ? (
                            <div class="flex flex-col gap-6">
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div class="space-y-2">
                                        <label class="text-xs font-bold uppercase text-primary flex items-center gap-1">
                                            <span class="material-symbols-outlined text-sm">person</span> Image 1 : Le Sujet
                                        </label>
                                        <input type="file" ref={subjectInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileSelect(e, 'subject')} />
                                        <div onClick={() => subjectInputRef.current?.click()} class={`aspect-video rounded-xl border-2 border-dashed flex items-center justify-center cursor-pointer overflow-hidden ${subjectImg ? 'border-polisia-blue bg-polisia-blue/5' : 'border-neutral-300'}`}>
                                            {subjectImg ? <img src={subjectImg.base64} class="w-full h-full object-cover" /> : <span class="material-symbols-outlined text-3xl text-neutral-400">person_add</span>}
                                        </div>
                                    </div>
                                    <div class="space-y-2">
                                        <label class="text-xs font-bold uppercase text-primary flex items-center gap-1">
                                            <span class="material-symbols-outlined text-sm">landscape</span> Image 2 : L'Arrière-plan
                                        </label>
                                        <input type="file" ref={bgInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileSelect(e, 'bg')} />
                                        <div onClick={() => bgInputRef.current?.click()} class={`aspect-video rounded-xl border-2 border-dashed flex items-center justify-center cursor-pointer overflow-hidden ${backgroundImg ? 'border-polisia-blue bg-polisia-blue/5' : 'border-neutral-300'}`}>
                                            {backgroundImg ? <img src={backgroundImg.base64} class="w-full h-full object-cover" /> : <span class="material-symbols-outlined text-3xl text-neutral-400">add_photo_alternate</span>}
                                        </div>
                                    </div>
                                </div>
                                <textarea 
                                    value={mergeInstruction}
                                    onChange={(e) => setMergeInstruction(e.target.value)}
                                    class="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50 p-4 text-sm outline-none"
                                    placeholder="Ex: Placer la fille (Image 1) dans ce paysage (Image 2) avec un éclairage cinématographique cohérent..."
                                    rows={3}
                                />
                            </div>
                        ) : (
                            <textarea 
                                value={promptIdea}
                                onChange={(e) => setPromptIdea(e.target.value)}
                                class="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50 p-4 text-base outline-none h-40" 
                                placeholder="Décrivez votre idée de départ..." 
                            />
                        )}

                        <div class="flex justify-between items-center gap-4">
                            <button onClick={() => { setPromptIdea(''); setGeneratedPrompt(''); setSubjectImg(null); setBackgroundImg(null); setAnalysisImg(null); }} class="text-neutral-500 hover:text-red-500 flex items-center gap-2 px-4 py-2 transition-colors">
                                <span class="material-symbols-outlined">delete</span> Effacer
                            </button>
                            <button 
                                onClick={handleGenerate}
                                disabled={isGenerating || (tab === 'analysis' ? !analysisImg : tab === 'reverse' ? (!subjectImg && !backgroundImg) : !promptIdea)}
                                class="flex items-center justify-center gap-2 px-8 py-3 bg-polisia-yellow-prompt text-[#141414] rounded-lg font-bold shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span class="material-symbols-outlined animate-in spin-in-180 duration-1000">{isGenerating ? 'sync' : tab === 'analysis' ? 'image_search' : 'stars'}</span>
                                {isGenerating ? "Ingénierie en cours..." : tab === 'analysis' ? "Analyser & Décoder" : "Générer Master Prompt"}
                            </button>
                        </div>
                    </div>
                </div>

                {generatedPrompt && (
                    <div class="mt-8 space-y-4 animate-in slide-in-from-bottom-4">
                        <h3 class="text-lg font-bold flex items-center gap-2">
                            <span class="material-symbols-outlined text-polisia-blue">terminal</span> 
                            {tab === 'analysis' ? 'Prompt Créateur Décodé' : 'Master Prompt Unique'}
                        </h3>
                        <div class="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden shadow-sm">
                            <div class="p-6">
                                <p class="font-mono text-sm leading-relaxed whitespace-pre-wrap">{generatedPrompt}</p>
                            </div>
                            <div class="px-4 py-3 bg-neutral-50 dark:bg-neutral-800/50 border-t border-neutral-100 dark:border-neutral-700 flex justify-between items-center">
                                <button onClick={handleCopy} class="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white dark:bg-neutral-700 border text-sm font-semibold">
                                    <span class="material-symbols-outlined text-[18px]">{copyFeedback ? 'check' : 'content_copy'}</span>
                                    {copyFeedback ? 'Copié !' : 'Copier'}
                                </button>
                                <div class="flex gap-2">
                                    <button onClick={handleTranslate} disabled={isTranslating} class="text-sm font-bold text-polisia-blue px-3 py-1.5 rounded-md hover:bg-polisia-blue/10">Traduire</button>
                                    <button onClick={handleImprove} disabled={isImproving} class="text-sm font-bold text-polisia-blue px-3 py-1.5 rounded-md hover:bg-polisia-blue/10">Raffiner</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default PromptGenerator;
