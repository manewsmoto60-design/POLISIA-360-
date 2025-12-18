import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface ProfileSettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentUser: UserProfile;
    onUpdateUser: (user: UserProfile) => void;
}

const ProfileSettingsModal: React.FC<ProfileSettingsModalProps> = ({ isOpen, onClose, currentUser, onUpdateUser }) => {
    // User Data State (Local buffer before saving)
    const [userBuffer, setUserBuffer] = useState<UserProfile>(currentUser);

    // Sync buffer when modal opens or currentUser changes
    useEffect(() => {
        setUserBuffer(currentUser);
    }, [currentUser, isOpen]);

    // Settings State
    const [fontSize, setFontSize] = useState('medium');
    const [fontFamily, setFontFamily] = useState('inter');
    const [language, setLanguage] = useState('fr');
    const [theme, setTheme] = useState('dark');
    const [activeTab, setActiveTab] = useState('profile');

    // Expertises (Static for display)
    const expertises = [
        { id: 1, label: 'Pro Recherche', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
        { id: 2, label: 'Pro Communication', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' },
        { id: 3, label: 'Pro TC', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' }, // Techniques de Communication
    ];

    // Effect to handle theme initialization
    useEffect(() => {
        if (document.documentElement.classList.contains('dark')) {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    }, []);

    // Effect to apply font size changes to the body
    useEffect(() => {
        const root = document.documentElement;
        if (fontSize === 'small') root.style.fontSize = '14px';
        if (fontSize === 'medium') root.style.fontSize = '16px';
        if (fontSize === 'large') root.style.fontSize = '18px';
    }, [fontSize]);

    // Effect to apply font family changes
    useEffect(() => {
        const body = document.body;
        body.classList.remove('font-display', 'font-sans', 'font-serif', 'font-mono');
        
        if (fontFamily === 'inter') body.classList.add('font-display'); // Default Inter
        if (fontFamily === 'serif') body.classList.add('font-newsreader');
        if (fontFamily === 'mono') body.classList.add('font-mono');
    }, [fontFamily]);

    const handleThemeToggle = (newTheme: string) => {
        setTheme(newTheme);
        if (newTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    const handleSave = () => {
        // Save to parent state
        onUpdateUser(userBuffer);

        const btn = document.getElementById('save-btn');
        if(btn) {
            btn.innerHTML = '<span class="material-symbols-outlined animate-spin text-sm">sync</span> Sauvegarde...';
            setTimeout(() => {
                btn.innerHTML = '<span class="material-symbols-outlined text-sm">check</span> Sauvegardé';
                setTimeout(() => {
                    btn.innerHTML = 'Enregistrer les modifications';
                    onClose();
                }, 800);
            }, 1000);
        }
    };

    if (!isOpen) return null;

    return (
        <div class="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div class="bg-white dark:bg-[#192233] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-gray-200 dark:border-[#324467] animate-in zoom-in-95 duration-200">
                
                {/* Header with Tabs */}
                <div class="flex flex-col border-b border-gray-200 dark:border-[#324467]">
                    <div class="flex items-center justify-between p-6 pb-2">
                        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Paramètres & Profil</h2>
                        <button onClick={onClose} class="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                            <span class="material-symbols-outlined text-[28px]">close</span>
                        </button>
                    </div>
                    <div class="flex px-6 gap-6 overflow-x-auto">
                        <button 
                            onClick={() => setActiveTab('profile')}
                            class={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'profile' ? 'text-primary border-primary' : 'text-slate-500 border-transparent hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'}`}
                        >
                            Mon Profil
                        </button>
                        <button 
                            onClick={() => setActiveTab('appearance')}
                            class={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'appearance' ? 'text-primary border-primary' : 'text-slate-500 border-transparent hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'}`}
                        >
                            Apparence & Langue
                        </button>
                    </div>
                </div>

                {/* Content Body */}
                <div class="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50 dark:bg-[#111722]">
                    
                    {/* --- PROFILE TAB --- */}
                    {activeTab === 'profile' && (
                        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Left: Avatar & Expertises */}
                            <div class="lg:col-span-1 flex flex-col items-center gap-6">
                                <div class="relative group cursor-pointer">
                                    <div class="size-32 rounded-full border-4 border-white dark:border-[#192233] shadow-lg overflow-hidden">
                                        <img src="https://picsum.photos/200/200" alt="Profile" class="w-full h-full object-cover" />
                                    </div>
                                    <div class="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span class="material-symbols-outlined text-white text-3xl">photo_camera</span>
                                    </div>
                                    <div class="absolute bottom-0 right-0 size-8 bg-primary text-white rounded-full flex items-center justify-center border-2 border-white dark:border-[#192233]">
                                        <span class="material-symbols-outlined text-sm">edit</span>
                                    </div>
                                </div>
                                
                                <div class="flex flex-col gap-2 w-full">
                                    <h3 class="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">Mes Expertises</h3>
                                    <div class="flex flex-wrap gap-2">
                                        {expertises.map(exp => (
                                            <span key={exp.id} class={`px-3 py-1 rounded-full text-xs font-bold border border-transparent ${exp.color}`}>
                                                {exp.label}
                                            </span>
                                        ))}
                                        <button class="px-3 py-1 rounded-full text-xs font-medium border border-dashed border-slate-300 dark:border-slate-600 text-slate-500 hover:text-primary hover:border-primary transition-colors">
                                            + Ajouter
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Form */}
                            <div class="lg:col-span-2 flex flex-col gap-6">
                                <div class="bg-white dark:bg-[#192233] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-[#324467]">
                                    <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Informations Personnelles</h3>
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <label class="flex flex-col gap-1.5">
                                            <span class="text-xs font-bold text-slate-500 uppercase">Nom</span>
                                            <input 
                                                type="text" 
                                                value={userBuffer.nom}
                                                onChange={(e) => setUserBuffer({...userBuffer, nom: e.target.value})}
                                                class="w-full h-10 px-3 rounded-lg bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                            />
                                        </label>
                                        <label class="flex flex-col gap-1.5">
                                            <span class="text-xs font-bold text-slate-500 uppercase">Postnom</span>
                                            <input 
                                                type="text" 
                                                value={userBuffer.postnom}
                                                onChange={(e) => setUserBuffer({...userBuffer, postnom: e.target.value})}
                                                class="w-full h-10 px-3 rounded-lg bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                            />
                                        </label>
                                        <label class="flex flex-col gap-1.5">
                                            <span class="text-xs font-bold text-slate-500 uppercase">Prénom</span>
                                            <input 
                                                type="text" 
                                                value={userBuffer.prenom}
                                                onChange={(e) => setUserBuffer({...userBuffer, prenom: e.target.value})}
                                                class="w-full h-10 px-3 rounded-lg bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                            />
                                        </label>
                                        <label class="flex flex-col gap-1.5">
                                            <span class="text-xs font-bold text-slate-500 uppercase">Rôle / Fonction</span>
                                            <input 
                                                type="text" 
                                                value={userBuffer.role}
                                                onChange={(e) => setUserBuffer({...userBuffer, role: e.target.value})}
                                                class="w-full h-10 px-3 rounded-lg bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                            />
                                        </label>
                                        <label class="flex flex-col gap-1.5 md:col-span-2">
                                            <span class="text-xs font-bold text-slate-500 uppercase">Email Professionnel</span>
                                            <input 
                                                type="email" 
                                                value={userBuffer.email}
                                                onChange={(e) => setUserBuffer({...userBuffer, email: e.target.value})}
                                                class="w-full h-10 px-3 rounded-lg bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                            />
                                        </label>
                                        <label class="flex flex-col gap-1.5 md:col-span-2">
                                            <span class="text-xs font-bold text-slate-500 uppercase">Bio</span>
                                            <textarea 
                                                value={userBuffer.bio}
                                                onChange={(e) => setUserBuffer({...userBuffer, bio: e.target.value})}
                                                rows={3}
                                                class="w-full p-3 rounded-lg bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                                            ></textarea>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- APPEARANCE TAB --- */}
                    {activeTab === 'appearance' && (
                        <div class="flex flex-col gap-6 max-w-2xl mx-auto">
                            {/* Theme Selection */}
                            <div class="bg-white dark:bg-[#192233] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-[#324467]">
                                <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                    <span class="material-symbols-outlined text-primary">palette</span>
                                    Thème de l'interface
                                </h3>
                                <div class="grid grid-cols-2 gap-4">
                                    <button 
                                        onClick={() => handleThemeToggle('light')}
                                        class={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${theme === 'light' ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-[#324467] hover:border-gray-300'}`}
                                    >
                                        <div class="w-full h-24 bg-[#f6f6f8] rounded-lg border border-gray-200 relative overflow-hidden">
                                            <div class="absolute top-0 left-0 w-full h-4 bg-white border-b border-gray-200"></div>
                                            <div class="absolute top-6 left-2 w-16 h-12 bg-white rounded border border-gray-200 shadow-sm"></div>
                                        </div>
                                        <span class={`font-bold ${theme === 'light' ? 'text-primary' : 'text-slate-600 dark:text-slate-400'}`}>Mode Clair</span>
                                    </button>
                                    <button 
                                        onClick={() => handleThemeToggle('dark')}
                                        class={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${theme === 'dark' ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-[#324467] hover:border-gray-300'}`}
                                    >
                                        <div class="w-full h-24 bg-[#111722] rounded-lg border border-[#324467] relative overflow-hidden">
                                            <div class="absolute top-0 left-0 w-full h-4 bg-[#192233] border-b border-[#324467]"></div>
                                            <div class="absolute top-6 left-2 w-16 h-12 bg-[#192233] rounded border border-[#324467] shadow-sm"></div>
                                        </div>
                                        <span class={`font-bold ${theme === 'dark' ? 'text-primary' : 'text-slate-600 dark:text-slate-400'}`}>Mode Sombre</span>
                                    </button>
                                </div>
                            </div>

                            {/* Typography */}
                            <div class="bg-white dark:bg-[#192233] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-[#324467]">
                                <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                    <span class="material-symbols-outlined text-primary">text_fields</span>
                                    Police et Grandeurs
                                </h3>
                                
                                <div class="flex flex-col gap-6">
                                    {/* Font Size */}
                                    <div class="flex flex-col gap-3">
                                        <span class="text-sm font-semibold text-slate-600 dark:text-slate-300">Taille du texte</span>
                                        <div class="flex items-center gap-4 bg-gray-50 dark:bg-[#111722] p-2 rounded-lg border border-gray-200 dark:border-[#324467]">
                                            <button 
                                                onClick={() => setFontSize('small')} 
                                                class={`flex-1 py-2 rounded font-medium text-xs transition-colors ${fontSize === 'small' ? 'bg-white dark:bg-[#192233] shadow-sm text-primary' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                                            >
                                                Petit (A)
                                            </button>
                                            <button 
                                                onClick={() => setFontSize('medium')} 
                                                class={`flex-1 py-2 rounded font-medium text-sm transition-colors ${fontSize === 'medium' ? 'bg-white dark:bg-[#192233] shadow-sm text-primary' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                                            >
                                                Moyen (A)
                                            </button>
                                            <button 
                                                onClick={() => setFontSize('large')} 
                                                class={`flex-1 py-2 rounded font-medium text-base transition-colors ${fontSize === 'large' ? 'bg-white dark:bg-[#192233] shadow-sm text-primary' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                                            >
                                                Grand (A)
                                            </button>
                                        </div>
                                    </div>

                                    {/* Font Family */}
                                    <div class="flex flex-col gap-3">
                                        <span class="text-sm font-semibold text-slate-600 dark:text-slate-300">Style de Police</span>
                                        <div class="grid grid-cols-3 gap-3">
                                            <button 
                                                onClick={() => setFontFamily('inter')}
                                                class={`p-3 border rounded-lg text-sm text-center transition-all font-display ${fontFamily === 'inter' ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 dark:border-[#324467] text-slate-600 dark:text-slate-300'}`}
                                            >
                                                Moderne (Inter)
                                            </button>
                                            <button 
                                                onClick={() => setFontFamily('serif')}
                                                class={`p-3 border rounded-lg text-sm text-center transition-all font-newsreader ${fontFamily === 'serif' ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 dark:border-[#324467] text-slate-600 dark:text-slate-300'}`}
                                            >
                                                Classique (Serif)
                                            </button>
                                            <button 
                                                onClick={() => setFontFamily('mono')}
                                                class={`p-3 border rounded-lg text-sm text-center transition-all font-mono ${fontFamily === 'mono' ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 dark:border-[#324467] text-slate-600 dark:text-slate-300'}`}
                                            >
                                                Technique (Mono)
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Language */}
                            <div class="bg-white dark:bg-[#192233] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-[#324467]">
                                <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                    <span class="material-symbols-outlined text-primary">language</span>
                                    Langue de l'interface
                                </h3>
                                <div class="flex flex-col gap-3">
                                    <label class="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-[#324467] cursor-pointer hover:bg-gray-50 dark:hover:bg-[#111722] transition-colors">
                                        <div class="flex items-center gap-3">
                                            <span class="text-2xl">🇫🇷</span>
                                            <span class="font-medium text-slate-900 dark:text-white">Français</span>
                                        </div>
                                        <div class="relative flex items-center">
                                            <input 
                                                type="radio" 
                                                name="lang" 
                                                checked={language === 'fr'} 
                                                onChange={() => setLanguage('fr')}
                                                class="size-5 text-primary focus:ring-primary"
                                            />
                                        </div>
                                    </label>
                                    <label class="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-[#324467] cursor-pointer hover:bg-gray-50 dark:hover:bg-[#111722] transition-colors">
                                        <div class="flex items-center gap-3">
                                            <span class="text-2xl">🇺🇸</span>
                                            <span class="font-medium text-slate-900 dark:text-white">Anglais (English)</span>
                                        </div>
                                        <div class="relative flex items-center">
                                            <input 
                                                type="radio" 
                                                name="lang" 
                                                checked={language === 'en'} 
                                                onChange={() => setLanguage('en')}
                                                class="size-5 text-primary focus:ring-primary"
                                            />
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div class="p-6 border-t border-gray-200 dark:border-[#324467] bg-white dark:bg-[#192233] flex justify-end gap-4">
                    <button 
                        onClick={onClose}
                        class="px-5 py-2.5 rounded-xl font-medium text-slate-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-[#111722] transition-colors"
                    >
                        Annuler
                    </button>
                    <button 
                        id="save-btn"
                        onClick={handleSave}
                        class="px-6 py-2.5 rounded-xl font-bold bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/20 transition-all flex items-center gap-2"
                    >
                        Enregistrer les modifications
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfileSettingsModal;