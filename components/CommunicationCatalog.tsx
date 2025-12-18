import React, { useState } from 'react';
import { ModuleData } from '../types';

const modules: ModuleData[] = [
    {
        id: 1,
        title: "Communication digitale",
        icon: "hub",
        description: "Stratégies pour le web et les réseaux sociaux.",
        color: "from-blue-500 to-cyan-500",
        types: ["Posts Facebook", "Tweets/X", "Stories Instagram", "Reels/TikTok Shorts", "Vidéos YouTube", "Newsletters digitales", "Articles de blog", "Contenus LinkedIn", "Campagnes emailing", "Notifications push d’application", "Contenus interactifs pour site web", "Infographies digitales", "Webinaires et scripts associés", "Podcasts numériques", "Transcriptions vidéo/audio", "Chatbots et réponses automatisées", "Contenus SEO", "Sondages et quiz en ligne", "Campagnes SMS", "Messages privés pour communautés ciblées", "Contenus pour apps mobiles", "Vidéos explicatives animées", "Mini-guides PDF téléchargeables", "Live streams interactifs", "Stories LinkedIn professionnelles"]
    },
    {
        id: 2,
        title: "Marketing politique",
        icon: "campaign",
        description: "Promotion et image de marque politique.",
        color: "from-red-500 to-orange-500",
        types: ["Slogans de campagne", "Affiches électorales", "Tracts et flyers", "Discours de campagne", "Messages vidéos promotionnels", "Articles sponsorisés", "Emails de mobilisation", "Newsletters de parti", "Publications sponsorisées sur réseaux sociaux", "Spots radio et TV", "Scripts pour interviews", "Présentations PowerPoint pour meetings", "Cartes postales électorales", "Textes pour storytelling politique", "Infographies sur programme", "Contenus SEO pour site de campagne", "Rapports d’analyse de sondage", "Livrets de présentation candidat", "Vidéos explicatives sur programme", "Posts interactifs (sondages, quiz)", "Webinaires de sensibilisation électorale", "Scripts pour podcasts politiques", "Contenus pour WhatsApp et Telegram", "Communiqués sur partenariats et soutiens", "Messages de rappel pour électeurs"]
    },
    {
        id: 3,
        title: "Copywriting politique",
        icon: "edit_note",
        description: "L'art de convaincre par les mots en politique.",
        color: "from-purple-500 to-pink-500",
        types: ["Titres accrocheurs pour affiches", "Slogans persuasifs", "Accroches pour réseaux sociaux", "Scripts vidéos promotionnels", "Posts sponsorisés", "Emails persuasifs", "Contenus newsletters", "Textes de discours politiques", "Textes narratifs pour storytelling", "Contenu pour infographies", "Notes pour présentations publiques", "Messages personnalisés pour électeurs", "Scripts pour événements live", "Livrets pour meetings", "Articles pour blogs institutionnels", "Contenus vidéos explicatifs", "Messages de relance électorale", "Posts interactifs (quiz, sondages)", "Contenus pour campagnes SMS", "Textes pour publicités digitales", "Messages motivants pour mobilisation", "Posts éducatifs sur programme", "Scripts podcasts politiques", "Contenus pour webinars", "Accroches pour conférences"]
    },
    {
        id: 4,
        title: "Communication de crise",
        icon: "crisis_alert",
        description: "Gestion de l'image en situation d'urgence.",
        color: "from-red-600 to-rose-700",
        types: ["Communiqués officiels", "Déclarations publiques", "Interviews médiatiques contrôlées", "Points de presse préparés", "FAQ publiques", "Notes internes pour staff", "Rapports d’incident", "Discours institutionnels", "Messages sur réseaux sociaux", "Alertes email aux parties prenantes", "Lettres aux partenaires", "Notes de synthèse pour décideurs", "Briefing médias", "Plans de communication d’urgence", "Vidéos institutionnelles", "Fiches messages clés", "Bulletins internes", "Modèles de réponses aux questions sensibles", "Rapports d’analyse post-crise", "Guides pour porte-parole", "Contenus pour sites web officiels", "Communiqués aux investisseurs", "Notes pour conférences téléphoniques", "Messages de suivi après crise", "Infographies explicatives de la situation"]
    },
    {
        id: 5,
        title: "Communication institutionnelle",
        icon: "account_balance",
        description: "Image et messages des organisations officielles.",
        color: "from-slate-500 to-slate-700",
        types: ["Rapports annuels", "Bulletins d’information", "Notes officielles", "Discours de gouverneur ou directeur", "Communiqués de presse", "Articles pour magazine interne", "Guides institutionnels", "Présentations PowerPoint", "Infographies explicatives", "Newsletters internes", "Contenus web officiels", "Plans stratégiques", "Rapports financiers", "Déclarations publiques", "Messages sur réseaux sociaux", "Témoignages de réussite institutionnelle", "Textes pour brochures", "Études de cas", "Publications scientifiques", "Scripts pour événements officiels", "Transcriptions de conférences", "Notes de service interne", "Documents de formation", "Bulletins de projets", "Vidéos institutionnelles"]
    },
    {
        id: 6,
        title: "Communication parlementaire",
        icon: "gavel",
        description: "Documents législatifs et débats.",
        color: "from-amber-600 to-yellow-600",
        types: ["Propositions de loi", "Résolutions", "Compte-rendu de séance", "Questions parlementaires", "Débats retranscrits", "Rapports parlementaires", "Discours députés/sénateurs", "Communiqués officiels", "Notes de synthèse pour commissions", "Articles de presse parlementaire", "Analyses législatives", "Études d’impact législatif", "Rapports d’audit législatif", "Bulletins d’information parlementaire", "Présentations pour commissions", "Lettres aux citoyens", "Dossiers législatifs", "Avis juridiques internes", "Messages réseaux sociaux officiels", "Notes de service pour staff", "Témoignages et enquêtes publiques", "Guides et manuels pour commissions", "Rapports statistiques des votes", "Articles d’opinion législatifs", "Communiqués de résultats électoraux"]
    },
    {
        id: 7,
        title: "Communication électorale",
        icon: "how_to_vote",
        description: "Outils pour gagner des élections.",
        color: "from-green-500 to-emerald-600",
        types: ["Affiches électorales", "Tracts et flyers", "Discours de campagne", "Slogans", "Programmes électoraux", "Articles sponsorisés", "Spots TV et radio", "Posts sur réseaux sociaux", "Emails de mobilisation", "Newsletters de campagne", "Cartes postales électorales", "Livrets de présentation candidat", "Vidéos explicatives sur programme", "Infographies électorales", "Contenus SEO pour site de campagne", "Posts interactifs pour électeurs", "Webinaires de sensibilisation", "Podcasts électoraux", "Scripts pour événements live", "Messages WhatsApp ciblés", "Messages Telegram ciblés", "Communiqués sur soutiens et partenariats", "Slogans pour affichage digital", "Posts de rappel pour élections", "Messages de motivation à voter"]
    },
    {
        id: 8,
        title: "Veille stratégique",
        icon: "radar",
        description: "Monitoring, analyse et intelligence.",
        color: "from-indigo-500 to-violet-600",
        types: ["Rapports de veille digitale", "Analyses de tendances politiques", "Bulletins d’information concurrentielle", "Études de marché politique", "Notes stratégiques internes", "Rapports d’opinion publique", "Analyses de réseaux sociaux", "Synthèses des discours adverses", "Rapports sur médias traditionnels", "Fiches de suivi thématique", "Alertes e-mail sur événements", "Rapports de sondages", "Cartographies de stakeholders", "Rapports sur campagnes concurrentes", "Textes de recommandations stratégiques", "Rapports SWOT", "Analyses de hashtags et mots-clés", "Rapports d’influence digitale", "Bulletins internes de veille", "Rapports d’impact des contenus", "Notes sur tendances sociales et politiques", "Graphiques et infographies d’analyse", "Rapports de performance médias", "Synthèses pour comité stratégique", "Présentations PowerPoint de résultats"]
    },
    {
        id: 9,
        title: "Communication Exécutif",
        icon: "admin_panel_settings",
        description: "Gouverneur, Maires et exécutifs locaux.",
        color: "from-teal-600 to-teal-800",
        types: ["Discours officiels du gouverneur", "Communiqués de presse institutionnels", "Messages vidéo pour citoyens", "Rapports annuels de gouvernance", "Notes internes pour administration", "Lettres aux citoyens ou partenaires", "Plans de développement local", "Bulletins d’information locale", "Articles pour magazines institutionnels", "Newsletters de la gouvernance", "Présentations PowerPoint pour réunions publiques", "Messages sur réseaux sociaux officiels", "Infographies sur réalisations", "Discours inauguraux", "Vidéos explicatives sur projets", "Transcriptions d’interviews du gouverneur", "Notes de synthèse pour ministres et conseillers", "Dossiers de suivi de projets", "Articles de sensibilisation communautaire", "Guides pour communication interne", "Fiches messages clés", "Communiqués lors d’événements locaux", "Rapports financiers de projets", "Publications scientifiques ou techniques locales", "Textes pour conférences publiques"]
    },
    {
        id: 10,
        title: "Lobbying & Influence",
        icon: "handshake",
        description: "Influence auprès des décideurs.",
        color: "from-gray-700 to-gray-900",
        types: ["Notes stratégiques pour lobbyistes", "Rapports d’analyse législative", "Dossiers de recommandations politiques", "Lettres aux décideurs", "Présentations PowerPoint pour meetings", "Articles de presse ciblés", "Posts réseaux sociaux orientés influence", "Bulletins d’information spécialisés", "Infographies d’argumentation", "Scripts pour webinars et conférences", "Messages personnalisés pour stakeholders", "Contenus pour newsletters ciblées", "Études d’impact de propositions", "Rapports de veille concurrentielle", "Dossiers de suivi législatif", "Notes de lobbying interne", "Synthèses d’opinion publique", "Messages audio pour décideurs", "Textes pour podcasts stratégiques", "Rapports de performance lobbying", "Documents d’argumentaire juridique", "Présentations pour panels et tables rondes", "Contenus pour sites spécialisés", "Fiches synthèse de positions politiques", "Rapports de recommandations finales"]
    },
    {
        id: 11,
        title: "Campagne Digitale",
        icon: "touch_app",
        description: "Mobilisation électorale sur le web.",
        color: "from-blue-400 to-indigo-500",
        types: ["Posts Facebook sponsorisés", "Tweets/X ciblés", "Stories Instagram interactives", "Reels TikTok promotionnels", "Vidéos YouTube shorts", "Articles SEO sur programme électoral", "Newsletters électroniques", "Emails de mobilisation", "Infographies digitales", "Mini-guides PDF téléchargeables", "Contenus interactifs pour site de campagne", "Chatbots de réponse citoyenne", "Webinaires de sensibilisation", "Scripts podcasts politiques", "Messages WhatsApp ciblés", "Messages Telegram ciblés", "Publications LinkedIn sponsorisées", "Vidéos explicatives animées", "Live streams interactifs", "Quiz et sondages en ligne", "Stories LinkedIn professionnelles", "Transcriptions vidéo/audio", "Contenus pour applications mobiles", "Alertes notifications push", "Posts interactifs (vote, commentaires)"]
    },
    {
        id: 12,
        title: "Crise Digitale",
        icon: "warning",
        description: "Gestion de crise sur les réseaux.",
        color: "from-red-700 to-pink-700",
        types: ["Communiqués en ligne", "Posts officiels sur réseaux sociaux", "Messages vidéo explicatifs", "FAQ interactives sur site web", "Bulletins internes numériques", "Notes de synthèse pour staff", "Alertes par emails", "Chatbots pour réponses immédiates", "Infographies de situation", "Transcriptions des conférences de presse", "Scripts vidéos pour plateformes sociales", "Messages sur blogs officiels", "Notifications push d’urgence", "Messages LinkedIn institutionnels", "Tweets/X officiels", "Rapports d’analyse post-crise", "Guides pour porte-parole", "Messages vidéo pour partenaires", "Dossiers PDF explicatifs", "Alertes SMS aux parties prenantes", "Présentations PowerPoint de crise", "Fiches messages clés", "Communiqués aux investisseurs", "Textes pour conférences téléphoniques", "Contenus interactifs de suivi"]
    },
    {
        id: 13,
        title: "Com. Interne",
        icon: "groups",
        description: "Cohésion et information des équipes.",
        color: "from-emerald-400 to-teal-500",
        types: ["Notes de service", "Bulletins internes", "Emails officiels", "Newsletters internes", "Présentations PowerPoint", "Guides pratiques pour employés", "Rapports annuels internes", "Vidéos explicatives", "Documents de formation", "Transcriptions de réunions", "Infographies internes", "Scripts pour événements institutionnels", "Messages officiels du directeur", "Fiches pratiques pour collaborateurs", "Rapports de performance interne", "Plans stratégiques internes", "Textes pour comité de direction", "Notes de suivi de projets", "Dossiers de réunions", "Bulletins de programmes internes", "Rapports de conformité", "Publications internes sur intranet", "Guides de communication interne", "Modèles de lettres internes", "Rapports statistiques et bilans"]
    },
    {
        id: 14,
        title: "Relations Presse",
        icon: "mic",
        description: "Interaction avec les médias.",
        color: "from-cyan-600 to-blue-700",
        types: ["Communiqués de presse", "Articles pour journaux", "Interviews médias", "Tribunes libres", "Chroniques d’opinion", "Podcasts médiatiques", "Newsletters presse", "Messages sur réseaux sociaux", "Contenus SEO pour site institutionnel", "Vidéos pour chaînes locales", "Infographies pour médias", "Dossiers de presse PDF", "Bulletins d’information presse", "Scripts pour interviews", "Discours retranscrits", "Articles sponsorisés", "Notes de synthèse pour journalistes", "Transcriptions vidéo/audio", "Présentations PowerPoint pour conférences", "Messages LinkedIn officiels", "Webinaires pour médias", "Alerts e-mails pour journalistes", "Articles d’analyse et opinion", "Textes explicatifs pour reportages", "Publications interactives (sondages, quiz)"]
    },
    {
        id: 15,
        title: "Réseaux Sociaux",
        icon: "share",
        description: "Community management global.",
        color: "from-pink-500 to-rose-500",
        types: ["Posts Facebook", "Tweets/X", "Stories Instagram", "Reels TikTok", "Vidéos YouTube", "Infographies", "Newsletters digitales", "Contenus LinkedIn", "Mini-guides PDF", "Chatbots interactifs", "Posts interactifs avec sondages", "Lives Facebook/Instagram", "Messages WhatsApp ciblés", "Contenus Telegram", "Publications sponsorisées", "Posts éducatifs sur programme", "Scripts vidéos", "Transcriptions podcasts", "Contenus pour apps mobiles", "Notifications push", "Alerts email ciblées", "Stories LinkedIn professionnelles", "Contenus SEO pour site officiel", "Vidéos explicatives animées", "Quiz et jeux interactifs"]
    },
    {
        id: 16,
        title: "Storytelling Politique",
        icon: "auto_stories",
        description: "Narrer pour convaincre.",
        color: "from-amber-500 to-orange-600",
        types: ["Narrations vidéos", "Scripts podcasts", "Articles de blog narratif", "Accroches pour réseaux sociaux", "Contenus vidéos explicatifs", "Infographies narratives", "Discours narratif pour meetings", "Emails storytelling", "Livrets explicatifs", "Posts sponsorisés narratifs", "Stories Instagram / Reels", "Vidéos courtes pour TikTok", "Contenus LinkedIn narratifs", "Newsletters storytelling", "Webinaires narratifs", "Transcriptions vidéo/audio", "Contenus pour applications mobiles", "Présentations PowerPoint narratives", "Publications interactives (sondages)", "Mini-guides PDF narratifs", "Bulletins narratifs internes", "Messages motivants pour électeurs", "Dossiers PDF explicatifs", "Communiqués narratifs officiels", "Posts interactifs avec storytelling"]
    },
    {
        id: 17,
        title: "Marketing Instit.",
        icon: "storefront",
        description: "Promotion des services publics.",
        color: "from-indigo-400 to-blue-500",
        types: ["Affiches institutionnelles", "Flyers explicatifs", "Articles de presse", "Communiqués officiels", "Vidéos institutionnelles", "Posts réseaux sociaux", "Infographies", "Newsletters institutionnelles", "Webinaires officiels", "Podcasts institutionnels", "Transcriptions vidéo/audio", "Présentations PowerPoint", "Bulletins internes", "Guides PDF", "Contenus interactifs web", "Publications sponsorisées", "Scripts vidéos explicatifs", "Messages LinkedIn officiels", "Plans de communication marketing", "Dossiers de presse PDF", "Posts interactifs", "Articles SEO", "Alerts emails pour partenaires", "Rapports de performance marketing", "Contenus pour applications mobiles"]
    },
    {
        id: 18,
        title: "Com. Publique",
        icon: "public",
        description: "Service au citoyen.",
        color: "from-green-600 to-teal-700",
        types: ["Discours officiels", "Communiqués presse", "Messages vidéos", "Articles pour médias", "Infographies", "Bulletins d’information", "Transcriptions d’interviews", "Rapports annuels", "Newsletters publiques", "Présentations PowerPoint", "Vidéos explicatives", "Guides PDF", "Notes de synthèse", "Publications web", "Posts réseaux sociaux officiels", "Webinaires officiels", "Fiches messages clés", "Rapports de projets", "Études de cas", "Publications scientifiques", "Bulletins de programmes", "Scripts pour événements publics", "Textes pour conférences", "Vidéos institutionnelles", "Articles d’analyse"]
    },
    {
        id: 19,
        title: "Planification Strat.",
        icon: "map",
        description: "Organisation et vision.",
        color: "from-slate-600 to-gray-700",
        types: ["Notes stratégiques internes", "Rapports de veille", "Analyses SWOT", "Bulletins d’information stratégique", "Plans d’action", "Rapports de performance", "Analyses de tendances", "Notes de synthèse pour dirigeants", "Présentations PowerPoint", "Dossiers de recommandations", "Infographies analytiques", "Textes pour réunions stratégiques", "Bulletins d’information concurrentielle", "Rapports d’impact", "Études de marché", "Graphiques et tableaux d’analyse", "Rapports de suivi", "Documents de planification", "Contenus web analytiques", "Alertes e-mail stratégiques", "Notes de lobbying interne", "Textes pour comité de pilotage", "Rapports sur stakeholders", "Fiches synthèse de positions", "Présentations finales aux décideurs"]
    },
    {
        id: 20,
        title: "Innovation & Tech",
        icon: "rocket_launch",
        description: "Communication du futur.",
        color: "from-violet-500 to-fuchsia-600",
        types: ["Posts réseaux sociaux créatifs", "Vidéos courtes innovantes", "Stories Instagram interactives", "Reels / TikTok promotionnels", "Podcasts innovants", "Contenus SEO dynamiques", "Newsletters interactives", "Chatbots et IA conversationnelle", "Infographies animées", "Contenus pour apps mobiles", "Mini-guides PDF", "Live streams interactifs", "Webinaires créatifs", "Contenus LinkedIn sponsorisés", "Contenus immersifs (VR/AR)", "Messages WhatsApp et Telegram interactifs", "Transcriptions audio/vidéo", "Posts interactifs (quiz, sondages)", "Vidéos explicatives animées", "Infographies dynamiques", "Publications sponsorisées", "Scripts pour podcasts narratifs", "Contenus interactifs site web", "Rapports sur performance digitale", "Messages de sensibilisation innovants"]
    },
];

