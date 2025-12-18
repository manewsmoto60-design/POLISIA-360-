
import React, { useState, useEffect } from 'react';
import { generateText } from '../services/geminiService';

interface StrategicAssistantProps {
    onBack: () => void;
}

interface PromptDefinition {
    id: number;
    title: string;
    description: string;
    template: string;
    variables: string[];
}

const STRATEGIC_PROMPTS: PromptDefinition[] = [
    {
        id: 1,
        title: "Bâtir une offre politique",
        description: "Formuler une promesse forte : vision, rupture et solution concrète.",
        template: "Je suis [fonction]. Voici mes combats : [thème 1], [thème 2], [thème 3]. Aide-moi à formuler une promesse politique forte qui exprime une vision claire, une rupture assumée et une solution concrète.",
        variables: ["fonction", "thème 1", "thème 2", "thème 3"]
    },
    {
        id: 2,
        title: "Message différenciant",
        description: "Faire ressortir votre unicité face aux autres candidats.",
        template: "Voici mon positionnement : [texte]. Aide-moi à en faire ressortir une formulation percutante et unique. Donne-moi 3 propositions de slogans courts sans jargon.",
        variables: ["texte"]
    },
    {
        id: 3,
        title: "Trouver une 'lame' politique",
        description: "Identifier l'idée directrice forte qui structure toute votre campagne.",
        template: "Voici mes thématiques : [liste]. Identifie une 'lame' politique (idée directrice forte) exprimant une tension ou aspiration collective pour relier mes propositions.",
        variables: ["liste"]
    },
    {
        id: 4,
        title: "Typologie Destin Commun",
        description: "Adapter un message aux 6 profils psychologiques de l'étude Destin Commun.",
        template: "Voici mon message : [texte]. Adapte-le aux 6 profils de l'étude 'La France en quête de destin commun'. Propose pour chaque profil une reformulation et un levier d'adhésion.",
        variables: ["texte"]
    },
    {
        id: 5,
        title: "Travailler un persona",
        description: "Décrire précisément un segment électoral cible.",
        template: "Je veux cibler [segment]. Fournis-moi une fiche persona complète : vision du monde, préoccupations, blocages au vote et leviers de conviction.",
        variables: ["segment"]
    },
    {
        id: 6,
        title: "Cibler les abstentionnistes",
        description: "Message spécifique pour répondre à la déception démocratique.",
        template: "Voici mon message : [texte]. À partir de l'enquête 'Dans la tête des abstentionnistes', crée un message qui parle à leur déception avec des preuves et un appel au sursaut.",
        variables: ["texte"]
    },
    {
        id: 7,
        title: "Écrire un message politique",
        description: "Construction structurée : accroche, solution, vision et appel.",
        template: "Je souhaite communiquer sur : [thème]. Construis un message structuré : titre, accroche, explication, solution, vision long terme et appel à l'adhésion.",
        variables: ["thème"]
    },
    {
        id: 8,
        title: "Diagnostic POLIS",
        description: "Analyser la puissance, l'opinion, le langage, l'impact et le support d'un message.",
        template: "Voici mon message : [texte]. Analyse-le avec la méthode POLIS (Puissance, Opinion, Langage, Impact, Support). Donne une évaluation et des pistes d'amélioration.",
        variables: ["texte"]
    },
    {
        id: 9,
        title: "Raccourcir sans appauvrir",
        description: "Résumer un long discours en 3 phrases puissantes.",
        template: "Voici mon discours : [texte]. Résume-le en 3 phrases puissantes gardant la vision et la promesse pour une appropriation par les militants.",
        variables: ["texte"]
    },
    {
        id: 10,
        title: "Déclinaison multi-supports",
        description: "Adapter un message pour TikTok, Instagram, Tract, Newsletter et Pitch.",
        template: "À partir de ce message : [texte], propose une déclinaison pour : TikTok (script 30s), Instagram (visuel+caption), Tract papier, Newsletter et Pitch oral (60s).",
        variables: ["texte"]
    },
    {
        id: 11,
        title: "Tester deux versions",
        description: "Comparer deux slogans sur l'impact émotionnel et la clarté.",
        template: "Compare ces slogans : A) [texte A], B) [texte B]. Évalue l'impact émotionnel, la clarté, la mémorisation et le potentiel de diffusion.",
        variables: ["texte A", "texte B"]
    },
    {
        id: 12,
        title: "Vidéo politique persuasive",
        description: "Script de 45 secondes en 3 temps : choc, solution, engagement.",
        template: "Rédige un script de 45s sur [thème] pour ma cible [public]. Structure : phrase choc, solution claire, appel à l'engagement.",
        variables: ["thème", "public"]
    },
    {
        id: 13,
        title: "Commenter l'actu sur X",
        description: "Réaction politique de 140 caractères max, position nette.",
        template: "Voici un fait d'actualité : [événement]. Propose une réaction sur X (140 car. max) exprimant une position nette sans opportunisme avec un ton jeune.",
        variables: ["événement"]
    }
];

const StrategicAssistant: React.FC<StrategicAssistantProps> = ({ onBack }) => {
    const [selectedPrompt, setSelectedPrompt] = useState<PromptDefinition>(STRATEGIC_PROMPTS[0]);
    const [inputValues, setInputValues] = useState<Record<string, string>>({});
    const [result, setResult] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        // Reset inputs when prompt changes
        const initialInputs: Record<string, string> = {};
        selectedPrompt.variables.forEach(v => initialInputs[v] = '');
        setInputValues(initialInputs);
        setResult('');
    }, [selectedPrompt]);

    const handleInputChange = (variable: string, value: string) => {
        setInputValues(prev => ({ ...prev, [variable]: value }));
    };

    const handleGenerate = async () => {
        setIsGenerating(true);
        let finalPrompt = selectedPrompt.template;
        Object.entries(inputValues).forEach(([key, val]) => {
            finalPrompt = finalPrompt.replace(`[${key}]`, val);
        });

        try {
            const response = await generateText(`RÈGLE : Utilise le cadre méthodologique du livre "Le Pouvoir des Mots" et l'instruction suivante : ${finalPrompt}`, 'gemini-3-flash-preview', false, 'fr');
            setResult(response);
        } catch (error) {
            alert("Erreur lors de l'exécution stratégique.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div class="flex flex-col h-screen bg-background-dark text-white overflow-hidden animate-in fade-in duration-300">
            {/* Custom Header */}
            <header class="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-[#111722]">
                <div class="flex items-center gap-4 cursor-pointer" onClick={onBack}>
                    <div class="size-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                        <span class="material-symbols-outlined text-[28px]">verified_user</span>
                    </div>
                    <div>
                        <h1 class="text-xl font-black uppercase tracking-tighter italic">Laboratoire Stratégique</h1>
                        <p class="text-[10px] text-primary font-bold uppercase tracking-widest">13 Protocoles d'Excellence</p>
                    </div>
                </div>
                <button onClick={onBack} class="p-2 hover:bg-white/5 rounded-full transition-colors">
                    <span class="material-symbols-outlined">close</span>
                </button>
            </header>

            <div class="flex-1 flex overflow-hidden">
                {/* Sidebar: Prompt List */}
                <aside class="w-80 border-r border-gray-800 bg-[#151b28] flex flex-col">
                    <div class="p-4 border-b border-gray-800">
                        <span class="text-[10px] font-black text-gray-500 uppercase tracking-widest">Sélectionner un protocole</span>
                    </div>
                    <div class="flex-1 overflow-y-auto custom-scrollbar">
                        {STRATEGIC_PROMPTS.map((p) => (
                            <button 
                                key={p.id}
                                onClick={() => setSelectedPrompt(p)}
                                class={`w-full text-left p-4 border-b border-gray-800/50 transition-all hover:bg-primary/5 group ${selectedPrompt.id === p.id ? 'bg-primary/10 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}`}
                            >
                                <div class="flex items-center justify-between mb-1">
                                    <span class={`text-[10px] font-black ${selectedPrompt.id === p.id ? 'text-primary' : 'text-gray-600'}`}>0{p.id}</span>
                                    {selectedPrompt.id === p.id && <span class="size-2 rounded-full bg-primary animate-pulse"></span>}
                                </div>
                                <h3 class={`text-sm font-bold leading-tight ${selectedPrompt.id === p.id ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>{p.title}</h3>
                            </button>
                        ))}
                    </div>
                </aside>

                {/* Content Area */}
                <main class="flex-1 flex flex-col bg-[#0d1117] relative">
                    <div class="flex-1 overflow-y-auto p-8 custom-scrollbar">
                        <div class="max-w-4xl mx-auto flex flex-col gap-8">
                            {/* Introduction of the tool */}
                            <div class="flex flex-col gap-2">
                                <h2 class="text-3xl font-black tracking-tight">{selectedPrompt.title}</h2>
                                <p class="text-gray-400 text-lg italic font-newsreader">{selectedPrompt.description}</p>
                            </div>

                            {/* Dynamic Form */}
                            <div class="bg-[#161b22] border border-gray-800 rounded-2xl p-6 shadow-2xl">
                                <div class="flex flex-col gap-6">
                                    {selectedPrompt.variables.map((v) => (
                                        <div key={v} class="flex flex-col gap-2">
                                            <label class="text-xs font-black uppercase text-primary tracking-widest flex items-center gap-2">
                                                <span class="size-1.5 rounded-full bg-primary"></span>
                                                {v}
                                            </label>
                                            {v.toLowerCase().includes('texte') || v.toLowerCase().includes('liste') || v.toLowerCase().includes('événement') ? (
                                                <textarea 
                                                    value={inputValues[v] || ''}
                                                    onChange={(e) => handleInputChange(v, e.target.value)}
                                                    rows={4}
                                                    class="w-full bg-background-dark border border-gray-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-gray-700"
                                                    placeholder={`Saisissez ${v}...`}
                                                />
                                            ) : (
                                                <input 
                                                    type="text"
                                                    value={inputValues[v] || ''}
                                                    onChange={(e) => handleInputChange(v, e.target.value)}
                                                    class="w-full h-12 bg-background-dark border border-gray-800 rounded-xl px-4 text-sm focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-gray-700"
                                                    placeholder={`Saisissez ${v}...`}
                                                />
                                            )}
                                        </div>
                                    ))}
                                    
                                    <button 
                                        onClick={handleGenerate}
                                        disabled={isGenerating || Object.values(inputValues).some(v => !v)}
                                        class="mt-4 w-full h-14 bg-primary hover:bg-primary-hover text-white font-black uppercase tracking-widest rounded-xl shadow-xl transition-all disabled:opacity-50 active:scale-95 flex items-center justify-center gap-3"
                                    >
                                        {isGenerating ? (
                                            <>
                                                <span class="material-symbols-outlined animate-spin">sync</span>
                                                Consultation de l'Expert...
                                            </>
                                        ) : (
                                            <>
                                                <span class="material-symbols-outlined">rocket_launch</span>
                                                Exécuter le Protocole
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Result Display */}
                            {result && (
                                <div class="bg-white text-slate-900 rounded-2xl p-8 shadow-2xl animate-in slide-in-from-bottom-8 duration-500 font-newsreader">
                                    <div class="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                                        <div class="flex items-center gap-3">
                                            <span class="material-symbols-outlined text-primary text-3xl">psychology</span>
                                            <h3 class="text-xl font-bold uppercase tracking-tighter">Réponse Stratégique</h3>
                                        </div>
                                        <button 
                                            onClick={() => { navigator.clipboard.writeText(result); alert('Copié !'); }}
                                            class="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
                                        >
                                            <span class="material-symbols-outlined">content_copy</span>
                                        </button>
                                    </div>
                                    <div class="prose prose-slate max-w-none text-lg leading-relaxed whitespace-pre-wrap">
                                        {result}
                                    </div>
                                    <div class="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Polisia 360 AI • Cabinet Strategic Suite</span>
                                        <button onClick={() => window.print()} class="text-sm font-bold text-primary flex items-center gap-2">
                                            <span class="material-symbols-outlined text-lg">picture_as_pdf</span> Exporter PDF
                                        </button>
                                    </div>
                                </div>
                            )}

                            {isGenerating && !result && (
                                <div class="flex flex-col items-center justify-center py-20 gap-4 opacity-50">
                                    <div class="size-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                                    <p class="font-bold animate-pulse uppercase tracking-[0.3em] text-xs">Analyse des variables en cours</p>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default StrategicAssistant;
