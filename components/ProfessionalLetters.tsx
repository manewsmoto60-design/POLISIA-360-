import React, { useState } from 'react';
import { generateText } from '../services/geminiService';

interface ProfessionalLettersProps {
    onBack: () => void;
}

const ProfessionalLetters: React.FC<ProfessionalLettersProps> = ({ onBack }) => {
    const [letterType, setLetterType] = useState('Demande d\'emploi (Candidature)');
    const [context, setContext] = useState('');
    const [generatedLetter, setGeneratedLetter] = useState<string[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = async () => {
        if (!context) return;
        setIsGenerating(true);

        const prompt = `
            Agis comme un expert en rédaction administrative et professionnelle.
            Rédige une lettre de type : "${letterType}".
            
            Voici le contexte et les détails à inclure :
            ${context}
            
            Format attendu :
            - Ne pas inclure l'en-tête (Nom, Adresse, Date) dans le corps du texte généré, car ils sont gérés par l'interface.
            - Commence directement par la formule d'appel (Madame, Monsieur,).
            - Rédige le corps de la lettre en 3-4 paragraphes clairs et persuasifs.
            - Termine par une formule de politesse formelle.
            - Ne signe pas (géré par l'interface).
            
            Ton : Professionnel, Courtois, Efficace.
        `;

        const result = await generateText(prompt);
        // Split by paragraphs to display cleanly
        const paragraphs = result.split('\n').filter(p => p.trim() !== '');
        setGeneratedLetter(paragraphs);
        setIsGenerating(false);
    };

    return (
        <div class="bg-pl-background-light dark:bg-pl-background-dark text-pl-text-main dark:text-slate-100 transition-colors duration-300 min-h-screen flex flex-col font-public animate-in fade-in duration-300">
            {/* Navbar */}
            <header class="sticky top-0 z-50 w-full border-b border-pl-border-light dark:border-pl-border-dark bg-pl-surface-light/90 dark:bg-pl-surface-dark/90 backdrop-blur-md">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex h-16 items-center justify-between">
                        {/* Logo */}
                        <div class="flex items-center gap-3 cursor-pointer" onClick={onBack}>
                            <div class="flex items-center justify-center size-8 rounded bg-pl-primary/10 text-pl-primary">
                                <span class="material-symbols-outlined text-2xl">description</span>
                            </div>
                            <span class="text-xl font-bold tracking-tight text-pl-text-main dark:text-white">Polisia</span>
                        </div>
                        {/* Navigation Desktop */}
                        <nav class="hidden md:flex items-center gap-8">
                            <a onClick={onBack} class="text-sm font-medium text-pl-text-light dark:text-slate-400 hover:text-pl-primary dark:hover:text-pl-primary transition-colors cursor-pointer">Accueil</a>
                            <a onClick={onBack} class="text-sm font-medium text-pl-text-light dark:text-slate-400 hover:text-pl-primary dark:hover:text-pl-primary transition-colors cursor-pointer">Outils</a>
                            <a class="text-sm font-bold text-pl-primary relative cursor-pointer">
                                Lettres
                                <span class="absolute -bottom-[22px] left-0 w-full h-[2px] bg-pl-primary rounded-t-full"></span>
                            </a>
                        </nav>
                        {/* Actions */}
                        <div class="flex items-center gap-4">
                            <button aria-label="Toggle theme" class="p-2 text-pl-text-light dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                                <span class="material-symbols-outlined text-xl">dark_mode</span>
                            </button>
                            <div class="size-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border border-slate-300 dark:border-slate-600">
                                <img alt="User Avatar" class="w-full h-full object-cover" src="https://picsum.photos/100/100" />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main class="flex-grow flex flex-col items-center justify-start py-8 px-4 sm:px-6 lg:px-8">
                <div class="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
                    {/* Left Column: Configuration */}
                    <div class="lg:col-span-5 flex flex-col gap-6">
                        {/* Header Section */}
                        <div>
                            <h1 class="text-2xl font-bold text-pl-text-main dark:text-white mb-2">Générateur de Lettres</h1>
                            <p class="text-pl-text-light dark:text-slate-400 text-sm">Créez des correspondances professionnelles parfaitement rédigées en quelques secondes.</p>
                        </div>
                        {/* Input Card */}
                        <div class="bg-pl-surface-light dark:bg-pl-surface-dark rounded-xl border border-pl-border-light dark:border-pl-border-dark shadow-sm p-6 flex flex-col gap-6">
                            {/* Step 1 Badge */}
                            <div class="flex items-center gap-2 mb-2">
                                <span class="flex items-center justify-center size-6 rounded-full bg-pl-primary text-white text-xs font-bold">1</span>
                                <span class="text-xs font-bold text-pl-primary uppercase tracking-wider">Configuration</span>
                            </div>
                            {/* Type Selector */}
                            <div class="flex flex-col gap-2">
                                <label class="text-sm font-semibold text-pl-text-main dark:text-slate-200">Type de lettre</label>
                                <div class="relative">
                                    <select 
                                        value={letterType}
                                        onChange={(e) => setLetterType(e.target.value)}
                                        class="w-full h-12 pl-4 pr-10 bg-slate-50 dark:bg-slate-800/50 border border-pl-border-light dark:border-pl-border-dark rounded-lg text-sm focus:ring-2 focus:ring-pl-primary focus:border-pl-primary transition-shadow appearance-none cursor-pointer text-pl-text-main dark:text-slate-200 outline-none"
                                    >
                                        <option>Demande d'emploi (Candidature)</option>
                                        <option>Lettre de motivation</option>
                                        <option>Demande administrative</option>
                                        <option>Réclamation client</option>
                                        <option>Démission</option>
                                        <option>Demande de congé</option>
                                        <option>Autre...</option>
                                    </select>
                                    <span class="material-symbols-outlined absolute right-3 top-3 text-pl-text-light pointer-events-none">expand_more</span>
                                </div>
                            </div>
                            {/* Context Area */}
                            <div class="flex flex-col gap-2 flex-grow">
                                <div class="flex justify-between items-center">
                                    <label class="text-sm font-semibold text-pl-text-main dark:text-slate-200">Votre contexte (Brief)</label>
                                    <span class="text-xs text-pl-text-light bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">IA assistée</span>
                                </div>
                                <textarea 
                                    value={context}
                                    onChange={(e) => setContext(e.target.value)}
                                    class="w-full min-h-[240px] p-4 bg-slate-50 dark:bg-slate-800/50 border border-pl-border-light dark:border-pl-border-dark rounded-lg text-sm focus:ring-2 focus:ring-pl-primary focus:border-pl-primary resize-none transition-shadow text-pl-text-main dark:text-slate-200 placeholder:text-slate-400 outline-none" 
                                    placeholder={`Décrivez le contexte :
- Destinataire : DRH de l'entreprise TechCorp
- Objectif : Candidature pour le poste de Product Designer Senior
- Points clés : 5 ans d'expérience, passionné par l'UX, disponible immédiatement
- Ton : Professionnel et enthousiaste...`}
                                ></textarea>
                            </div>
                            {/* Tools Buttons */}
                            <div class="flex gap-3">
                                <button class="flex-1 flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-pl-primary border border-pl-primary/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors group">
                                    <span class="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">auto_fix_high</span>
                                    <span class="text-sm font-medium">Améliorer l'invite</span>
                                </button>
                                <button class="flex-1 flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-slate-100 dark:bg-slate-800 text-pl-text-main dark:text-slate-300 border border-pl-border-light dark:border-pl-border-dark hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                    <span class="material-symbols-outlined text-lg">upload_file</span>
                                    <span class="text-sm font-medium">Importer</span>
                                </button>
                            </div>
                            {/* Main CTA */}
                            <button 
                                onClick={handleGenerate}
                                disabled={isGenerating || !context}
                                class="w-full h-14 bg-pl-primary hover:bg-pl-primary-hover text-white rounded-lg font-bold text-base shadow-lg shadow-pl-primary/20 transition-all active:scale-[0.99] flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isGenerating ? (
                                    <>
                                        <span class="material-symbols-outlined animate-spin">sync</span>
                                        Rédaction en cours...
                                    </>
                                ) : (
                                    <>
                                        <span class="material-symbols-outlined">send</span>
                                        Générer la lettre
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                    {/* Right Column: Result */}
                    <div class="lg:col-span-7 flex flex-col h-full gap-6">
                        {/* Result Header */}
                        <div class="flex items-center justify-between h-[60px]">
                            <div>
                                <div class="flex items-center gap-2">
                                    <span class="flex items-center justify-center size-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold">2</span>
                                    <span class="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Résultat</span>
                                </div>
                                <h2 class="text-lg font-bold text-pl-text-main dark:text-white">Aperçu du document</h2>
                            </div>
                            {/* Action Bar */}
                            <div class="flex items-center gap-2">
                                <button class="p-2 text-pl-text-light hover:text-pl-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors" title="Copier">
                                    <span class="material-symbols-outlined">content_copy</span>
                                </button>
                                <div class="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>
                                <button class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-pl-text-main dark:text-white bg-white dark:bg-slate-800 border border-pl-border-light dark:border-pl-border-dark rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                                    <span class="material-symbols-outlined text-lg">translate</span>
                                    Traduire
                                </button>
                                <button class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-text-main dark:bg-pl-primary border border-transparent rounded-lg hover:opacity-90 transition-opacity shadow-sm">
                                    <span class="material-symbols-outlined text-lg">download</span>
                                    Télécharger
                                </button>
                            </div>
                        </div>
                        {/* Document Preview */}
                        <div class="flex-grow bg-slate-200 dark:bg-black/20 rounded-xl p-4 sm:p-8 overflow-y-auto border border-pl-border-light dark:border-pl-border-dark/50 relative">
                            {/* Paper Sheet */}
                            <div class="bg-white text-slate-900 max-w-[21cm] mx-auto min-h-[29.7cm] shadow-xl p-[2.5cm] rounded-sm relative selection:bg-yellow-200 selection:text-slate-900 animate-in zoom-in duration-300">
                                {/* Content Placeholders (Simulated Letter) */}
                                <div class="flex flex-col gap-6 text-[11pt] leading-relaxed font-serif">
                                    {/* Header Info */}
                                    <div class="flex justify-between mb-8">
                                        <div class="text-slate-600">
                                            <p class="font-bold text-slate-900">[Votre Nom]</p>
                                            <p>[Votre Adresse]</p>
                                            <p>[Code Postal, Ville]</p>
                                            <p>[Téléphone]</p>
                                            <p>[Email]</p>
                                        </div>
                                        <div class="text-right mt-12">
                                            <p class="font-bold text-slate-900">Destinataire</p>
                                            <p>À l'attention du Responsable</p>
                                            <p>Adresse de l'entreprise</p>
                                            <p>Code Postal, Ville</p>
                                        </div>
                                    </div>
                                    {/* Date & Object */}
                                    <div class="mb-6">
                                        <p class="text-right mb-8">Fait à [Ville], le <span class="text-slate-500">{new Date().toLocaleDateString()}</span></p>
                                        <p><span class="font-bold">Objet :</span> {letterType}</p>
                                    </div>
                                    {/* Body */}
                                    <div class="space-y-4 text-justify min-h-[200px]">
                                        {generatedLetter.length > 0 ? (
                                            generatedLetter.map((paragraph, idx) => (
                                                <p key={idx}>{paragraph}</p>
                                            ))
                                        ) : (
                                            <p class="text-slate-400 italic text-center py-10">
                                                Votre lettre générée apparaîtra ici...
                                            </p>
                                        )}
                                    </div>
                                    {/* Footer */}
                                    {generatedLetter.length > 0 && (
                                        <>
                                            {/* Signature */}
                                            <div class="mt-4">
                                                <p class="font-bold mb-4">[Votre Nom]</p>
                                                {/* Fake Signature */}
                                                <div class="text-3xl text-blue-900 opacity-80" style={{ fontFamily: '"Brush Script MT", cursive' }}>
                                                    Signature
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                                {/* Edit Overlay Button (Floating on hover over paper) */}
                                <div class="absolute top-4 right-4 opacity-0 hover:opacity-100 transition-opacity">
                                    <button class="flex items-center gap-1 px-3 py-1.5 bg-pl-primary/10 text-pl-primary text-xs font-bold rounded-full hover:bg-pl-primary/20">
                                        <span class="material-symbols-outlined text-sm">edit</span>
                                        Modifier
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            {/* Footer Simple */}
            <footer class="border-t border-pl-border-light dark:border-pl-border-dark py-6 mt-8 bg-pl-surface-light dark:bg-pl-surface-dark">
                <div class="max-w-7xl mx-auto px-4 text-center text-xs text-pl-text-light dark:text-slate-500">
                    © 2024 Polisia. Tous droits réservés. <a class="hover:underline" href="#">Confidentialité</a> • <a class="hover:underline" href="#">Conditions</a>
                </div>
            </footer>
        </div>
    );
};

export default ProfessionalLetters;