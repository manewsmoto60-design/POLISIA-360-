
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface QuickActionsProps {
    onOpenReducer: () => void;
    onOpenChat: () => void;
    onNavigate: (view: 'translation-tool' | 'polisia-design' | 'prompt-generator') => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onOpenReducer, onOpenChat, onNavigate }) => {
    const { t } = useLanguage();

    return (
        <div class="flex flex-col gap-8">
            <div class="flex flex-col gap-4">
                <div class="flex items-center justify-between">
                    <h2 class="text-xl font-bold text-slate-900 dark:text-white">{t('qa.title')}</h2>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div onClick={onOpenReducer} class="group relative flex flex-col p-6 rounded-xl border border-gray-200 dark:border-border-dark bg-white dark:bg-card-dark hover:border-primary/50 transition-all cursor-pointer shadow-sm">
                        <div class="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-[28px]">cut</span>
                        </div>
                        <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">{t('qa.reducer.title')}</h3>
                        <p class="text-slate-500 dark:text-text-secondary text-sm mb-4">{t('qa.reducer.desc')}</p>
                        <div class="mt-auto">
                            <span class="text-primary text-sm font-bold group-hover:underline">{t('qa.start')} →</span>
                        </div>
                    </div>
                    <div onClick={onOpenChat} class="group relative flex flex-col p-6 rounded-xl border border-gray-200 dark:border-border-dark bg-white dark:bg-card-dark hover:border-primary/50 transition-all cursor-pointer shadow-sm">
                        <div class="size-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500 mb-4 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-[28px]">psychology</span>
                        </div>
                        <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">{t('qa.ai.title')}</h3>
                        <p class="text-slate-500 dark:text-text-secondary text-sm mb-4">{t('qa.ai.desc')}</p>
                        <div class="mt-auto">
                            <span class="text-purple-500 text-sm font-bold group-hover:underline">{t('qa.launch')} →</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex flex-col gap-4">
                <h2 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span class="material-symbols-outlined text-primary text-[20px]">extension</span>
                    {t('qa.creative.title')}
                </h2>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div onClick={() => onNavigate('translation-tool')} class="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-border-dark bg-white dark:bg-card-dark hover:border-blue-500/50 cursor-pointer transition-all group">
                        <div class="size-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-[20px]">translate</span>
                        </div>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-500">{t('qa.translate')}</h3>
                        </div>
                    </div>
                    <div onClick={() => onNavigate('polisia-design')} class="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-border-dark bg-white dark:bg-card-dark hover:border-pink-500/50 cursor-pointer transition-all group">
                        <div class="size-10 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-600 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-[20px]">palette</span>
                        </div>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-pink-500">{t('qa.design')}</h3>
                        </div>
                    </div>
                    <div onClick={() => onNavigate('prompt-generator')} class="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-border-dark bg-white dark:bg-card-dark hover:border-emerald-500/50 cursor-pointer transition-all group">
                        <div class="size-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-[20px]">terminal</span>
                        </div>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-500">{t('qa.prompts')}</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickActions;
