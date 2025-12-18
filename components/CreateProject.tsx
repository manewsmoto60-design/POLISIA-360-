
import React, { useState } from 'react';
import { Project } from '../types';

interface CreateProjectProps {
    onBack: () => void;
    onCreate: (project: Project) => void;
}

const CreateProject: React.FC<CreateProjectProps> = ({ onBack, onCreate }) => {
    const [projectName, setProjectName] = useState('');
    const [description, setDescription] = useState('');
    const [selectedModules, setSelectedModules] = useState<number[]>([]);
    const [destinationFolder, setDestinationFolder] = useState('Mes Projets / Général');

    const modules = [
        { id: 1, name: "Réduction de Texte", desc: "Synthétisez vos documents longs en résumés concis sans perdre le sens.", icon: "compress", color: "primary", badge: "Essentiel", badgeColor: "bg-blue-50 dark:bg-blue-900/20 text-primary" },
        { id: 2, name: "Créateur de Slogans", desc: "Générez des accroches percutantes pour vos campagnes marketing.", icon: "campaign", color: "polisia-yellow", badge: "Créatif", badgeColor: "bg-slate-100 dark:bg-[#243347] text-slate-600 dark:text-slate-300" },
        { id: 3, name: "Lettres Juridiques", desc: "Modèles formels et rédaction assistée pour correspondances officielles.", icon: "gavel", color: "polisia-red", badge: "Avancé", badgeColor: "bg-slate-100 dark:bg-[#243347] text-slate-600 dark:text-slate-300" },
        { id: 4, name: "Emails Professionnels", desc: "Optimisation du ton et de la clarté pour vos courriels quotidiens.", icon: "mail", color: "indigo-500", badge: "Productivité", badgeColor: "bg-slate-100 dark:bg-[#243347] text-slate-600 dark:text-slate-300" },
        { id: 5, name: "Correction Moderne", desc: "Correction grammaticale et suggestions de style instantanées.", icon: "spellcheck", color: "emerald-500", badge: "Rédaction", badgeColor: "bg-slate-100 dark:bg-[#243347] text-slate-600 dark:text-slate-300" },
        { id: 6, name: "Synthèse Vocale", desc: "Convertissez vos textes en fichiers audio naturels.", icon: "record_voice_over", color: "gray-500", badge: "Premium", badgeColor: "bg-slate-100 dark:bg-[#243347] text-slate-600 dark:text-slate-300", disabled: true }
    ];

    const toggleModule = (id: number) => {
        setSelectedModules(prev => 
            prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
        );
    };

    const handleChangeFolder = () => {
        const folders = ['Mes Projets / Général', 'Archives / 2024', 'Cabinet / Confidentiel', 'RDC / Kongo Central'];
        const currentIndex = folders.indexOf(destinationFolder);
        const nextIndex = (currentIndex + 1) % folders.length;
        setDestinationFolder(folders[nextIndex]);
        
        // Petit feedback visuel rapide (optionnel mais humain)
        console.log(`Dossier modifié vers : ${folders[nextIndex]}`);
    };

    const handleCreate = () => {
        if (!projectName.trim()) {
            alert("Il semblerait que vous ayez oublié de nommer votre projet. Un titre est nécessaire pour l'organiser au mieux dans vos archives.");
            return;
        }

        if (selectedModules.length === 0) {
            alert("Veuillez sélectionner au moins un module d'intelligence artificielle pour commencer à travailler sur ce projet.");
            return;
        }

        const primaryModule = modules.find(m => m.id === selectedModules[0]);

        const newProject: Project = {
            id: Date.now(),
            name: projectName,
            type: primaryModule?.name.split(' ')[0] || 'Général',
            date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
            status: 'Brouillon',
            score: 0,
            icon: primaryModule?.icon || 'folder'
        };

        onCreate(newProject);
    };

    return (
        <div class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-x-hidden antialiased selection:bg-primary/30 selection:text-primary min-h-screen flex flex-col animate-in fade-in duration-300">
            {/* TopNavBar */}
            <header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-gray-200 dark:border-[#243347] bg-white/80 dark:bg-[#111822]/80 backdrop-blur-md px-6 py-3 lg:px-10">
                <div class="flex items-center gap-4 cursor-pointer" onClick={onBack}>
                    <div class="size-8 text-primary flex items-center justify-center">
                        <span class="material-symbols-outlined text-3xl">local_police</span>
                    </div>
                    <h2 class="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight">Polisia</h2>
                </div>
                <div class="flex flex-1 justify-end gap-8">
                    <nav class="hidden md:flex items-center gap-8">
                        <a onClick={onBack} class="text-slate-500 hover:text-primary dark:text-[#93a9c8] dark:hover:text-white text-sm font-medium transition-colors cursor-pointer">Tableau de bord</a>
                        <a class="text-primary font-semibold text-sm leading-normal cursor-pointer">Projets</a>
                        <a class="text-slate-500 hover:text-primary dark:text-[#93a9c8] dark:hover:text-white text-sm font-medium transition-colors cursor-pointer">Modules</a>
                        <a class="text-slate-500 hover:text-primary dark:text-[#93a9c8] dark:hover:text-white text-sm font-medium transition-colors cursor-pointer">Paramètres</a>
                    </nav>
                    <div class="flex items-center gap-4">
                        <button class="hidden sm:flex items-center justify-center gap-2 rounded-full size-10 text-slate-500 hover:bg-gray-100 dark:text-[#93a9c8] dark:hover:bg-[#1a2432] transition-colors">
                            <span class="material-symbols-outlined">notifications</span>
                        </button>
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-9 ring-2 ring-white dark:ring-[#243347] cursor-pointer" style={{ backgroundImage: 'url("https://picsum.photos/100/100")' }}></div>
                    </div>
                </div>
            </header>

            <main class="flex-1 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
                <div class="w-full max-w-5xl flex flex-col gap-8">
                    {/* Breadcrumbs */}
                    <nav class="flex items-center gap-2 text-sm">
                        <a onClick={onBack} class="text-slate-500 hover:text-primary dark:text-[#93a9c8] transition-colors cursor-pointer">Tableau de bord</a>
                        <span class="text-slate-300 dark:text-[#344865]">/</span>
                        <a onClick={onBack} class="text-slate-500 hover:text-primary dark:text-[#93a9c8] transition-colors cursor-pointer">Projets</a>
                        <span class="text-slate-300 dark:text-[#344865]">/</span>
                        <span class="text-slate-900 dark:text-white font-medium">Nouveau Projet</span>
                    </nav>

                    {/* Page Heading */}
                    <div class="flex flex-col gap-2">
                        <h1 class="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">Créer un nouveau projet</h1>
                        <p class="text-slate-500 dark:text-[#93a9c8] text-lg max-w-2xl">Configurez votre espace de travail et sélectionnez les modules d'intelligence artificielle adaptés à vos besoins de communication.</p>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-4">
                        {/* Left Column: Form Details */}
                        <div class="lg:col-span-4 flex flex-col gap-6">
                            <div class="bg-white dark:bg-[#1a2432] rounded-xl p-6 border border-gray-200 dark:border-[#243347] shadow-sm">
                                <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
                                    <span class="material-symbols-outlined text-primary">feed</span>
                                    Détails du Projet
                                </h3>
                                <div class="flex flex-col gap-5">
                                    <label class="flex flex-col gap-2">
                                        <span class="text-sm font-semibold text-slate-700 dark:text-gray-300">Nom du Projet <span class="text-polisia-red">*</span></span>
                                        <input 
                                            value={projectName}
                                            onChange={(e) => setProjectName(e.target.value)}
                                            class="w-full rounded-lg border-gray-300 dark:border-[#344865] bg-gray-50 dark:bg-[#111822] text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-primary p-3 text-sm placeholder:text-slate-400 dark:placeholder:text-[#586e8c] transition-all outline-none font-medium" 
                                            placeholder="ex: Révision Rapport Annuel 2024" 
                                            type="text"
                                        />
                                    </label>
                                    <label class="flex flex-col gap-2">
                                        <span class="text-sm font-semibold text-slate-700 dark:text-gray-300">Description</span>
                                        <textarea 
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            class="w-full rounded-lg border-gray-300 dark:border-[#344865] bg-gray-50 dark:bg-[#111822] text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-primary p-3 text-sm min-h-[120px] resize-y placeholder:text-slate-400 dark:placeholder:text-[#586e8c] transition-all outline-none" 
                                            placeholder="Décrivez le contexte et les objectifs..."
                                        ></textarea>
                                    </label>
                                    <div class="flex items-center gap-2 mt-2">
                                        <div class="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary">
                                            <span class="material-symbols-outlined text-xl">folder_special</span>
                                        </div>
                                        <div class="flex flex-col flex-1 min-w-0">
                                            <span class="text-xs font-medium text-slate-500 dark:text-[#93a9c8]">Dossier de destination</span>
                                            <span class="text-sm font-semibold text-slate-900 dark:text-white truncate">{destinationFolder}</span>
                                        </div>
                                        <button 
                                            onClick={handleChangeFolder}
                                            class="ml-2 px-3 py-1.5 rounded-lg text-xs font-black bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all active:scale-95"
                                        >
                                            Modifier
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {/* Info Card */}
                            <div class={`bg-gradient-to-br from-primary/10 to-transparent rounded-xl p-5 border transition-all duration-500 ${selectedModules.length > 0 ? 'border-primary/40 shadow-lg shadow-primary/5' : 'border-primary/20 opacity-80'}`}>
                                <div class="flex gap-3">
                                    <span class={`material-symbols-outlined text-primary mt-0.5 ${selectedModules.length > 0 ? 'animate-pulse' : ''}`}>info</span>
                                    <div class="flex flex-col gap-1">
                                        <p class="text-sm font-bold text-slate-900 dark:text-white">Sauvegarde Automatique</p>
                                        <p class="text-sm text-slate-600 dark:text-[#93a9c8] leading-relaxed">
                                            {selectedModules.length > 0 
                                                ? `Tous les textes générés avec les ${selectedModules.length} module(s) choisi(s) seront automatiquement enregistrés dans ce projet.`
                                                : "Tous les textes générés avec les modules que vous allez sélectionner seront automatiquement enregistrés dans ce projet."
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Modules Grid */}
                        <div class="lg:col-span-8 flex flex-col gap-6">
                            <div class="flex flex-wrap items-center justify-between gap-4">
                                <h3 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <span class="material-symbols-outlined text-polisia-yellow">extension</span>
                                    Sélectionner les Modules
                                </h3>
                                <div class="relative">
                                    <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
                                    <input class="pl-9 pr-4 py-2 rounded-full text-sm bg-white dark:bg-[#1a2432] border border-gray-200 dark:border-[#344865] text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-full sm:w-64" placeholder="Rechercher un module..." type="text"/>
                                </div>
                            </div>
                            
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {modules.map((module) => {
                                    const isSelected = selectedModules.includes(module.id);
                                    
                                    // Base classes
                                    let cardClasses = `group relative cursor-pointer rounded-2xl p-5 border-2 transition-all duration-300 ease-out module-card ${module.disabled ? 'opacity-60 pointer-events-none grayscale' : ''}`;
                                    
                                    // Conditional classes for selection state
                                    if (isSelected) {
                                        cardClasses += " border-primary bg-primary/[0.08] dark:bg-primary/[0.15] scale-[1.03] ring-4 ring-primary/20 z-10 translate-y-[-4px] animate-glow-pulse";
                                    } else {
                                        cardClasses += " bg-white dark:bg-[#1a2432] border-gray-200 dark:border-[#344865] hover:border-primary/60 hover:shadow-lg hover:-translate-y-1 hover:bg-gray-50 dark:hover:bg-[#232f48]";
                                    }

                                    // Icon background logic
                                    let iconBg = isSelected 
                                        ? "bg-primary text-white shadow-xl shadow-primary/60 scale-125 ring-4 ring-primary/40 animate-selection-bounce" 
                                        : (module.color === 'polisia-yellow' ? 'bg-polisia-yellow text-slate-900' : (module.color === 'polisia-red' ? 'bg-polisia-red text-white' : (module.disabled ? 'bg-gray-500 text-white' : `bg-${module.color} text-white`)));
                                    
                                    // Custom colors handling override if not selected
                                    if (!isSelected) {
                                        if (module.color === 'polisia-yellow') iconBg = "bg-polisia-yellow text-slate-900";
                                        else if (module.color === 'polisia-red') iconBg = "bg-polisia-red text-white";
                                        else if (module.color.includes('indigo')) iconBg = "bg-indigo-500 text-white";
                                        else if (module.color.includes('emerald')) iconBg = "bg-emerald-500 text-white";
                                    }

                                    return (
                                        <div 
                                            key={module.id} 
                                            onClick={() => !module.disabled && toggleModule(module.id)}
                                            class={cardClasses}
                                        >
                                            <div class={`absolute top-4 right-4 rounded-full p-1.5 transition-all duration-500 ${isSelected ? 'text-white bg-primary shadow-lg shadow-primary/40 scale-125 rotate-0 animate-icon-pop' : 'text-gray-300 dark:text-[#344865] group-hover:text-primary scale-100 rotate-90'}`}>
                                                <span class="material-symbols-outlined text-xl font-black">{isSelected ? 'check' : 'add_circle'}</span>
                                            </div>
                                            <div class="flex items-start gap-4">
                                                <div class={`module-icon-bg flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 ${iconBg}`}>
                                                    <span class="material-symbols-outlined text-3xl">{module.icon}</span>
                                                </div>
                                                <div class="flex flex-col">
                                                    <h4 class={`text-base font-black transition-colors ${isSelected ? 'text-primary dark:text-white' : 'text-slate-900 dark:text-white group-hover:text-primary'}`}>{module.name}</h4>
                                                    <p class="mt-1 text-sm text-slate-500 dark:text-[#93a9c8] line-clamp-2 leading-relaxed">{module.desc}</p>
                                                </div>
                                            </div>
                                            <div class="mt-4 flex items-center gap-2">
                                                <span class={`inline-flex items-center rounded-md px-2 py-1 text-xs font-bold transition-colors ${isSelected ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-[#243347] text-slate-600 dark:text-slate-300'}`}>Populaire</span>
                                                {module.badge && (
                                                    <span class={`inline-flex items-center rounded-md px-2 py-1 text-xs font-bold ${module.badgeColor}`}>
                                                        {module.badge}
                                                    </span>
                                                )}
                                            </div>
                                            {/* Glow effect for selected item */}
                                            {isSelected && <div class="absolute inset-0 bg-primary/5 dark:bg-primary/10 rounded-2xl pointer-events-none"></div>}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Footer / Action Bar */}
                    <div class="sticky bottom-0 mt-8 -mx-4 sm:-mx-6 lg:-mx-8 p-4 bg-white/90 dark:bg-[#111822]/90 border-t border-gray-200 dark:border-[#243347] backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4 z-40">
                        <div class="hidden sm:flex flex-col px-4 min-w-0 flex-1">
                            <span class="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-[#93a9c8]">PROJET EN COURS</span>
                            <span class="text-sm font-bold text-slate-900 dark:text-white truncate">
                                {projectName || "Sans nom (Saisissez-le ci-dessus)"}
                            </span>
                        </div>
                        <div class="flex items-center gap-4 w-full sm:w-auto justify-end px-4">
                            <button 
                                onClick={onBack}
                                class="px-6 py-2.5 rounded-lg text-sm font-bold text-slate-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#1a2432] transition-colors"
                            >
                                Annuler
                            </button>
                            <button 
                                onClick={handleCreate}
                                class="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white px-8 py-2.5 rounded-lg text-sm font-black shadow-lg shadow-blue-500/30 transition-all hover:scale-[1.02] active:scale-95 group"
                            >
                                <span>Créer Projet et Commencer</span>
                                <span class="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CreateProject;
