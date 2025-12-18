
import React, { useState } from 'react';

interface AdvancedToolsProps {
    onNavigate?: (view: 'polisia-design' | 'translation-tool' | 'transcription-tool' | 'editorial-studio' | 'prompt-generator' | 'professional-letters' | 'strategic-names' | 'slogan-creator' | 'quote-bank' | 'legal-expertise' | 'video-studio' | 'web-search-agent' | 'strategic-assistant') => void;
}

const AdvancedTools: React.FC<AdvancedToolsProps> = ({ onNavigate }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const tools = [
        {
            id: 'strategic-assistant',
            title: 'Assistant Stratégique',
            desc: '13 protocoles de haut niveau pour bâtir une offre politique, cibler les abstentionnistes et diagnostiquer vos messages.',
            icon: 'verified_user',
            color: 'blue',
            bg: 'bg-blue-100 dark:bg-blue-900/30',
            text: 'text-blue-600 dark:text-blue-400',
            hoverBorder: 'hover:border-blue-500/30',
            hoverShadow: 'hover:shadow-blue-500/10 dark:hover:shadow-blue-900/10'
        },
        {
            id: 'video-studio',
            title: 'Studio Vidéo Veo',
            desc: 'Générez des vidéos cinématiques à partir de texte ou animez vos images avec l\'IA Veo.',
            icon: 'movie_filter',
            color: 'purple',
            bg: 'bg-purple-100 dark:bg-purple-900/30',
            text: 'text-purple-600 dark:text-purple-400',
            hoverBorder: 'hover:border-purple-500/30',
            hoverShadow: 'hover:shadow-purple-500/10 dark:hover:shadow-purple-900/10'
        },
        {
            id: 'web-search-agent',
            title: 'Recherche Web IA',
            desc: 'Obtenez des réponses précises et sourcées en temps réel grâce à Google Search.',
            icon: 'public',
            color: 'blue',
            bg: 'bg-blue-100 dark:bg-blue-900/30',
            text: 'text-blue-600 dark:text-blue-400',
            hoverBorder: 'hover:border-blue-500/30',
            hoverShadow: 'hover:shadow-blue-500/10 dark:hover:shadow-blue-900/10'
        },
        {
            id: 'polisia-design',
            title: 'Polisia Design',
            desc: 'Génération d\'images Pro et retouche intelligente (Flash Image) pour vos visuels.',
            icon: 'palette',
            color: 'pink',
            bg: 'bg-pink-100 dark:bg-pink-900/30',
            text: 'text-pink-600 dark:text-pink-400',
            hoverBorder: 'hover:border-pink-500/30',
            hoverShadow: 'hover:shadow-pink-500/10 dark:hover:shadow-pink-900/10'
        },
        {
            id: 'translation-tool',
            title: 'Traduction Intelligente',
            desc: 'Traduisez vos documents dans plus de 50 langues en préservant le ton et le contexte d\'origine.',
            icon: 'translate',
            color: 'blue',
            bg: 'bg-blue-100 dark:bg-blue-900/30',
            text: 'text-blue-600 dark:text-blue-400',
            hoverBorder: 'hover:border-blue-500/30',
            hoverShadow: 'hover:shadow-blue-500/10 dark:hover:shadow-blue-900/10'
        },
        {
            id: 'legal-expertise', 
            title: 'Expertise Juridique',
            desc: 'Analyse et interprétation simplifiée de textes de loi pour une conformité totale.',
            icon: 'gavel',
            color: 'slate',
            bg: 'bg-slate-100 dark:bg-slate-800',
            text: 'text-slate-600 dark:text-slate-400',
            hoverBorder: 'hover:border-slate-500/30',
            hoverShadow: 'hover:shadow-slate-500/10 dark:hover:shadow-slate-900/10',
            noRoute: false
        },
        {
            id: 'editorial-studio',
            title: 'Studio Éditorial',
            desc: 'Suite complète pour l\'édition, la correction et la mise en forme de vos publications.',
            icon: 'edit_note',
            color: 'purple',
            bg: 'bg-purple-100 dark:bg-purple-900/30',
            text: 'text-purple-600 dark:text-purple-400',
            hoverBorder: 'hover:border-purple-500/30',
            hoverShadow: 'hover:shadow-purple-500/10 dark:hover:shadow-purple-900/10'
        },
        {
            id: 'transcription-tool',
            title: 'Transcription Audio/Vidéo',
            desc: 'Convertissez automatiquement vos réunions et vidéos en texte verbatim ou résumé.',
            icon: 'mic',
            color: 'orange',
            bg: 'bg-orange-100 dark:bg-orange-900/30',
            text: 'text-orange-600 dark:text-orange-400',
            hoverBorder: 'hover:border-orange-500/30',
            hoverShadow: 'hover:shadow-orange-500/10 dark:hover:shadow-orange-900/10'
        },
        {
            id: 'prompt-generator',
            title: 'Générateur de Prompts',
            desc: 'Créez des prompts parfaits pour les modèles d\'IA générative (Image, Texte, Vidéo).',
            icon: 'terminal',
            color: 'emerald',
            bg: 'bg-emerald-100 dark:bg-emerald-900/30',
            text: 'text-emerald-600 dark:text-emerald-400',
            hoverBorder: 'hover:border-emerald-500/30',
            hoverShadow: 'hover:shadow-emerald-500/10 dark:hover:shadow-emerald-900/10'
        },
        {
            id: 'professional-letters',
            title: 'Lettres Professionnelles',
            desc: 'Modèles et rédaction assistée pour vos correspondances officielles.',
            icon: 'drafts',
            color: 'sky',
            bg: 'bg-sky-100 dark:bg-sky-900/30',
            text: 'text-sky-600 dark:text-sky-400',
            hoverBorder: 'hover:border-sky-500/30',
            hoverShadow: 'hover:shadow-sky-500/10 dark:hover:shadow-sky-900/10'
        },
        {
            id: 'slogan-creator',
            title: 'Créateur de Slogans',
            desc: 'Formules chocs et slogans mémorables pour vos campagnes.',
            icon: 'campaign',
            color: 'yellow',
            bg: 'bg-yellow-100 dark:bg-yellow-900/30',
            text: 'text-yellow-600 dark:text-yellow-400',
            hoverBorder: 'hover:border-yellow-500/30',
            hoverShadow: 'hover:shadow-yellow-500/10 dark:hover:shadow-yellow-900/10'
        },
        {
            id: 'strategic-names',
            title: 'Noms Stratégiques',
            desc: 'Trouvez des appellations pour vos opposants en contexte politique ou concurrentiel.',
            icon: 'track_changes',
            color: 'red',
            bg: 'bg-red-100 dark:bg-red-900/30',
            text: 'text-red-600 dark:text-red-400',
            hoverBorder: 'hover:border-red-500/30',
            hoverShadow: 'hover:shadow-red-500/10 dark:hover:shadow-red-900/10'
        },
        {
            id: 'quote-bank',
            title: 'Banque de Citations',
            desc: 'Inspirez-vous des grands personnages historiques avec des citations catégorisées.',
            icon: 'format_quote',
            color: 'cyan',
            bg: 'bg-cyan-100 dark:bg-cyan-900/30',
            text: 'text-cyan-600 dark:text-cyan-400',
            hoverBorder: 'hover:border-cyan-500/30',
            hoverShadow: 'hover:shadow-cyan-500/10 dark:hover:shadow-cyan-900/10'
        }
    ];

    const filteredTools = tools.filter(tool => 
        tool.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        tool.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div class="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark overflow-y-auto animate-in fade-in duration-500">
            <div class="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-border-light dark:border-border-dark px-6 py-4 flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <a class="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium leading-normal hover:text-primary transition-colors cursor-pointer">Accueil</a>
                    <span class="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark text-[16px]">chevron_right</span>
                    <span class="text-gray-900 dark:text-white text-sm font-medium leading-normal">Outils Avancés</span>
                </div>
            </div>

            <div class="p-6 md:p-10 max-w-[1600px] w-full mx-auto flex flex-col gap-8">
                <div class="flex flex-col gap-2">
                    <h1 class="text-gray-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">
                        Bibliothèque d'Outils
                    </h1>
                    <p class="text-text-secondary-light dark:text-text-secondary-dark text-base font-normal max-w-2xl">
                         Découvrez notre suite complète d'outils intelligents pour l'optimisation, la création et l'analyse de vos contenus.
                    </p>
                </div>

                <div class="flex items-center gap-3 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-lg px-3 py-2 w-full md:w-auto min-w-[300px] focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                    <span class="material-symbols-outlined text-text-secondary-light">search</span>
                    <input 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        class="bg-transparent border-none text-sm text-gray-900 dark:text-white focus:ring-0 placeholder:text-text-secondary-light w-full p-0" 
                        placeholder="Rechercher un outil..." 
                        type="text"
                    />
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-10">
                    {filteredTools.length > 0 ? (
                        filteredTools.map((tool) => (
                            <a 
                                key={tool.id}
                                onClick={() => !tool.noRoute && onNavigate?.(tool.id as any)} 
                                class={`tool-card group p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark ${tool.hoverBorder} hover:shadow-lg ${tool.hoverShadow} relative overflow-hidden flex flex-col gap-4 cursor-pointer ${tool.noRoute ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                <div class={`size-12 rounded-xl ${tool.bg} ${tool.text} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                    <span class="material-symbols-outlined text-[28px]">{tool.icon}</span>
                                </div>
                                <div>
                                    <h3 class={`text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:${tool.text.split(' ')[0]} transition-colors`}>{tool.title}</h3>
                                    <p class="text-sm text-text-secondary-light dark:text-text-secondary-dark line-clamp-2">{tool.desc}</p>
                                </div>
                                <div class="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                                    <span class={`material-symbols-outlined ${tool.text.split(' ')[0]}`}>arrow_forward</span>
                                </div>
                            </a>
                        ))
                    ) : (
                        <div class="col-span-full py-12 text-center text-gray-500 dark:text-gray-400">
                            Aucun outil trouvé pour "{searchQuery}".
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdvancedTools;
