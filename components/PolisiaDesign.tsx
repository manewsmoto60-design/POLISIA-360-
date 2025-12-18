
import React, { useState, useRef, useEffect } from 'react';
import { generateImage, editImage, mergeImages, optimizeImagePrompt } from '../services/geminiService';

interface PolisiaDesignProps {
    onBack: () => void;
}

const SHOOTING_STYLES = {
    "MODES PROFESSIONNELS": [
        "Portrait Rembrandt (Studio Classique)", 
        "Luxe CEO Éditorial (Vogue Style)", 
        "Corporate Headshot (Naturel & Net)", 
        "Fashion Avant-Garde (Dramatique)",
        "Street Reportage (Authentique)"
    ],
    "ARTISTIQUE & CONCEPTUEL": [
        "Surréalisme Fantaisie", 
        "Conceptuel Abstrait", 
        "Pellicule Argentique 70s", 
        "Noir & Blanc Cinématique",
        "Influences Culturelles (Kongo Pop)"
    ],
    "OBJETS & ARCHITECTURE": [
        "Architecture Drone View", 
        "Produit Macro (Détails)", 
        "Scène d'intérieur Haut de Gamme"
    ]
};

const OPTICS_CONFIG = {
    "OBJECTIFS": ["85mm (Portrait)", "35mm (Grand angle)", "50mm (Standard)", "Macro 100mm"],
    "OUVERTURE (BOKEH)": ["f/1.2 (Flou artistique)", "f/2.8 (Doux)", "f/8 (Net partout)", "f/16 (Paysage)"]
};

const LIGHTING_MODES = [
    "Softbox Studio", "Lumière du Jour (Golden Hour)", "Clair-obscur (Low Key)", "High Key (Blanc Pur)", "Néon & Gels"
];

const FORMAT_OPTIONS = [
    { label: "Carré (1:1)", value: "1:1" },
    { label: "Portrait (3:4)", value: "3:4" },
    { label: "Paysage (4:3)", value: "4:3" },
    { label: "Cinéma (16:9)", value: "16:9" },
    { label: "Vertical (9:16)", value: "9:16" }
];

