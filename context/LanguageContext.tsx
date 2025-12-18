
import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    // Navbar
    "nav.communication": "Communication",
    "nav.tools": "Outils Avancés",
    "nav.projects": "Mes Projets",
    "nav.chatbot": "Chatbot",
    "nav.search": "Rechercher...",
    // Hero
    "hero.badge": "Expert Docteur & Conseiller Stratégique",
    "hero.greeting": "Bonjour,",
    "hero.sub": "Votre Cabinet Virtuel Expert RDC & Kongo Central est opérationnel. Quelle stratégie déployons-nous ?",
    "hero.archives": "Archives Stratégiques",
    // Quick Actions
    "qa.title": "Actions Rapides",
    "qa.reducer.title": "Nouvelle Réduction",
    "qa.reducer.desc": "Réduisez la longueur de vos textes instantanément tout en conservant le sens clé.",
    "qa.ai.title": "IA Polisia 360",
    "qa.ai.desc": "Analysez le contexte, le ton et optimisez vos communications complexes avec l'IA.",
    "qa.start": "Commencer",
    "qa.launch": "Lancer l'analyse",
    "qa.creative.title": "Outils Créatifs",
    "qa.translate": "Traduction",
    "qa.design": "Design",
    "qa.prompts": "Prompts IA",
    // Projects
    "proj.title": "Activités Récentes",
    "proj.viewAll": "Voir tout",
    "proj.name": "Nom du Projet",
    "proj.type": "Type",
    "proj.status": "Statut",
    "proj.action": "Action",
    // Settings
    "settings.profile": "Mon Profil",
    "settings.appearance": "Apparence",
    "settings.lang": "Langue",
    "settings.logout": "Déconnexion",
    "settings.theme.dark": "Sombre",
    "settings.theme.light": "Clair"
  },
  en: {
    // Navbar
    "nav.communication": "Communication",
    "nav.tools": "Advanced Tools",
    "nav.projects": "My Projects",
    "nav.chatbot": "AI Chatbot",
    "nav.search": "Search...",
    // Hero
    "hero.badge": "Doctorate Expert & Strategic Advisor",
    "hero.greeting": "Hello,",
    "hero.sub": "Your DRC & Kongo Central Virtual Expert Cabinet is active. Which strategy shall we deploy?",
    "hero.archives": "Strategic Archives",
    // Quick Actions
    "qa.title": "Quick Actions",
    "qa.reducer.title": "New Reduction",
    "qa.reducer.desc": "Instantly shorten your texts while preserving key insights and professional tone.",
    "qa.ai.title": "Polisia 360 AI",
    "qa.ai.desc": "Analyze context, tone, and optimize complex communications with AI power.",
    "qa.start": "Get Started",
    "qa.launch": "Launch analysis",
    "qa.creative.title": "Creative Suite",
    "qa.translate": "Translation",
    "qa.design": "Visual Design",
    "qa.prompts": "AI Prompts",
    // Projects
    "proj.title": "Recent Activity",
    "proj.viewAll": "View all",
    "proj.name": "Project Name",
    "proj.type": "Type",
    "proj.status": "Status",
    "proj.action": "Action",
    // Settings
    "settings.profile": "My Profile",
    "settings.appearance": "Appearance",
    "settings.lang": "Language",
    "settings.logout": "Sign Out",
    "settings.theme.dark": "Dark",
    "settings.theme.light": "Light"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('fr');

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    // On applique aussi un changement de police global pour l'anglais
    if (lang === 'en') {
      document.body.style.fontFamily = "'Inter', sans-serif";
    } else {
      document.body.style.fontFamily = "'Plus Jakarta Sans', sans-serif";
    }
  };

  const t = (key: string) => {
    return (translations[language] as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
