import React from 'react';

const Stats: React.FC = () => {
    return (
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="bg-white dark:bg-card-dark rounded-xl p-5 border border-gray-200 dark:border-border-dark flex flex-col gap-2 shadow-sm">
                <div class="flex items-center gap-2 text-text-secondary text-sm font-medium uppercase tracking-wider">
                    <span class="material-symbols-outlined text-[20px] text-emerald-500">timer</span>
                    Temps Gagné
                </div>
                <div class="text-3xl font-bold text-slate-900 dark:text-white">12h 30m</div>
                <div class="text-xs text-emerald-500 font-medium flex items-center gap-1">
                    <span class="material-symbols-outlined text-[14px]">trending_up</span>
                    +15% cette semaine
                </div>
            </div>
            <div class="bg-white dark:bg-card-dark rounded-xl p-5 border border-gray-200 dark:border-border-dark flex flex-col gap-2 shadow-sm">
                <div class="flex items-center gap-2 text-text-secondary text-sm font-medium uppercase tracking-wider">
                    <span class="material-symbols-outlined text-[20px] text-primary">content_cut</span>
                    Mots Réduits
                </div>
                <div class="text-3xl font-bold text-slate-900 dark:text-white">45.2k</div>
                <div class="text-xs text-text-secondary font-medium">Total ce mois</div>
            </div>
            <div class="bg-white dark:bg-card-dark rounded-xl p-5 border border-gray-200 dark:border-border-dark flex flex-col gap-2 shadow-sm">
                <div class="flex items-center gap-2 text-text-secondary text-sm font-medium uppercase tracking-wider">
                    <span class="material-symbols-outlined text-[20px] text-purple-500">auto_awesome</span>
                    Taux d'efficacité
                </div>
                <div class="text-3xl font-bold text-slate-900 dark:text-white">92%</div>
                <div class="w-full bg-gray-200 dark:bg-[#324467] rounded-full h-1.5 mt-1">
                    <div class="bg-purple-500 h-1.5 rounded-full" style={{ width: '92%' }}></div>
                </div>
            </div>
        </div>
    );
};

export default Stats;