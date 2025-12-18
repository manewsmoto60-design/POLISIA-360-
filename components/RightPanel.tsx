import React from 'react';

interface RightPanelProps {
    onManageFolders?: () => void;
}

const RightPanel: React.FC<RightPanelProps> = ({ onManageFolders }) => {
    return (
        <div class="flex flex-col gap-8">
            {/* Project Folder Shortcut */}
            <div class="bg-gradient-to-br from-[#192233] to-[#111722] rounded-xl border border-gray-200 dark:border-border-dark p-6 shadow-sm relative overflow-hidden group">
                {/* Decorative background */}
                <div class="absolute -right-10 -top-10 text-[120px] text-white/[0.03] rotate-12 select-none pointer-events-none group-hover:rotate-6 transition-transform">
                    <span class="material-symbols-outlined text-[inherit]">folder_open</span>
                </div>
                <h3 class="text-lg font-bold text-white mb-2 relative z-10">Mes Projets</h3>
                <p class="text-sm text-text-secondary mb-6 relative z-10">Accédez rapidement à vos dossiers et archives.</p>
                <div class="flex flex-col gap-2 relative z-10">
                    <a onClick={onManageFolders} class="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5 cursor-pointer">
                        <div class="flex items-center gap-3">
                            <span class="material-symbols-outlined text-yellow-500">folder</span>
                            <span class="text-sm text-gray-200">Documents Publics</span>
                        </div>
                        <span class="text-xs text-gray-500">12</span>
                    </a>
                    <a onClick={onManageFolders} class="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5 cursor-pointer">
                        <div class="flex items-center gap-3">
                            <span class="material-symbols-outlined text-blue-400">folder</span>
                            <span class="text-sm text-gray-200">Notes Internes</span>
                        </div>
                        <span class="text-xs text-gray-500">5</span>
                    </a>
                </div>
                <button 
                    onClick={onManageFolders}
                    class="w-full mt-6 py-2.5 rounded-lg border border-white/10 text-white text-sm font-medium hover:bg-white/5 transition-colors"
                >
                    Gérer les dossiers
                </button>
            </div>
        </div>
    );
};

export default RightPanel;