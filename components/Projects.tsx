
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Project } from '../types';

interface ProjectsProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    projects: Project[];
    onCreateClick: () => void;
    onDeleteProject: (id: number) => void;
}

const Projects: React.FC<ProjectsProps> = ({ searchQuery, onSearchChange, projects, onCreateClick, onDeleteProject }) => {
    // State Management
    const [statusFilter, setStatusFilter] = useState<string>('');
    const [typeFilter, setTypeFilter] = useState<string>('');
    const [sortConfig, setSortConfig] = useState<{ key: keyof Project, direction: 'asc' | 'desc' } | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [projectToDelete, setProjectToDelete] = useState<number | null>(null);
    const [showToast, setShowToast] = useState(false);
    
    // Context Menu State
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuId(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Extract unique project types for filter
    const projectTypes = useMemo(() => Array.from(new Set(projects.map(p => p.type))), [projects]);

    // Logic: Refresh Stats
    const handleRefreshStats = () => {
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 1500); // Simulate API call
    };

    // Logic: Delete Confirmation
    const confirmDelete = () => {
        if (projectToDelete) {
            onDeleteProject(projectToDelete);
            setProjectToDelete(null);
            setShowToast(true);
            // Hide toast after 4 seconds
            setTimeout(() => setShowToast(false), 4000);
        }
    };

    // Logic: Sorting
    const handleSort = (key: keyof Project) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    // Helper: Levenshtein Distance for fuzzy matching
    const getLevenshteinDistance = (a: string, b: string): number => {
        const matrix = [];
        for (let i = 0; i <= b.length; i++) matrix[i] = [i];
        for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

        for (let i = 1; i <= b.length; i++) {
            for (let j = 1; j <= a.length; j++) {
                if (b.charAt(i - 1) === a.charAt(j - 1)) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1,
                        Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
                    );
                }
            }
        }
        return matrix[b.length][a.length];
    };

    // Helper: Check fuzzy match
    const isFuzzyMatch = (text: string, query: string): boolean => {
        if (!query) return true;
        const normalizedText = text.toLowerCase();
        const normalizedQuery = query.toLowerCase();

        if (normalizedText.includes(normalizedQuery)) return true;

        if (normalizedQuery.length > 2) {
            const words = normalizedText.split(/[\s-_]+/);
            return words.some(word => {
                const maxDistance = Math.floor(normalizedQuery.length * 0.4); 
                const distance = getLevenshteinDistance(word, normalizedQuery);
                return distance <= maxDistance;
            });
        }
        
        return false;
    };

    // Logic: Filtering & Sorting
    const processedProjects = useMemo(() => {
        // 1. Filter
        let data = projects.filter(project => {
            const matchesSearch = isFuzzyMatch(project.name, searchQuery);
            const matchesStatus = statusFilter ? project.status === statusFilter : true;
            const matchesType = typeFilter ? project.type === typeFilter : true;
            return matchesSearch && matchesStatus && matchesType;
        });

        // 2. Sort
        if (sortConfig) {
            data.sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];

                if (sortConfig.key === 'date') {
                    const dateA = new Date(aValue as string).getTime() || 0;
                    const dateB = new Date(bValue as string).getTime() || 0;
                    return sortConfig.direction === 'asc' ? dateA - dateB : dateB - dateA;
                }

                if (typeof aValue === 'string' && typeof bValue === 'string') {
                    return sortConfig.direction === 'asc' 
                        ? aValue.localeCompare(bValue) 
                        : bValue.localeCompare(aValue);
                }
                
                if (typeof aValue === 'number' && typeof bValue === 'number') {
                    return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
                }
                return 0;
            });
        }
        return data;
    }, [projects, searchQuery, statusFilter, typeFilter, sortConfig]);

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'Terminé': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'En cours': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            case 'Brouillon': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
            case 'Revue': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
            default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
        }
    };

    const getStatusIndicator = (status: string) => {
         switch (status) {
            case 'Terminé': return <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>;
            case 'En cours': return <span class="material-symbols-outlined text-[14px] animate-spin">sync</span>;
            case 'Brouillon': return <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>;
            case 'Revue': return <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>;
            default: return null;
        }
    };

    const SortIcon = ({ column }: { column: keyof Project }) => {
        if (sortConfig?.key !== column) return <span class="material-symbols-outlined text-[16px] text-slate-300 dark:text-slate-600 opacity-50 group-hover:opacity-100">unfold_more</span>;
        return <span class="material-symbols-outlined text-[16px] text-primary">{sortConfig.direction === 'asc' ? 'expand_less' : 'expand_more'}</span>;
    };

    return (
        <div class="flex-1 flex flex-col h-full overflow-y-auto bg-background-light dark:bg-background-dark relative animate-in fade-in duration-500">
            {/* Header Pattern */}
            <div class="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
            
            <div class="flex flex-col max-w-[1400px] w-full mx-auto p-4 md:p-8 relative z-10 gap-6">
                
                {/* Filters & Search */}
                <section class="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                    {/* Search Bar */}
                    <div class="flex flex-col flex-1 relative">
                        <span class="text-slate-700 dark:text-white text-sm font-bold leading-normal pb-2 ml-1">Rechercher</span>
                        <div class="relative">
                            <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                            <input 
                                class="w-full rounded-xl text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-200 dark:border-[#324467] bg-white dark:bg-card-dark focus:border-primary h-12 placeholder:text-slate-500 pl-12 pr-4 text-sm font-normal transition-all outline-none" 
                                placeholder="Recherche rapide..." 
                                value={searchQuery}
                                onChange={(e) => onSearchChange(e.target.value)}
                            />
                        </div>
                    </div>
                    {/* Type Filter */}
                    <div class="flex flex-col flex-1">
                        <span class="text-slate-700 dark:text-white text-sm font-bold leading-normal pb-2 ml-1">Type de projet</span>
                        <div class="relative">
                            <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">category</span>
                            <select 
                                class="w-full rounded-xl text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-200 dark:border-[#324467] bg-white dark:bg-card-dark focus:border-primary h-12 pl-12 pr-10 text-sm font-medium transition-all appearance-none cursor-pointer outline-none"
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                            >
                                <option value="">Tous les types</option>
                                {projectTypes.map(type => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                            <span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">unfold_more</span>
                        </div>
                    </div>
                    {/* Status Filter */}
                    <div class="flex flex-col flex-1">
                        <span class="text-slate-700 dark:text-white text-sm font-bold leading-normal pb-2 ml-1">Filtrer par statut</span>
                        <div class="relative">
                            <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">filter_list</span>
                            <select 
                                class="w-full rounded-xl text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-200 dark:border-[#324467] bg-white dark:bg-card-dark focus:border-primary h-12 pl-12 pr-10 text-sm font-medium transition-all appearance-none cursor-pointer outline-none"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="">Tous les statuts</option>
                                <option value="Terminé">Terminé</option>
                                <option value="En cours">En cours</option>
                                <option value="Brouillon">Brouillon</option>
                                <option value="Revue">Revue</option>
                            </select>
                            <span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">unfold_more</span>
                        </div>
                    </div>
                </section>

                {/* Projects Table */}
                <section class="mt-4">
                    <div class="overflow-hidden rounded-xl border border-gray-200 dark:border-[#324467] bg-white dark:bg-[#1a222e] shadow-2xl">
                        <div class="overflow-x-auto">
                            <table class="w-full border-collapse">
                                <thead>
                                    <tr class="bg-gray-50/50 dark:bg-[#111722]/50 border-b border-gray-200 dark:border-[#324467]">
                                        <th 
                                            onClick={() => handleSort('name')}
                                            class="px-6 py-5 text-left text-slate-500 dark:text-[#92a4c9] text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-gray-100 dark:hover:bg-[#232f48] transition-colors group select-none"
                                        >
                                            <div class="flex items-center gap-1.5">
                                                Nom du projet
                                                <SortIcon column="name" />
                                            </div>
                                        </th>
                                        <th 
                                            onClick={() => handleSort('date')}
                                            class="px-6 py-5 text-left text-slate-500 dark:text-[#92a4c9] text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-gray-100 dark:hover:bg-[#232f48] transition-colors group select-none"
                                        >
                                            <div class="flex items-center gap-1.5">
                                                Date de création
                                                <SortIcon column="date" />
                                            </div>
                                        </th>
                                        <th 
                                            onClick={() => handleSort('type')}
                                            class="px-6 py-5 text-left text-slate-500 dark:text-[#92a4c9] text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-gray-100 dark:hover:bg-[#232f48] transition-colors group select-none"
                                        >
                                            <div class="flex items-center gap-1.5">
                                                Type
                                                <SortIcon column="type" />
                                            </div>
                                        </th>
                                        <th class="px-6 py-5 text-left text-slate-500 dark:text-[#92a4c9] text-[11px] font-black uppercase tracking-widest">Statut</th>
                                        <th 
                                            onClick={() => handleSort('score')}
                                            class="px-6 py-5 text-left text-slate-500 dark:text-[#92a4c9] text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-gray-100 dark:hover:bg-[#232f48] transition-colors group select-none"
                                        >
                                            <div class="flex items-center gap-1.5">
                                                Score
                                                <SortIcon column="score" />
                                            </div>
                                        </th>
                                        <th class="px-6 py-5 text-right text-slate-500 dark:text-[#92a4c9] text-[11px] font-black uppercase tracking-widest">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-200 dark:divide-[#324467]">
                                    {processedProjects.length > 0 ? (
                                        processedProjects.map(project => (
                                            <tr key={project.id} class="group hover:bg-gray-50/50 dark:hover:bg-[#232f48]/30 transition-all duration-200">
                                                <td class="px-6 py-4">
                                                    <div class="flex items-center gap-3">
                                                        <div class="size-10 bg-primary/10 rounded-lg text-primary flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform">
                                                            <span class="material-symbols-outlined text-[22px]">{project.icon}</span>
                                                        </div>
                                                        <span class="text-slate-900 dark:text-white text-sm font-bold uppercase tracking-tight">{project.name}</span>
                                                    </div>
                                                </td>
                                                <td class="px-6 py-4">
                                                    <span class="text-slate-500 dark:text-[#92a4c9] text-sm font-medium">{project.date}</span>
                                                </td>
                                                <td class="px-6 py-4">
                                                    <span class="px-3 py-1 rounded-full bg-slate-100 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-tighter">
                                                        {project.type}
                                                    </span>
                                                </td>
                                                <td class="px-6 py-4">
                                                    <span class={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusStyles(project.status)}`}>
                                                        {getStatusIndicator(project.status)}
                                                        {project.status}
                                                    </span>
                                                </td>
                                                <td class="px-6 py-4">
                                                    <div class="flex items-center gap-3">
                                                        <div class="w-32 h-2 rounded-full bg-slate-200 dark:bg-[#324467] overflow-hidden">
                                                            <div class="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${project.score}%` }}></div>
                                                        </div>
                                                        <span class="text-slate-900 dark:text-white text-sm font-black">{project.score}%</span>
                                                    </div>
                                                </td>
                                                <td class="px-6 py-4 text-right">
                                                    <div class="relative inline-block text-left" ref={menuRef}>
                                                        <button 
                                                            onClick={() => setOpenMenuId(openMenuId === project.id ? null : project.id)}
                                                            class={`text-slate-400 dark:text-[#92a4c9] hover:text-primary dark:hover:text-white hover:bg-primary/10 dark:hover:bg-primary/20 p-2 rounded-full transition-all ${openMenuId === project.id ? 'bg-primary/10 dark:bg-primary/20 text-primary' : ''}`}
                                                        >
                                                            <span class="material-symbols-outlined text-[20px]">more_vert</span>
                                                        </button>

                                                        {openMenuId === project.id && (
                                                            <div class="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-[#1a222e] border border-gray-200 dark:border-[#324467] rounded-xl shadow-2xl z-[100] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                                                <button onClick={() => { setOpenMenuId(null); alert(`Visualisation : ${project.name}`); }} class="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-[#232f48] flex items-center gap-3 transition-colors">
                                                                    <span class="material-symbols-outlined text-[18px] text-slate-400">visibility</span> Voir
                                                                </button>
                                                                <button onClick={() => { setOpenMenuId(null); alert(`Modification : ${project.name}`); }} class="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-[#232f48] flex items-center gap-3 transition-colors">
                                                                    <span class="material-symbols-outlined text-[18px] text-slate-400">edit</span> Modifier
                                                                </button>
                                                                <div class="h-px bg-gray-100 dark:bg-[#324467]"></div>
                                                                <button 
                                                                    onClick={() => {
                                                                        setProjectToDelete(project.id);
                                                                        setOpenMenuId(null);
                                                                    }} 
                                                                    class="w-full text-left px-4 py-3 text-sm font-black text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center gap-3 transition-colors"
                                                                >
                                                                    <span class="material-symbols-outlined text-[18px]">delete</span> Supprimer
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={6} class="px-6 py-20 text-center">
                                                <div class="flex flex-col items-center gap-4 opacity-40">
                                                    <span class="material-symbols-outlined text-[64px]">search_off</span>
                                                    <p class="text-slate-500 dark:text-[#92a4c9] text-lg font-bold">Aucun projet ne correspond à vos critères</p>
                                                    {/* Fix: use onSearchChange instead of non-existent setSearchQuery */}
                                                    <button onClick={() => { onSearchChange(''); setStatusFilter(''); setTypeFilter(''); }} class="text-primary hover:underline font-bold">Réinitialiser les filtres</button>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </div>

            {/* Delete Confirmation Modal */}
            {projectToDelete && (
                <div class="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300">
                    <div class="bg-white dark:bg-[#1a222e] rounded-2xl w-full max-w-md p-8 shadow-2xl border border-gray-200 dark:border-[#324467] animate-in zoom-in-95 duration-200">
                        <div class="flex flex-col gap-6 text-center">
                            <div class="size-20 rounded-full bg-red-100 dark:bg-red-900/20 text-red-500 flex items-center justify-center mx-auto shadow-inner">
                                <span class="material-symbols-outlined text-4xl">warning</span>
                            </div>
                            <div class="flex flex-col gap-2">
                                <h3 class="text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Supprimer ce projet ?</h3>
                                <p class="text-slate-500 dark:text-[#92a4c9] font-medium leading-relaxed">Cette action est irréversible. Les données archivées seront définitivement supprimées de votre espace sécurisé Polisia.</p>
                            </div>
                            <div class="flex gap-4 mt-2">
                                <button 
                                    onClick={() => setProjectToDelete(null)}
                                    class="flex-1 py-3.5 rounded-xl border border-gray-200 dark:border-[#324467] text-slate-600 dark:text-slate-300 font-bold hover:bg-gray-50 dark:hover:bg-[#232f48] transition-all"
                                >
                                    Annuler
                                </button>
                                <button 
                                    onClick={confirmDelete}
                                    class="flex-1 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black shadow-lg shadow-red-500/30 transition-all hover:scale-[1.02] active:scale-95"
                                >
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Confirmation Toast Notification (Bottom Right) */}
            <div className={`fixed bottom-8 right-8 z-[120] transition-all duration-500 transform ${showToast ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
                <div class="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center gap-4 min-w-[320px] border border-white/10 dark:border-black/5">
                    <div class="size-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg">
                        <span class="material-symbols-outlined text-2xl">check_circle</span>
                    </div>
                    <div class="flex flex-col">
                        <span class="text-sm font-black uppercase tracking-widest leading-none mb-1">Succès</span>
                        <span class="text-xs font-medium opacity-70">Projet supprimé avec succès.</span>
                    </div>
                    <button onClick={() => setShowToast(false)} class="ml-auto text-slate-400 hover:text-white dark:hover:text-black transition-colors">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                    {/* Progress bar for toast timer */}
                    <div class="absolute bottom-0 left-0 h-1 bg-emerald-500 rounded-b-2xl transition-all duration-[4000ms] ease-linear" style={{ width: showToast ? '100%' : '0%' }}></div>
                </div>
            </div>
        </div>
    );
};

export default Projects;
