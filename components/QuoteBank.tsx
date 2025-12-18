
import React, { useState } from 'react';
// Fix: Import types from types file and service functions from service file
import { generateQuotes } from '../services/geminiService';
import { QuoteResult } from '../types';

interface QuoteBankProps {
    onBack: () => void;
}

const QuoteBank: React.FC<QuoteBankProps> = ({ onBack }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [category, setCategory] = useState('Tous Domaines');
    const [author, setAuthor] = useState('Tous Auteurs');
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    const initialQuotes: QuoteResult[] = [
        {
            text: "La liberté commence où l'ignorance finit.",
            author: "Victor Hugo",
            category: "Politique",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB492htrM_djNnmp_tWI_7_3RB2aitBzlimGuKfnHhtWudsJw5icnQxkz_liS_j5rie9VSYDlHOTiZUYPgTPq78M8HpckT4Xg8wJWbmVnblwy8tK7DEZ2OGj1yla5rISt67cdTYWq8GmNvrFhqC9lJPB7OgKPTwhF7g7UN_i9zhXBlnBrk8tDgmTbtVMCrqRrUYxIDUlX1BAfSAN8vHjSaqZV49CV4f84XHH9dcJhbUSQV0awCdpaq0abGJO9JAZ-YjUAooCbk0MoNI"
        },
        {
            text: "Je pense, donc je suis.",
            author: "René Descartes",
            category: "Philosophie",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZoZ-icnfUHFBR8aR13j3fSLy5B40kclXTxoL4VdJpgyWe2-PLa1OfLLdfeDmD3WN6mCTcfoD9_f2QdPnM98g_FuLGDc3BvEyxUWw80TTEfekBeXuTiBGaJMZWszTuoAq3kdvU7PaavVJv8zo0YjDDLIxOqRzZ9f8K_ml081Foui3SzYfC-CGMy8e54XBzgYmGSlLvt6cEhHX49RsyctfmQto_3sGtqKro3FzVuqjH40XbJdpZgsxNGLk7Txi3xHKSTWLUbFXG-YrS"
        },
        {
            text: "L'imagination est plus importante que le savoir. Car le savoir est limité, tandis que l'imagination englobe le monde entier, stimule le progrès, suscite l'évolution.",
            author: "Albert Einstein",
            category: "Science",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrd4w_NyNUVUnir8Z-Gqv6x1ikIcYofOFsQGgy3tkWZMLGrFoCeDD2yMC8EX2maTr6q9nEI_boloq6ppsLNYsOp-kqMHtkAUWG9o-d6jVf9Z09gOvDtnNPhI_gAJVMINnd30mE2hvcCxSHIYPKS35swUexqEcq90Ln3Qg3iGkV09vPxTejIxHNKpjoPEbKLAguL1Kh4Ue6sMzytvPEuhd0PgEd7hZir-It5VKp0RCv9kxJGd4bTJ1NeeYXJ6v1VfwGekT1l8F5lB5c",
            featured: true
        },
        {
            text: "L'art ne reproduit pas le visible, il rend visible.",
            author: "Paul Klee",
            category: "Art",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD997yNHOKZLYX-4NqSvrGHv5zW_aCfVM7U1M0oLStRhzZIf48gA4F8IQzyJ97J0DU0BGDb4NnGEj2eqVyZO-6xPTuvbjjEsVPoy8Mf6G0k6_Rn8_Oj4hXLcTwOT7Hnx84sMkiXH-hBDBl9nkohih0leMucXVmOq-dyo2zAk0krEXNuxYClw2PbnPXgTg933CFvHEeKcwKE2S71QhsVzCA4ob7fHpTNiBYhjVAiSdcjqsWPV2bVDmJwAjh5oYAPkMMxD0Cf6_VOTl1z"
        },
        {
            text: "Rien ne se perd, rien ne se crée, tout se transforme.",
            author: "Antoine Lavoisier",
            category: "Science",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAupf5UxX7r-_jqYF4XWzSE4B2dShcv0zpYsfdYSW6yLsd9iHieZJs3TuptBtiQkVJtH53WO-s22fJk8uhVXvToXf5vW5AZK_6VG__DHyTPleoYNabHMK-NxkErVwPbtds_sVcTVCJXiFrTr6ARkY1VPDGytyQ_QejOHFs2aFwpqIbu8oKvWa_chVEUV7DeiEqmwVU6ojBQ4dHyU1IQA79rGHU5TRgkoZwEId2dBsTBBvws9TYgRSh6P-kby5nAZwvhD-xJ0iQ605KC"
        },
        {
            text: "Être ou ne pas être, telle est la question.",
            author: "William Shakespeare",
            category: "Littérature",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTpdSoitVrsOaj9Sp9CeE3XPtcZhP8tsNbWxJ8RHKDKsBYeF_NaRzb7zC2u2cH9d6H-v_Ohm5l8ilCL7EMTaJqtMxu4lvnrC-_-kkQsNzdtvfLYanyphzbDyMkTBAjp9_3NKSmCsI_N6oxQIlp2N5OIcg6Pvl_OIQGSlxlQyPO1nYIStDuKyq5ZtKbSSHd-s5XjsPdSMvtVWHBN4qwcNVohuryJ6ulaHoLtyygrp76uOsIfBkizd9ZxJ-L1AS3sFO1XAECbS-KRxnJ"
        }
    ];

    const [quotes, setQuotes] = useState<QuoteResult[]>(initialQuotes);

    // Apply filtering logic based on state
    const filteredQuotes = quotes.filter(q => {
        const matchesSearch = searchQuery === '' || 
            q.text.toLowerCase().includes(searchQuery.toLowerCase()) || 
            q.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.category.toLowerCase().includes(searchQuery.toLowerCase());
            
        const matchesCategory = category === 'Tous Domaines' || q.category === category;
        const matchesAuthor = author === 'Tous Auteurs' || q.author === author;
        return matchesSearch && matchesCategory && matchesAuthor;
    });

    const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');
    };

    const handleCopy = (text: string, index: number) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    const handleShare = async (quote: QuoteResult) => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Citation Polisia',
                    text: `"${quote.text}" - ${quote.author}`,
                });
            } catch (err) {
                console.log('Partage annulé');
            }
        } else {
            // Fallback for browsers without share API
            handleCopy(`"${quote.text}" - ${quote.author}`, -1);
            alert("Copié dans le presse-papier !");
        }
    };

    const handleUse = (text: string) => {
        navigator.clipboard.writeText(text);
        alert("Citation copiée ! Prête à être collée dans l'Éditeur.");
    };

    const handleLoadMore = async () => {
        setIsLoadingMore(true);
        // Generate new quotes based on current filters
        const newQuotes = await generateQuotes(category, searchQuery, 3);
        
        // Add avatars (simulated)
        const quotesWithImages = newQuotes.map(q => ({
            ...q,
            image: `https://ui-avatars.com/api/?name=${encodeURIComponent(q.author)}&background=random&color=fff&size=100`
        }));

        setQuotes(prev => [...prev, ...quotesWithImages]);
        setIsLoadingMore(false);
    };

    // Handler for the "Filtrer" button to basically re-trigger load more based on filters or just visual feedback.
    const handleFilterButton = () => {
        // In this implementation, filtering happens live, so this button can act as a "Refresh/Refine" trigger
        // Let's make it fetch more relevant quotes if the list is short, or just visual feedback.
        if (filteredQuotes.length < 3) {
            handleLoadMore();
        } else {
            // Visual feedback that filter is applied
            const button = document.activeElement as HTMLElement;
            if(button) {
                button.classList.add('ring-2', 'ring-qb-primary', 'ring-offset-2');
                setTimeout(() => button.classList.remove('ring-2', 'ring-qb-primary', 'ring-offset-2'), 200);
            }
        }
    };

    const handleQuickFilter = (term: string) => {
        setSearchQuery(term);
        // Reset dropdowns to widen search area
        setCategory('Tous Domaines');
        setAuthor('Tous Auteurs');
    }

    return (
        <div class="bg-qb-background-light dark:bg-qb-background-dark text-qb-text-main-light dark:text-qb-text-main-dark transition-colors duration-200 min-h-screen flex flex-col overflow-x-hidden font-sans">
            {/* Header */}
            <header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-qb-border-light dark:border-qb-border-dark bg-qb-surface-light/95 dark:bg-qb-surface-dark/95 backdrop-blur px-6 py-3 lg:px-10">
                <div class="flex items-center gap-4 cursor-pointer" onClick={onBack}>
                    <div class="size-8 text-qb-primary flex items-center justify-center">
                        <span class="material-symbols-outlined text-3xl">local_police</span>
                    </div>
                    <h2 class="text-xl font-bold leading-tight tracking-[-0.015em] font-newsreader">Polisia</h2>
                </div>
                <nav class="hidden md:flex items-center gap-9">
                    <a class="text-qb-primary font-bold text-sm leading-normal border-b-2 border-qb-primary pb-0.5 cursor-pointer">Banque</a>
                    <a onClick={onBack} class="text-qb-text-sub-light dark:text-qb-text-sub-dark hover:text-qb-primary dark:hover:text-qb-primary transition-colors text-sm font-medium leading-normal cursor-pointer">Accueil</a>
                    <a onClick={onBack} class="text-qb-text-sub-light dark:text-qb-text-sub-dark hover:text-qb-primary dark:hover:text-qb-primary transition-colors text-sm font-medium leading-normal cursor-pointer">Outils</a>
                </nav>
                <div class="flex items-center gap-4">
                    <button onClick={toggleTheme} class="flex items-center justify-center p-2 rounded-full text-qb-text-sub-light dark:text-qb-text-sub-dark hover:bg-qb-border-light dark:hover:bg-qb-border-dark">
                        <span class="material-symbols-outlined">light_mode</span>
                    </button>
                    {/* Profile Avatar */}
                    <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-qb-border-light dark:border-qb-border-dark" style={{ backgroundImage: 'url("https://picsum.photos/100/100")' }}></div>
                </div>
            </header>

            {/* Main Content */}
            <main class="flex-1 flex flex-col items-center w-full px-4 py-8 md:px-10 lg:px-40">
                <div class="w-full max-w-[1200px] flex flex-col gap-8">
                    {/* Hero Section */}
                    <div class="flex flex-col gap-3 text-center md:text-left">
                        <h1 class="text-4xl md:text-5xl font-black leading-tight tracking-[-0.02em] text-qb-text-main-light dark:text-qb-text-main-dark font-newsreader">
                            Banque de Citations
                        </h1>
                        <p class="text-lg text-qb-text-sub-light dark:text-qb-text-sub-dark max-w-2xl font-newsreader italic">
                            Explorez la sagesse des grands esprits pour enrichir vos écrits. Une collection curée pour l'impact et la clarté.
                        </p>
                    </div>

                    {/* Search & Filter Bar */}
                    <div class="flex flex-col lg:flex-row gap-4 w-full bg-qb-surface-light dark:bg-qb-surface-dark p-4 rounded-xl shadow-sm border border-qb-border-light dark:border-qb-border-dark">
                        {/* Search Input */}
                        <div class="flex-1 relative group">
                            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-qb-text-sub-light dark:text-qb-text-sub-dark group-focus-within:text-qb-primary transition-colors material-symbols-outlined">search</span>
                            <input 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                class="w-full pl-10 pr-4 py-3 bg-qb-background-light dark:bg-qb-background-dark border-transparent rounded-lg focus:border-qb-primary focus:ring-0 text-qb-text-main-light dark:text-qb-text-main-dark placeholder:text-qb-text-sub-light/70 dark:placeholder:text-qb-text-sub-dark/70 transition-all font-newsreader text-lg outline-none" 
                                placeholder="Rechercher par mots-clés, thèmes..." 
                                type="text"
                            />
                        </div>
                        {/* Filters */}
                        <div class="flex flex-wrap gap-3 sm:flex-nowrap">
                            {/* Category Dropdown */}
                            <div class="relative min-w-[160px] flex-1 sm:flex-none">
                                <select 
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    class="w-full pl-10 pr-8 py-3 bg-qb-background-light dark:bg-qb-background-dark border-transparent rounded-lg focus:border-qb-primary focus:ring-0 text-qb-text-main-light dark:text-qb-text-main-dark appearance-none cursor-pointer font-medium outline-none"
                                >
                                    <option>Tous Domaines</option>
                                    <option>Philosophie</option>
                                    <option>Politique</option>
                                    <option>Science</option>
                                    <option>Art</option>
                                    <option>Littérature</option>
                                </select>
                                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-qb-text-sub-light dark:text-qb-text-sub-dark material-symbols-outlined pointer-events-none text-[20px]">category</span>
                                <span class="absolute right-3 top-1/2 -translate-y-1/2 text-qb-text-sub-light dark:text-qb-text-sub-dark material-symbols-outlined pointer-events-none">expand_more</span>
                            </div>
                            {/* Author Dropdown */}
                            <div class="relative min-w-[160px] flex-1 sm:flex-none">
                                <select 
                                    value={author}
                                    onChange={(e) => setAuthor(e.target.value)}
                                    class="w-full pl-10 pr-8 py-3 bg-qb-background-light dark:bg-qb-background-dark border-transparent rounded-lg focus:border-qb-primary focus:ring-0 text-qb-text-main-light dark:text-qb-text-main-dark appearance-none cursor-pointer font-medium outline-none"
                                >
                                    <option>Tous Auteurs</option>
                                    <option>Victor Hugo</option>
                                    <option>René Descartes</option>
                                    <option>Albert Einstein</option>
                                    <option>Paul Klee</option>
                                    <option>Antoine Lavoisier</option>
                                    <option>William Shakespeare</option>
                                </select>
                                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-qb-text-sub-light dark:text-qb-text-sub-dark material-symbols-outlined pointer-events-none text-[20px]">person</span>
                                <span class="absolute right-3 top-1/2 -translate-y-1/2 text-qb-text-sub-light dark:text-qb-text-sub-dark material-symbols-outlined pointer-events-none">expand_more</span>
                            </div>
                            {/* Search Button */}
                            <button 
                                onClick={handleFilterButton}
                                class="bg-qb-primary hover:bg-qb-primary-dark text-white px-6 py-3 rounded-lg font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 min-w-[120px]"
                            >
                                <span>Filtrer</span>
                            </button>
                        </div>
                    </div>

                    {/* Chips / Active Filters */}
                    <div class="flex flex-wrap gap-2">
                        <span class="text-sm font-medium text-qb-text-sub-light dark:text-qb-text-sub-dark py-1">Populaire :</span>
                        <button onClick={() => handleQuickFilter('Liberté')} class={`px-3 py-1 rounded-full text-xs font-bold transition-colors border ${searchQuery === 'Liberté' ? 'bg-qb-accent-yellow text-white border-qb-accent-yellow' : 'bg-qb-accent-yellow/20 text-yellow-800 dark:text-yellow-200 hover:bg-qb-accent-yellow/30 border-yellow-200 dark:border-yellow-900/50'}`}>Liberté</button>
                        <button onClick={() => handleQuickFilter('Justice')} class={`px-3 py-1 rounded-full text-xs font-bold transition-colors border ${searchQuery === 'Justice' ? 'bg-blue-600 text-white border-blue-600' : 'bg-blue-100 dark:bg-blue-900/30 text-qb-primary dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-900/50 border-blue-200 dark:border-blue-900/50'}`}>Justice</button>
                        <button onClick={() => handleQuickFilter('Vérité')} class={`px-3 py-1 rounded-full text-xs font-bold transition-colors border ${searchQuery === 'Vérité' ? 'bg-red-600 text-white border-red-600' : 'bg-red-100 dark:bg-red-900/30 text-qb-accent-red dark:text-red-200 hover:bg-red-200 dark:hover:bg-red-900/50 border-red-200 dark:border-red-900/50'}`}>Vérité</button>
                    </div>

                    {/* Quote Grid */}
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
                        {filteredQuotes.map((quote, idx) => (
                            <div key={idx} class={`quote-card group flex flex-col justify-between bg-qb-surface-light dark:bg-qb-surface-dark p-6 rounded-xl border border-qb-border-light dark:border-qb-border-dark shadow-sm hover:shadow-lg hover:border-qb-primary/50 dark:hover:border-qb-primary/50 transition-all duration-300 relative overflow-hidden ${quote.featured ? 'row-span-2' : ''}`}>
                                <div class="absolute top-0 left-0 w-1 h-full bg-qb-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div class="mb-4">
                                    <span class="inline-block px-2 py-1 rounded-md bg-qb-background-light dark:bg-qb-background-dark text-qb-text-sub-light dark:text-qb-text-sub-dark text-xs font-bold uppercase tracking-wider mb-3">{quote.category}</span>
                                    <blockquote class={`${quote.featured ? 'text-3xl italic' : 'text-2xl'} font-newsreader font-medium text-qb-text-main-light dark:text-qb-text-main-dark leading-snug`}>
                                        "{quote.text}"
                                    </blockquote>
                                </div>
                                <div>
                                    <div class="flex items-center gap-3 mb-4">
                                        <div class="w-8 h-8 rounded-full bg-cover bg-center" style={{ backgroundImage: `url("${quote.image}")` }}></div>
                                        <p class="text-sm font-bold text-qb-text-main-light dark:text-qb-text-main-dark">{quote.author}</p>
                                    </div>
                                    <div class="quote-actions flex items-center justify-between border-t border-qb-border-light dark:border-qb-border-dark pt-3 opacity-100 md:opacity-60 group-hover:opacity-100 transition-opacity">
                                        <button 
                                            onClick={() => handleCopy(`"${quote.text}" - ${quote.author}`, idx)}
                                            class="flex items-center gap-1.5 text-xs font-semibold text-qb-text-sub-light dark:text-qb-text-sub-dark hover:text-qb-primary transition-colors"
                                        >
                                            <span class="material-symbols-outlined text-[18px]">
                                                {copiedIndex === idx ? 'check' : 'content_copy'}
                                            </span>
                                            {copiedIndex === idx ? 'Copié !' : 'Copier'}
                                        </button>
                                        <button 
                                            onClick={() => handleShare(quote)}
                                            class="flex items-center gap-1.5 text-xs font-semibold text-qb-text-sub-light dark:text-qb-text-sub-dark hover:text-qb-primary transition-colors"
                                        >
                                            <span class="material-symbols-outlined text-[18px]">share</span>
                                            Partager
                                        </button>
                                        <button 
                                            onClick={() => handleUse(`"${quote.text}" - ${quote.author}`)}
                                            class="flex items-center gap-1.5 text-xs font-bold text-qb-primary bg-qb-primary/10 hover:bg-qb-primary/20 px-3 py-1.5 rounded-lg transition-colors"
                                        >
                                            <span class="material-symbols-outlined text-[18px]">edit_note</span> Utiliser
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination / Load More */}
                    <div class="flex justify-center mt-8">
                        <button 
                            onClick={handleLoadMore}
                            disabled={isLoadingMore}
                            class="flex items-center gap-2 px-6 py-3 rounded-lg border border-qb-border-light dark:border-qb-border-dark bg-qb-surface-light dark:bg-qb-surface-dark text-qb-text-main-light dark:text-qb-text-main-dark hover:bg-qb-background-light dark:hover:bg-qb-background-dark transition-colors font-medium shadow-sm disabled:opacity-50"
                        >
                            {isLoadingMore ? (
                                <>
                                    <span class="material-symbols-outlined text-[20px] animate-spin">sync</span>
                                    <span>Génération en cours...</span>
                                </>
                            ) : (
                                <>
                                    <span>Charger plus de citations</span>
                                    <span class="material-symbols-outlined text-[20px]">arrow_downward</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer class="w-full py-8 mt-10 border-t border-qb-border-light dark:border-qb-border-dark bg-qb-surface-light dark:bg-qb-surface-dark">
                <div class="max-w-[1200px] mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p class="text-sm text-qb-text-sub-light dark:text-qb-text-sub-dark font-newsreader italic">
                        "La connaissance parle, mais la sagesse écoute."
                    </p>
                    <div class="flex gap-4">
                        <a class="text-xs text-qb-text-sub-light dark:text-qb-text-sub-dark hover:underline" href="#">Confidentialité</a>
                        <a class="text-xs text-qb-text-sub-light dark:text-qb-text-sub-dark hover:underline" href="#">Conditions</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default QuoteBank;
