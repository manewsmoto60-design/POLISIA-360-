
import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
    onSearch: (query: string) => void;
    onOpenChat: () => void;
    onOpenChatWithPrompt: (prompt: string) => void;
    onOpenReducer: () => void;
    onNavigate: (view: 'dashboard' | 'catalog' | 'projects' | 'advanced-tools') => void;
    onOpenProfile: () => void;
    currentView: 'dashboard' | 'catalog' | 'projects' | 'result' | 'advanced-tools';
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, onOpenChat, onOpenChatWithPrompt, onOpenReducer, onNavigate, onOpenProfile, currentView }) => {
    const { t, language, setLanguage } = useLanguage();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [isDark, setIsDark] = useState(true);
    const notifRef = useRef<HTMLDivElement>(null);
    const settingsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsDark(document.documentElement.classList.contains('dark'));
    }, []);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (notifRef.current && !notifRef.current.contains(event.target as Node)) setShowNotifications(false);
            if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) setShowSettings(false);
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');
        setIsDark(!isDark);
    };

    return (
        <header class="sticky top-0 z-40 w-full border-b border-solid border-gray-200 dark:border-border-dark bg-white dark:bg-[#111722]/95 backdrop-blur-sm transition-all duration-300">
            <div class="px-4 md:px-10 py-3 flex items-center justify-between">
                <div class="flex items-center gap-8">
                    <div class="flex items-center gap-3 text-primary dark:text-white cursor-pointer" onClick={() => onNavigate('dashboard')}>
                        <div class="size-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                            <span class="material-symbols-outlined text-[24px]">view_in_ar</span>
                        </div>
                        <h2 class="text-lg font-bold leading-tight tracking-tight hidden sm:block">Polisia 360</h2>
                    </div>
                </div>

                <div class="flex flex-1 justify-end gap-4 lg:gap-8 items-center">
                    <nav class="hidden lg:flex items-center gap-6">
                        <button onClick={() => onNavigate('catalog')} class={`text-sm font-medium transition-colors ${currentView === 'catalog' ? 'text-primary font-bold' : 'text-slate-600 dark:text-white hover:text-primary'}`}>
                            {t('nav.communication')}
                        </button>
                        <button onClick={() => onNavigate('advanced-tools')} class={`text-sm font-medium transition-colors ${currentView === 'advanced-tools' ? 'text-primary font-bold' : 'text-slate-600 dark:text-white hover:text-primary'}`}>
                            {t('nav.tools')}
                        </button>
                        <button onClick={() => onNavigate('projects')} class={`text-sm font-medium transition-colors ${currentView === 'projects' ? 'text-primary font-bold' : 'text-slate-600 dark:text-white hover:text-primary'}`}>
                            {t('nav.projects')}
                        </button>
                        <button onClick={onOpenChat} class="text-primary font-bold text-sm hover:text-primary-hover transition-colors flex items-center gap-1 bg-primary/10 px-3 py-1.5 rounded-full">
                            <span class="material-symbols-outlined text-[16px] fill-1">smart_toy</span>
                            {t('nav.chatbot')}
                        </button>
                    </nav>

                    <div class="flex gap-2 relative">
                        <div ref={settingsRef} class="relative">
                            <button onClick={() => setShowSettings(!showSettings)} class={`flex items-center justify-center size-10 rounded-lg hover:bg-gray-100 dark:hover:bg-[#232f48] transition-colors ${showSettings ? 'bg-gray-100 dark:bg-[#232f48] text-primary' : 'text-slate-600 dark:text-white'}`}>
                                <span class="material-symbols-outlined text-[24px]">settings</span>
                            </button>
                             {showSettings && (
                                <div class="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-[#192233] border border-gray-200 dark:border-[#324467] rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                                    <div class="p-2 flex flex-col gap-1">
                                        <button onClick={() => { onOpenProfile(); setShowSettings(false); }} class="flex items-center gap-3 px-3 py-2 text-sm text-slate-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#232f48] rounded-lg transition-colors text-left w-full">
                                            <span class="material-symbols-outlined text-[18px]">person</span>
                                            {t('settings.profile')}
                                        </button>
                                        <button onClick={toggleTheme} class="flex items-center justify-between px-3 py-2 text-sm text-slate-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#232f48] rounded-lg transition-colors text-left w-full">
                                            <div class="flex items-center gap-3">
                                                <span class="material-symbols-outlined text-[18px]">{isDark ? 'light_mode' : 'dark_mode'}</span>
                                                {t('settings.appearance')}
                                            </div>
                                            <span class="text-xs text-slate-400">{isDark ? t('settings.theme.dark') : t('settings.theme.light')}</span>
                                        </button>
                                        <button onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')} class="flex items-center justify-between px-3 py-2 text-sm text-slate-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#232f48] rounded-lg transition-colors text-left w-full">
                                            <div class="flex items-center gap-3">
                                                <span class="material-symbols-outlined text-[18px]">language</span>
                                                {t('settings.lang')}
                                            </div>
                                            <span class="text-xs font-bold text-primary uppercase">{language === 'fr' ? 'Français' : 'English'}</span>
                                        </button>
                                        <div class="h-px bg-gray-100 dark:bg-[#324467] my-1"></div>
                                        <button onClick={() => alert("Sign out...")} class="flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-left w-full">
                                            <span class="material-symbols-outlined text-[18px]">logout</span>
                                            {t('settings.logout')}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <img src="https://picsum.photos/100/100" alt="Profile" class="size-9 rounded-full bg-cover bg-center border border-gray-200 dark:border-[#324467] cursor-pointer object-cover" onClick={onOpenProfile} />
                </div>
            </div>
        </header>
    );
};

export default Navbar;
