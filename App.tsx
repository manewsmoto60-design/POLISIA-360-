
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickActions from './components/QuickActions';
import RecentActivity from './components/RecentActivity';
import RightPanel from './components/RightPanel';
import ChatWidget from './components/ChatWidget';
import TextReducerModal from './components/TextReducerModal';
import CommunicationCatalog from './components/CommunicationCatalog';
import ModuleConfiguration from './components/ModuleConfiguration';
import GeneratedResult from './components/GeneratedResult';
import Projects from './components/Projects';
import AdvancedTools from './components/AdvancedTools';
import PolisiaDesign from './components/PolisiaDesign';
import TranslationTool from './components/TranslationTool';
import TranscriptionTool from './components/TranscriptionTool';
import EditorialStudio from './components/EditorialStudio';
import PromptGenerator from './components/PromptGenerator';
import ProfessionalLetters from './components/ProfessionalLetters';
import StrategicNames from './components/StrategicNames';
import SloganCreator from './components/SloganCreator';
import QuoteBank from './components/QuoteBank';
import LegalExpertise from './components/LegalExpertise';
import CreateProject from './components/CreateProject';
import ProfileSettingsModal from './components/ProfileSettingsModal';
import VideoStudio from './components/VideoStudio';
import WebSearchAgent from './components/WebSearchAgent';
import StrategicAssistant from './components/StrategicAssistant';
import { ModuleData, GeneratedData, Project, UserProfile } from './types';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isReducerOpen, setIsReducerOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [initialChatInput, setInitialChatInput] = useState('');
  const [currentView, setCurrentView] = useState<'dashboard' | 'catalog' | 'projects' | 'result' | 'advanced-tools' | 'polisia-design' | 'translation-tool' | 'transcription-tool' | 'editorial-studio' | 'prompt-generator' | 'professional-letters' | 'strategic-names' | 'slogan-creator' | 'quote-bank' | 'legal-expertise' | 'create-project' | 'video-studio' | 'web-search-agent' | 'strategic-assistant'>('dashboard');
  const [selectedModule, setSelectedModule] = useState<ModuleData | null>(null);
  const [generatedData, setGeneratedData] = useState<GeneratedData | null>(null);

  // Global User State
  const [userProfile, setUserProfile] = useState<UserProfile>({
      nom: 'Kabuya',
      postnom: 'Lukengu',
      prenom: 'Alex',
      email: 'alex.k@polisia.com',
      role: 'Administrateur',
      bio: 'Passionné par l\'optimisation des processus administratifs et la technologie.'
  });

  // Initial Project Data
  const [projects, setProjects] = useState<Project[]>([
        { id: 8, name: "JULES ASEKE", type: "Réduction", date: "18 déc. 2025", status: "Brouillon", score: 0, icon: "unfold_less" },
        { id: 1, name: "Compte-rendu Réunion Q3", type: "Compte-rendu", date: "24 Oct 2023", status: "Terminé", score: 60, icon: "description" },
        { id: 2, name: "Email Client Important", type: "Email", date: "24 Oct 2023", status: "Brouillon", score: 0, icon: "mail" },
        { id: 3, name: "Article de Blog Tech", type: "Article", date: "23 Oct 2023", status: "En cours", score: 35, icon: "article" },
        { id: 4, name: "Newsletter Interne", type: "Newsletter", date: "22 Oct 2023", status: "Terminé", score: 45, icon: "newspaper" },
        { id: 5, name: "Pitch Deck V2", type: "Présentation", date: "20 Oct 2023", status: "Revue", score: 50, icon: "slideshow" },
        { id: 6, name: "Rapport Annuel", type: "Rapport", date: "15 Oct 2023", status: "En cours", score: 75, icon: "analytics" },
        { id: 7, name: "Discours Inauguration", type: "Discours", date: "10 Oct 2023", status: "Terminé", score: 90, icon: "campaign" },
  ]);

  const scrollToHistory = () => {
    const element = document.getElementById('activity-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenChatWithPrompt = (prompt: string) => {
    setInitialChatInput(prompt);
    setIsChatOpen(true);
  };

  const handleOpenChat = () => {
    setInitialChatInput('');
    setIsChatOpen(true);
  };

  const handleNavigate = (view: any) => {
      setCurrentView(view);
      if (['dashboard', 'catalog', 'projects', 'advanced-tools'].includes(view)) {
          setSelectedModule(null);
          setGeneratedData(null);
      }
      if (view !== 'projects' && view !== 'dashboard') {
          setSearchQuery('');
      }
  };

  const handleModuleSelection = (module: ModuleData) => {
      setSelectedModule(module);
  };

  const handleGenerationComplete = (data: GeneratedData) => {
      setGeneratedData(data);
      setCurrentView('result');
  };

  const handleCreateProject = (newProject: Project) => {
      setProjects([newProject, ...projects]);
      handleNavigate('projects');
  };

  const handleDeleteProject = (id: number) => {
      setProjects(projects.filter(p => p.id !== id));
  };

  const renderContent = () => {
      if (currentView === 'result' && generatedData) {
          return (
              <GeneratedResult 
                data={generatedData} 
                onBack={() => {
                    setGeneratedData(null);
                    setCurrentView('catalog');
                }}
                onRegenerate={() => setGeneratedData(null)} 
              />
          );
      }

      if (selectedModule && !generatedData) {
          return (
              <ModuleConfiguration 
                module={selectedModule} 
                onBack={() => setSelectedModule(null)} 
                onGenerateComplete={handleGenerationComplete}
             />
          );
      }

      if (currentView === 'catalog') return <CommunicationCatalog onSelectModule={handleModuleSelection} />;
      if (currentView === 'projects') return <Projects searchQuery={searchQuery} onSearchChange={setSearchQuery} projects={projects} onCreateClick={() => handleNavigate('create-project')} onDeleteProject={handleDeleteProject} />;
      if (currentView === 'create-project') return <CreateProject onBack={() => handleNavigate('projects')} onCreate={handleCreateProject} />;
      if (currentView === 'advanced-tools') return <AdvancedTools onNavigate={handleNavigate} />;
      if (currentView === 'polisia-design') return <PolisiaDesign onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'translation-tool') return <TranslationTool onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'transcription-tool') return <TranscriptionTool onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'editorial-studio') return <EditorialStudio onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'prompt-generator') return <PromptGenerator onBack={() => handleNavigate('advanced-tools')} onNavigate={handleNavigate} />;
      if (currentView === 'professional-letters') return <ProfessionalLetters onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'strategic-names') return <StrategicNames onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'slogan-creator') return <SloganCreator onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'quote-bank') return <QuoteBank onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'legal-expertise') return <LegalExpertise onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'video-studio') return <VideoStudio onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'web-search-agent') return <WebSearchAgent onBack={() => handleNavigate('advanced-tools')} />;
      if (currentView === 'strategic-assistant') return <StrategicAssistant onBack={() => handleNavigate('advanced-tools')} />;

      return (
        <>
            <Hero onHistoryClick={scrollToHistory} userName={userProfile.prenom} />
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2 flex flex-col gap-8">
                    <QuickActions onOpenReducer={() => setIsReducerOpen(true)} onOpenChat={handleOpenChat} onNavigate={(view) => handleNavigate(view)} />
                    <RecentActivity searchQuery={searchQuery} onViewAll={() => handleNavigate('projects')} />
                </div>
                <div class="lg:col-span-1">
                    <RightPanel onManageFolders={() => handleNavigate('projects')} />
                </div>
            </div>
        </>
      );
  };

  const showNavbar = !['polisia-design', 'translation-tool', 'transcription-tool', 'editorial-studio', 'prompt-generator', 'professional-letters', 'strategic-names', 'slogan-creator', 'quote-bank', 'legal-expertise', 'create-project', 'video-studio', 'web-search-agent', 'strategic-assistant'].includes(currentView);

  return (
    <div class="relative flex min-h-screen w-full flex-col">
      {showNavbar && (
        <Navbar onSearch={setSearchQuery} onOpenChat={handleOpenChat} onOpenChatWithPrompt={handleOpenChatWithPrompt} onOpenReducer={() => setIsReducerOpen(true)} onNavigate={(view) => handleNavigate(view)} onOpenProfile={() => setIsProfileOpen(true)} currentView={currentView === 'result' ? 'catalog' : currentView as any} />
      )}
      <main class={`flex-1 w-full ${!showNavbar ? 'max-w-none px-0 py-0' : 'max-w-[1400px] mx-auto px-4 md:px-10 py-8'} flex flex-col gap-8`}>
        {renderContent()}
      </main>
      <ChatWidget isOpen={isChatOpen} setIsOpen={setIsChatOpen} initialInput={initialChatInput} />
      <TextReducerModal isOpen={isReducerOpen} onClose={() => setIsReducerOpen(false)} />
      <ProfileSettingsModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} currentUser={userProfile} onUpdateUser={setUserProfile} />
    </div>
  );
};

export default App;