interface CommunicationCatalogProps {
    onSelectModule: (module: ModuleData) => void;
}

const CommunicationCatalog: React.FC<CommunicationCatalogProps> = ({ onSelectModule }) => {
    return (
        <div class="flex flex-col gap-8 animate-in fade-in duration-500">
            {/* Header Section */}
            <div class="relative w-full rounded-3xl overflow-hidden bg-slate-900 shadow-2xl min-h-[300px] flex items-center justify-center text-center p-8">
                <div class="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?blur=10')] bg-cover bg-center opacity-40"></div>
                <div class="absolute inset-0 bg-gradient-to-br from-primary/80 to-purple-900/80 mix-blend-multiply"></div>
                <div class="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6">
                    <div class="inline-flex items-center justify-center p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
                        <span class="material-symbols-outlined text-white text-[32px]">library_books</span>
                    </div>
                    <h1 class="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
                        Catalogue de <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">Communication</span>
                    </h1>
                    <p class="text-blue-100 text-lg md:text-xl font-medium max-w-2xl">
                        Explorez 20 modules spécialisés et plus de 500 types de textes pour maîtriser chaque aspect de votre communication stratégique.
                    </p>
                </div>
            </div>

            {/* Grid Catalog */}
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
                {modules.map((module) => (
                    <button 
                        key={module.id} 
                        onClick={() => onSelectModule(module)}
                        class="group relative bg-white dark:bg-card-dark rounded-2xl p-6 border border-gray-100 dark:border-border-dark shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 active:scale-[0.97] cursor-pointer overflow-hidden text-left outline-none focus:ring-2 focus:ring-primary/50"
                    >
                        {/* Gradient Top Bar */}
                        <div class={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${module.color}`}></div>
                        
                        <div class="flex items-start justify-between mb-4 mt-2 pointer-events-none">
                            <div class={`size-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${module.color} text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                                <span class="material-symbols-outlined text-[28px]">{module.icon}</span>
                            </div>
                            <span class="text-xs font-bold text-slate-300 dark:text-slate-600">#{module.id.toString().padStart(2, '0')}</span>
                        </div>
                        
                        <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-primary transition-colors pointer-events-none">
                            {module.title}
                        </h3>
                        <p class="text-sm text-slate-500 dark:text-text-secondary line-clamp-2 mb-4 pointer-events-none">
                            {module.description}
                        </p>
                        
                        <div class="flex items-center gap-2 text-xs font-medium text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors pointer-events-none">
                            <span class="material-symbols-outlined text-[16px]">article</span>
                            25 types de textes
                        </div>

                        {/* Hover Effect Light */}
                        <div class="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CommunicationCatalog;