const PolisiaDesign: React.FC<PolisiaDesignProps> = ({ onBack }) => {
    const [mode, setMode] = useState<'generate' | 'edit' | 'refine' | 'merge'>('generate');
    const [prompt, setPrompt] = useState('');
    const [selectedStyle, setSelectedStyle] = useState('Portrait Rembrandt (Studio Classique)');
    const [selectedOptic, setSelectedOptic] = useState('85mm (Portrait)');
    const [selectedAperture, setSelectedAperture] = useState('f/1.2 (Flou artistique)');
    const [selectedLighting, setSelectedLighting] = useState('Softbox Studio');
    const [aspectRatio, setAspectRatio] = useState('1:1');
    
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
    const [loadingMessage, setLoadingMessage] = useState('Configuration du Studio...');
    
    const [editImageFile, setEditImageFile] = useState<File | null>(null);
    const [editImageBase64, setEditImageBase64] = useState<string | null>(null);
    const [secondImageFile, setSecondImageFile] = useState<File | null>(null);
    const [secondImageBase64, setSecondImageBase64] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const secondFileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setActiveDropdown(null);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleDropdown = (name: string) => {
        setActiveDropdown(activeDropdown === name ? null : name);
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, slot: 1 | 2) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                const base64 = ev.target?.result as string;
                if (slot === 1) {
                    setEditImageFile(file);
                    setEditImageBase64(base64);
                } else {
                    setSecondImageFile(file);
                    setSecondImageBase64(base64);
                }
                setGeneratedImageUrl(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleGenerate = async () => {
        if (mode === 'generate' && !prompt) return;
        if ((mode === 'edit' || mode === 'refine') && (!editImageBase64)) {
            alert("Importer une image source.");
            return;
        }
        if (mode === 'merge' && (!editImageBase64 || !secondImageBase64)) {
            alert("Deux images requises.");
            return;
        }

        setIsGenerating(true);
        setGeneratedImageUrl(null);

        try {
            setLoadingMessage("Calcul de l'éclairage Rembrandt...");
            const masterPrompt = await optimizeImagePrompt(
                prompt, 
                `${selectedStyle}, ${selectedOptic}, ${selectedAperture}`, 
                selectedLighting, 
                "Studio Pro Quality", 
                mode
            );
            
            if (mode === 'generate') {
                setLoadingMessage("Shooting Photo en cours...");
                const imageUrl = await generateImage(masterPrompt, aspectRatio);
                setGeneratedImageUrl(imageUrl);
            } else if (mode === 'edit') {
                setLoadingMessage("Retouche Photoshop en cours...");
                const imageUrl = await editImage(editImageBase64!.split(',')[1], editImageFile!.type, masterPrompt);
                setGeneratedImageUrl(imageUrl);
            } else if (mode === 'refine') {
                setLoadingMessage("Upscaling Ultra-HD...");
                const imageUrl = await editImage(editImageBase64!.split(',')[1], editImageFile!.type, "Refinement, High Definition, studio polish", aspectRatio);
                setGeneratedImageUrl(imageUrl);
            } else if (mode === 'merge') {
                setLoadingMessage("Fusion des calques optiques...");
                const imageUrl = await mergeImages(editImageBase64!.split(',')[1], editImageFile!.type, secondImageBase64!.split(',')[1], secondImageFile!.type, masterPrompt, aspectRatio);
                setGeneratedImageUrl(imageUrl);
            }
        } catch (error: any) {
            console.error(error);
            alert("Erreur Studio.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div class="fixed inset-0 z-50 flex flex-col bg-[#050505] font-pd-display text-white transition-colors duration-300 overflow-hidden">
            {/* Dark Professional Header */}
            <header class="sticky top-0 z-50 w-full border-b border-white/5 bg-black/80 backdrop-blur-xl">
                <div class="max-w-[1600px] mx-auto px-4 lg:px-8 flex items-center justify-between h-16">
                    <div class="flex items-center gap-3 cursor-pointer group" onClick={onBack}>
                        <div class="size-10 rounded-xl bg-pd-primary flex items-center justify-center shadow-[0_0_20px_rgba(238,43,43,0.3)]">
                            <span class="material-symbols-outlined text-white text-2xl">photo_camera</span>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-xl font-black tracking-tight leading-none uppercase italic">Studio Pro IA</span>
                            <span class="text-[9px] font-bold text-gray-500 uppercase tracking-widest mt-1">Cabinet Polisia • Ultra-Pro Protocol</span>
                        </div>
                    </div>
                    
                    <div class="hidden lg:flex items-center bg-white/5 p-1 rounded-2xl border border-white/10 w-[600px]">
                        {['generate', 'edit', 'refine', 'merge'].map((m) => (
                            <button key={m} onClick={() => setMode(m as any)} class={`relative z-10 flex-1 px-4 py-2 rounded-xl text-[10px] font-black tracking-[0.2em] transition-all ${mode === m ? 'bg-pd-primary text-white shadow-[0_0_15px_rgba(238,43,43,0.4)]' : 'text-gray-500 hover:text-gray-300'}`}>
                                {m === 'generate' ? 'SHOOTING' : m === 'edit' ? 'RETOUCHE' : m === 'refine' ? 'UPSCALING' : 'FUSION'}
                            </button>
                        ))}
                    </div>
                    
                    <button onClick={onBack} class="size-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                </div>
            </header>

            <main class="flex-1 flex flex-col lg:flex-row h-full overflow-hidden relative">
                {/* Sidebar Configuration */}
                <section class="w-full lg:w-[450px] flex flex-col border-r border-white/5 bg-[#0a0a0a] overflow-y-auto custom-scrollbar" ref={dropdownRef}>
                    <div class="p-6 flex flex-col gap-8 pb-24">
                        
                        {/* Brief Input */}
                        <div class="flex flex-col gap-3">
                            <div class="flex justify-between items-center">
                                <label class="text-[10px] font-black uppercase tracking-[0.3em] text-pd-primary">Brief Créatif</label>
                                <span class="text-[10px] font-bold text-gray-600 uppercase">Master Prompt Structuré</span>
                            </div>
                            <textarea 
                                value={prompt} 
                                onChange={(e) => setPrompt(e.target.value)} 
                                class="w-full min-h-[140px] p-5 rounded-2xl bg-black border border-white/10 text-sm font-medium resize-none focus:ring-1 focus:ring-pd-primary/50 outline-none transition-all placeholder:text-gray-700 leading-relaxed" 
                                placeholder="Décrivez votre vision (Sujet, émotion, action)..."
                            ></textarea>
                        </div>

                        {/* Presets & Styles */}
                        <div class="flex flex-col gap-4">
                            <div class="flex flex-col gap-2 relative">
                                <label class="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Style de Rendu</label>
                                <button onClick={() => toggleDropdown('style')} class="w-full h-14 px-5 rounded-2xl bg-black border border-white/10 text-left text-sm font-bold flex items-center justify-between hover:bg-white/5 transition-colors">
                                    <span class="truncate">{selectedStyle}</span>
                                    <span class="material-symbols-outlined text-gray-600">expand_more</span>
                                </button>
                                {activeDropdown === 'style' && (
                                    <div class="absolute top-full left-0 right-0 mt-2 z-50 bg-[#111] border border-white/10 rounded-2xl shadow-2xl max-h-[350px] overflow-y-auto animate-in slide-in-from-top-2 p-2">
                                        {Object.entries(SHOOTING_STYLES).map(([cat, styles]) => (
                                            <div key={cat} class="mb-2">
                                                <div class="px-4 py-2 text-[9px] font-black text-gray-600 uppercase tracking-widest">{cat}</div>
                                                {styles.map(s => (
                                                    <button key={s} onClick={() => { setSelectedStyle(s); setActiveDropdown(null); }} class={`w-full text-left px-4 py-3 text-xs rounded-xl transition-colors ${selectedStyle === s ? 'bg-pd-primary/20 text-pd-primary font-bold' : 'hover:bg-white/5'}`}>{s}</button>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div class="grid grid-cols-2 gap-4">
                                <div class="flex flex-col gap-2 relative">
                                    <label class="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Objectif</label>
                                    <button onClick={() => toggleDropdown('optic')} class="w-full h-12 px-4 rounded-xl bg-black border border-white/10 text-left text-[11px] font-bold flex items-center justify-between">
                                        <span class="truncate">{selectedOptic}</span>
                                    </button>
                                    {activeDropdown === 'optic' && (
                                        <div class="absolute top-full left-0 right-0 mt-2 z-50 bg-[#111] border border-white/10 rounded-xl shadow-2xl p-2 flex flex-col gap-1">
                                            {OPTICS_CONFIG.OBJECTIFS.map(o => <button key={o} onClick={() => { setSelectedOptic(o); setActiveDropdown(null); }} class="w-full text-left px-4 py-2 text-[11px] rounded-lg hover:bg-white/5">{o}</button>)}
                                        </div>
                                    )}
                                </div>
                                <div class="flex flex-col gap-2 relative">
                                    <label class="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Ouverture</label>
                                    <button onClick={() => toggleDropdown('aperture')} class="w-full h-12 px-4 rounded-xl bg-black border border-white/10 text-left text-[11px] font-bold flex items-center justify-between">
                                        <span class="truncate">{selectedAperture}</span>
                                    </button>
                                    {activeDropdown === 'aperture' && (
                                        <div class="absolute top-full left-0 right-0 mt-2 z-50 bg-[#111] border border-white/10 rounded-xl shadow-2xl p-2 flex flex-col gap-1">
                                            {OPTICS_CONFIG["OUVERTURE (BOKEH)"].map(a => <button key={a} onClick={() => { setSelectedAperture(a); setActiveDropdown(null); }} class="w-full text-left px-4 py-2 text-[11px] rounded-lg hover:bg-white/5">{a}</button>)}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div class="flex flex-col gap-2 relative">
                                <label class="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Éclairage Studio</label>
                                <div class="grid grid-cols-2 gap-2">
                                    {LIGHTING_MODES.map(l => (
                                        <button key={l} onClick={() => setSelectedLighting(l)} class={`px-3 py-2 rounded-xl border text-[10px] font-bold transition-all ${selectedLighting === l ? 'bg-white text-black border-white' : 'bg-transparent border-white/10 text-gray-500 hover:border-white/30'}`}>
                                            {l}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Asset Management */}
                        {mode !== 'generate' && (
                            <div class="p-5 rounded-2xl bg-black border border-white/5 flex flex-col gap-4">
                                <label class="text-[10px] font-black uppercase tracking-[0.2em] text-pd-primary text-center">Négatif / Calque Studio</label>
                                <div class={`grid gap-3 ${mode === 'merge' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                                    <div onClick={() => fileInputRef.current?.click()} class="aspect-video rounded-xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center cursor-pointer hover:border-pd-primary transition-all overflow-hidden relative bg-white/2 shadow-inner">
                                        <input type="file" ref={fileInputRef} onChange={(e) => handleFileSelect(e, 1)} className="hidden" accept="image/*" />
                                        {editImageBase64 ? <img src={editImageBase64} class="w-full h-full object-cover" /> : <span class="material-symbols-outlined text-white/20 text-4xl">cloud_upload</span>}
                                    </div>
                                    {mode === 'merge' && (
                                        <div onClick={() => secondFileInputRef.current?.click()} class="aspect-video rounded-xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center cursor-pointer hover:border-pd-primary transition-all overflow-hidden relative bg-white/2 shadow-inner">
                                            <input type="file" ref={secondFileInputRef} onChange={(e) => handleFileSelect(e, 2)} className="hidden" accept="image/*" />
                                            {secondImageBase64 ? <img src={secondImageBase64} class="w-full h-full object-cover" /> : <span class="material-symbols-outlined text-white/20 text-4xl">cloud_upload</span>}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Action CTA */}
                        <div class="mt-auto pt-4">
                            <button 
                                onClick={handleGenerate} 
                                disabled={isGenerating} 
                                class="w-full h-16 rounded-2xl bg-pd-primary text-white font-black text-lg shadow-[0_10px_30px_rgba(238,43,43,0.3)] hover:scale-[1.03] active:scale-[0.97] transition-all disabled:opacity-50 flex items-center justify-center gap-4 group"
                            >
                                {isGenerating ? (
                                    <>
                                        <span class="material-symbols-outlined animate-spin text-2xl">progress_activity</span>
                                        <span class="tracking-widest uppercase">{loadingMessage}</span>
                                    </>
                                ) : (
                                    <>
                                        <span class="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">shutter_speed</span>
                                        <span class="tracking-widest uppercase italic">Lancer le Shooting</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </section>

                {/* Main Viewport */}
                <section class="flex-1 bg-black flex flex-col items-center justify-center p-8 relative overflow-hidden group/view">
                    {/* Viewport Overlay Info */}
                    <div class="absolute top-8 left-8 flex flex-col gap-1 z-10 opacity-40 group-hover/view:opacity-100 transition-opacity">
                        <div class="flex items-center gap-2 text-[10px] font-mono text-white">
                            <span class="size-2 rounded-full bg-red-600 animate-pulse"></span> REC 4K HDR
                        </div>
                        <div class="text-[10px] font-mono text-gray-500 uppercase tracking-tighter">
                            ISO: 100 • {selectedOptic.split(' ')[0]} • {selectedAperture.split(' ')[0]}
                        </div>
                    </div>

                    <div class="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
                    
                    {generatedImageUrl ? (
                        <div class="w-full h-full flex flex-col items-center justify-center gap-8 animate-in zoom-in-95 duration-1000">
                            <div class="relative max-w-6xl max-h-[80%] shadow-[0_0_120px_rgba(238,43,43,0.25)] rounded-2xl overflow-hidden border border-white/10 group/img">
                                <img src={generatedImageUrl} class="max-w-full max-h-full object-contain" />
                                <div class="absolute inset-0 bg-black/80 opacity-0 group-hover/img:opacity-100 transition-all flex items-center justify-center gap-8 backdrop-blur-md">
                                    <a href={generatedImageUrl} download={`shooting-polisia-${Date.now()}.png`} class="size-20 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-2xl">
                                        <span class="material-symbols-outlined text-4xl">download</span>
                                    </a>
                                    <button onClick={() => setGeneratedImageUrl(null)} class="size-20 rounded-full bg-pd-primary text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-pd-primary/40">
                                        <span class="material-symbols-outlined text-4xl">refresh</span>
                                    </button>
                                </div>
                            </div>
                            <div class="flex items-center gap-10">
                                {FORMAT_OPTIONS.map(f => (
                                    <button key={f.value} onClick={() => setAspectRatio(f.value)} class={`flex flex-col items-center gap-2 transition-all ${aspectRatio === f.value ? 'text-pd-primary scale-110' : 'text-gray-600 hover:text-gray-300'}`}>
                                        <div class={`border-2 rounded-sm ${aspectRatio === f.value ? 'border-pd-primary' : 'border-current'}`} style={{ width: f.value === '16:9' ? '30px' : (f.value === '9:16' ? '15px' : '20px'), height: f.value === '9:16' ? '30px' : (f.value === '16:9' ? '15px' : '20px') }}></div>
                                        <span class="text-[9px] font-black">{f.label.split(' ')[0]}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div class="text-center flex flex-col items-center gap-10 animate-in fade-in duration-1000 max-w-xl">
                            <div class="relative">
                                <div class="absolute inset-0 bg-pd-primary/10 blur-[100px] animate-pulse"></div>
                                <div class="size-48 rounded-full border border-white/5 bg-white/[0.02] flex items-center justify-center relative shadow-inner">
                                    <span class="material-symbols-outlined text-[80px] text-gray-800">filter_center_focus</span>
                                    {/* Focus corner lines */}
                                    <div class="absolute top-6 left-6 size-6 border-t-2 border-l-2 border-white/10"></div>
                                    <div class="absolute top-6 right-6 size-6 border-t-2 border-r-2 border-white/10"></div>
                                    <div class="absolute bottom-6 left-6 size-6 border-b-2 border-l-2 border-white/10"></div>
                                    <div class="absolute bottom-6 right-6 size-6 border-b-2 border-r-2 border-white/10"></div>
                                </div>
                            </div>
                            <div class="space-y-4">
                                <h3 class="text-3xl font-black text-white tracking-tight uppercase italic flex items-center justify-center gap-4">
                                    <span class="h-px w-12 bg-white/20"></span>
                                    Laboratoire Optique
                                    <span class="h-px w-12 bg-white/20"></span>
                                </h3>
                                <p class="text-gray-500 text-base leading-relaxed font-newsreader italic">
                                    Polisia Design applique désormais le protocole "Shooting Ultra-Pro". <br/>
                                    Configuration du capteur Gemini 2.5 Flash optimisée pour le portrait Rembrandt, le luxe éditorial et le photo-réalisme studio.
                                </p>
                            </div>
                        </div>
                    )}
                    
                    {isGenerating && (
                        <div class="absolute inset-0 pointer-events-none z-50 overflow-hidden">
                            {/* Pro Scan Overlay */}
                            <div class="absolute inset-0 border-[40px] border-black/50 backdrop-grayscale-[0.5]"></div>
                            <div class="w-full h-1.5 bg-gradient-to-r from-transparent via-pd-primary to-transparent shadow-[0_0_50px_rgba(238,43,43,1)] absolute top-0 left-0 animate-[shutter_3s_infinite_linear]"></div>
                            <div class="absolute bottom-12 right-12 flex items-center gap-4 text-white font-mono text-sm">
                                <span class="animate-pulse">ANALYSING LIGHTING...</span>
                                <div class="h-2 w-48 bg-white/10 rounded-full overflow-hidden">
                                    <div class="h-full bg-pd-primary animate-[loading_3s_infinite]"></div>
                                </div>
                            </div>
                        </div>
                    )}
                </section>
            </main>
            
            <style>{`
                @keyframes shutter { 0% { top: -5%; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 105%; opacity: 0; } }
                @keyframes loading { 0% { width: 0%; } 100% { width: 100%; } }
            `}</style>
        </div>
    );
};

export default PolisiaDesign;
