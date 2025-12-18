import React from 'react';

interface RecentActivityProps {
    searchQuery?: string;
    onViewAll?: () => void;
}

const RecentActivity: React.FC<RecentActivityProps> = ({ searchQuery = '', onViewAll }) => {
    const activities = [
        {
            id: 1,
            name: "Rapport Annuel Q3",
            type: "Réduction",
            status: "Terminé",
            statusColor: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400",
            dotColor: "bg-green-500",
            isPulse: false
        },
        {
            id: 2,
            name: "Email Marketing - Campagne Hiver",
            type: "Ton (Formel)",
            status: "En cours",
            statusColor: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400",
            dotColor: "bg-blue-500",
            isPulse: true
        },
        {
            id: 3,
            name: "Note de Service #402",
            type: "Correction",
            status: "Brouillon",
            statusColor: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
            dotColor: "",
            isPulse: false
        }
    ];

    const filteredActivities = activities.filter(activity => 
        activity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.type.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div id="activity-section" class="flex flex-col gap-4">
            <div class="flex items-center justify-between">
                <h2 class="text-xl font-bold text-slate-900 dark:text-white">Activités Récentes</h2>
                <a onClick={onViewAll} class="text-sm font-medium text-primary hover:text-primary-hover cursor-pointer">Voir tout</a>
            </div>
            <div class="bg-white dark:bg-card-dark rounded-xl border border-gray-200 dark:border-border-dark overflow-hidden shadow-sm">
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-sm">
                        <thead class="bg-gray-50 dark:bg-[#232f48] text-slate-500 dark:text-text-secondary uppercase text-xs font-semibold">
                            <tr>
                                <th class="px-6 py-4">Nom du Projet</th>
                                <th class="px-6 py-4">Type</th>
                                <th class="px-6 py-4">Statut</th>
                                <th class="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200 dark:divide-[#324467]">
                            {filteredActivities.length > 0 ? (
                                filteredActivities.map((activity) => (
                                    <tr key={activity.id} class="hover:bg-gray-50 dark:hover:bg-[#232f48]/50 transition-colors">
                                        <td class="px-6 py-4 font-medium text-slate-900 dark:text-white">{activity.name}</td>
                                        <td class="px-6 py-4 text-slate-500 dark:text-text-secondary">{activity.type}</td>
                                        <td class="px-6 py-4">
                                            <span class={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${activity.statusColor}`}>
                                                {activity.dotColor && (
                                                    <span class={`size-1.5 rounded-full ${activity.dotColor} ${activity.isPulse ? 'animate-pulse' : ''}`}></span>
                                                )}
                                                {activity.status}
                                            </span>
                                        </td>
                                        <td class="px-6 py-4 text-right">
                                            <button class="text-slate-400 hover:text-primary dark:hover:text-white transition-colors">
                                                <span class="material-symbols-outlined text-[20px]">edit_document</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} class="px-6 py-8 text-center text-slate-500 dark:text-text-secondary">
                                        Aucun résultat trouvé pour "{searchQuery}"
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default RecentActivity;