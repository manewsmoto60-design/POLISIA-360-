
import React, { useState } from 'react';
import { GeneratedData } from '../types';

interface GeneratedResultProps {
    data: GeneratedData;
    onBack: () => void;
    onRegenerate: () => void;
}

const GeneratedResult: React.FC<GeneratedResultProps> = ({ data, onBack, onRegenerate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editableText, setEditableText] = useState(data.text);
    const [copyFeedback, setCopyFeedback] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(editableText);
            setCopyFeedback(true);
            setTimeout(() => setCopyFeedback(false), 2000);
        } catch (err) {
            console.error('Failed to copy!', err);
        }
    };

    const handlePDF = () => {
        // We use window.print() but the component styles handle the professional layout
        window.print();
    };

    const handleShare = async (platform: string) => {
        const text = encodeURIComponent(editableText);
        const title = encodeURIComponent(data.metadata.title);
        let url = '';

        switch (platform) {
            case 'twitter':
                url = `https://twitter.com/intent/tweet?text=${title}%0A%0A${text}`;
                break;
            case 'linkedin':
                url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`;
                break;
            case 'facebook':
                url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
                break;
            case 'email':
                url = `mailto:?subject=${title}&body=${text}`;
                break;
            case 'native':
                if (navigator.share) {
                    try {
                        await navigator.share({
                            title: data.metadata.title,
                            text: editableText,
                        });
                    } catch (err) {
                        console.log('Share canceled');
                    }
                    return;
                }
                break;
        }

        if (url) {
            window.open(url, '_blank', 'width=600,height=400');
        }
    };

    return (
        <div class="flex flex-col gap-6 animate-in fade-in duration-500 print:bg-white print:p-0">
            <style>{`
                @media print {
                    @page { margin: 2.5cm; }
                    body { background: white !important; color: black !important; }
                    .print-header { display: flex !important; }
                    .print-footer { display: flex !important; }
                    header, nav, .print-hidden { display: none !important; }
                }
            `}</style>

            {/* Header / Breadcrumbs - Hide in Print */}
            <div class="flex flex-wrap justify-between items-end gap-4 p-4 border-b border-gray-200 dark:border-[#232f48] print:hidden">
                <div class="flex min-w-72 flex-col gap-3">
                    <div class="flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary">description</span>
                        <p class="text-slate-900 dark:text-white tracking-light text-[32px] font-bold leading-tight">Rendu du Texte Généré</p>
                    </div>
                    <p class="text-slate-500 dark:text-[#92a4c9] text-sm font-normal leading-normal flex items-center gap-2">
                        <span class="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-semibold">{data.metadata.moduleName}</span>
                        <span>•</span>
                        <span>{data.metadata.docType}</span>
                    </p>
                </div>
                <div class="flex gap-3">
                    <button
                        onClick={handleCopy}
                        class="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-white dark:bg-[#232f48] border border-gray-200 dark:border-transparent text-slate-900 dark:text-white text-sm font-medium leading-normal hover:bg-gray-50 dark:hover:bg-[#2f3e5e] transition-colors"
                    >
                        <span class="material-symbols-outlined text-[20px] mr-2">{copyFeedback ? 'check' : 'content_copy'}</span>
                        <span class="truncate">{copyFeedback ? 'Copié !' : 'Copier'}</span>
                    </button>
                    <button
                        onClick={handlePDF}
                        class="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary text-white text-sm font-bold leading-normal hover:bg-primary-hover transition-all shadow-lg shadow-primary/20"
                    >
                        <span class="material-symbols-outlined text-[20px] mr-2">picture_as_pdf</span>
                        <span class="truncate">Exporter PDF</span>
                    </button>
                     <button
                        onClick={onBack}
                        class="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-white dark:bg-[#232f48] border border-gray-200 dark:border-transparent text-slate-900 dark:text-white text-sm font-medium leading-normal hover:bg-gray-50 dark:hover:bg-[#2f3e5e] transition-colors"
                    >
                        <span class="material-symbols-outlined text-[20px] mr-2">arrow_back</span>
                        <span class="truncate">Retour</span>
                    </button>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 print:block">
                {/* Main Content Column */}
                <div class="flex flex-col gap-6">
                    {/* Cover Image Banner - Hide in Print */}
                    <div class="w-full h-[180px] rounded-xl overflow-hidden relative group print:hidden">
                        <div class="absolute inset-0 bg-gradient-to-t from-[#111722] to-transparent z-10 opacity-60"></div>
                        <div
                            class="w-full h-full bg-center bg-no-repeat bg-cover transform group-hover:scale-105 transition-transform duration-700"
                            style={{ backgroundImage: 'url("https://picsum.photos/1200/400?blur=4")' }}
                        ></div>
                        <div class="absolute bottom-4 left-4 z-20">
                            <h3 class="text-white text-xl font-bold">{data.metadata.title || "Document Généré"}</h3>
                        </div>
                    </div>

                    {/* Print Specific Header (Only visible when printing) */}
                    <div class="hidden print-header flex-col gap-2 mb-10 pb-6 border-b-2 border-black">
                        <div class="flex justify-between items-center">
                            <div>
                                <h1 class="text-2xl font-black uppercase tracking-tighter">Polisia 360 AI</h1>
                                <p class="text-xs font-bold uppercase text-slate-600">Cabinet d'Expertise Doctorale en Droit RDC</p>
                            </div>
                            <div class="text-right">
                                <p class="text-sm font-bold">{data.metadata.date}</p>
                                <p class="text-xs text-slate-600">{data.metadata.time}</p>
                            </div>
                        </div>
                    </div>

                    {/* Document Content */}
                    <div class="bg-white dark:bg-[#1a2332] p-8 md:p-10 rounded-xl shadow-sm border border-gray-200 dark:border-[#232f48] print:border-none print:shadow-none print:p-0 print:text-black">
                        <h2 class="text-slate-900 dark:text-white tracking-tight text-[28px] font-bold leading-tight text-left mb-8 pb-4 border-b border-gray-200 dark:border-[#232f48]/50 print:text-black print:border-black/10">
                            {data.metadata.title}
                        </h2>

                        {isEditing ? (
                            <textarea
                                value={editableText}
                                onChange={(e) => setEditableText(e.target.value)}
                                class="w-full min-h-[500px] p-4 bg-gray-50 dark:bg-[#111722] border border-gray-200 dark:border-[#324467] rounded-lg text-slate-700 dark:text-white focus:ring-2 focus:ring-primary outline-none resize-y"
                            />
                        ) : (
                            <div class="space-y-6 text-slate-700 dark:text-[#d1d5db] font-newsreader text-lg leading-loose whitespace-pre-wrap print:text-black">
                               {editableText}
                            </div>
                        )}

                        <div class="mt-10 pt-6 border-t border-gray-200 dark:border-[#232f48] flex justify-between items-center text-xs text-slate-500 dark:text-[#92a4c9] print:hidden">
                            <span>Généré par Polisia 360 AI • Cabinet Doctoral RDC</span>
                            <span>REF: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                        </div>
                    </div>

                    {/* Print Specific Footer */}
                    <div class="hidden print-footer flex-col mt-20 pt-8 border-t border-black/10 text-center">
                        <p class="text-[10px] text-slate-500">Document généré par Polisia 360 - Intelligence Artificielle Experte en Droit Congolais.</p>
                        <p class="text-[10px] font-bold text-slate-400 mt-1">L'expertise fournie est à titre indicatif et ne remplace pas l'avis d'un conseil juridique assermenté.</p>
                    </div>
                </div>

                {/* Right Sidebar - Hide in Print */}
                <div class="flex flex-col gap-6 print:hidden">
                    <div class="bg-white dark:bg-[#1a2332] rounded-xl p-5 border border-gray-200 dark:border-[#232f48] sticky top-6">
                        <h3 class="text-slate-900 dark:text-white text-lg font-bold mb-4 flex items-center gap-2">
                            <span class="material-symbols-outlined text-primary">info</span>
                            Détails de Génération
                        </h3>
                        <div class="flex flex-col gap-y-4">
                            <div class="flex justify-between items-center py-2 border-b border-gray-200 dark:border-[#232f48]/50">
                                <p class="text-slate-500 dark:text-[#92a4c9] text-sm font-normal">Date</p>
                                <p class="text-slate-900 dark:text-white text-sm font-medium text-right">{data.metadata.date}</p>
                            </div>
                             <div class="flex justify-between items-center py-2 border-b border-gray-200 dark:border-[#232f48]/50">
                                <p class="text-slate-500 dark:text-[#92a4c9] text-sm font-normal">Heure</p>
                                <p class="text-slate-900 dark:text-white text-sm font-medium text-right">{data.metadata.time}</p>
                            </div>
                            <div class="flex justify-between items-center py-2 border-b border-gray-200 dark:border-[#232f48]/50">
                                <p class="text-slate-500 dark:text-[#92a4c9] text-sm font-normal">Mots (Source)</p>
                                <p class="text-slate-900 dark:text-white text-sm font-medium text-right">{data.metadata.wordCountSource}</p>
                            </div>
                            <div class="flex justify-between items-center py-2 border-b border-gray-200 dark:border-[#232f48]/50">
                                <p class="text-slate-500 dark:text-[#92a4c9] text-sm font-normal">Mots (Final)</p>
                                <p class="text-primary font-bold text-sm text-right">{editableText.trim().split(/\s+/).length}</p>
                            </div>
                             <div class="flex justify-between items-center py-2">
                                <p class="text-slate-500 dark:text-[#92a4c9] text-sm font-normal">Temps</p>
                                <p class="text-slate-900 dark:text-white text-sm font-medium text-right flex items-center gap-1">
                                    <span class="material-symbols-outlined text-[16px]">timer</span> {data.metadata.timeTaken}
                                </p>
                            </div>
                        </div>

                        <div class="mt-6 pt-4 border-t border-gray-200 dark:border-[#232f48]">
                            <button
                                onClick={onRegenerate}
                                class="w-full flex cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-[#232f48] hover:bg-[#2d3b55] text-white text-sm font-bold transition-colors mb-3"
                            >
                                <span class="material-symbols-outlined text-[18px] mr-2">refresh</span>
                                Régénérer
                            </button>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                class={`w-full flex cursor-pointer items-center justify-center rounded-lg h-10 px-4 border text-sm font-bold transition-colors ${isEditing ? 'border-green-500 text-green-500 hover:bg-green-500/10' : 'border-primary text-primary hover:bg-primary/10'}`}
                            >
                                <span class="material-symbols-outlined text-[18px] mr-2">{isEditing ? 'check' : 'edit'}</span>
                                {isEditing ? 'Terminer l\'édition' : 'Éditer manuellement'}
                            </button>
                        </div>

                        {/* Social Share Buttons */}
                        <div class="mt-6 pt-4 border-t border-gray-200 dark:border-[#232f48]">
                            <h4 class="text-slate-900 dark:text-white text-sm font-bold mb-3">Partager</h4>
                            <div class="flex gap-2 justify-between">
                                <button onClick={() => handleShare('linkedin')} class="flex-1 h-9 flex items-center justify-center rounded-lg border border-gray-200 dark:border-[#2f3e5e] bg-white dark:bg-[#232f48] hover:border-[#0a66c2] hover:text-[#0a66c2] text-slate-500 dark:text-[#92a4c9] transition-colors" title="LinkedIn">
                                    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"></path></svg>
                                </button>
                                <button onClick={() => handleShare('twitter')} class="flex-1 h-9 flex items-center justify-center rounded-lg border border-gray-200 dark:border-[#2f3e5e] bg-white dark:bg-[#232f48] hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white text-slate-500 dark:text-[#92a4c9] transition-colors" title="Twitter">
                                    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                                </button>
                                <button onClick={() => handleShare('facebook')} class="flex-1 h-9 flex items-center justify-center rounded-lg border border-gray-200 dark:border-[#2f3e5e] bg-white dark:bg-[#232f48] hover:border-[#1877f2] hover:text-[#1877f2] text-slate-500 dark:text-[#92a4c9] transition-colors" title="Facebook">
                                    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.971.956-2.971 3.594v.376h3.436l-1.091 3.667h-2.345v7.98H9.101Z"></path></svg>
                                </button>
                                <button onClick={() => handleShare('email')} class="flex-1 h-9 flex items-center justify-center rounded-lg border border-gray-200 dark:border-[#2f3e5e] bg-white dark:bg-[#232f48] hover:border-primary hover:text-primary text-slate-500 dark:text-[#92a4c9] transition-colors" title="Email">
                                    <span class="material-symbols-outlined text-[18px]">mail</span>
                                </button>
                                <button onClick={handleCopy} class="flex-1 h-9 flex items-center justify-center rounded-lg border border-gray-200 dark:border-[#2f3e5e] bg-white dark:bg-[#232f48] hover:border-green-500 hover:text-green-500 text-slate-500 dark:text-[#92a4c9] transition-colors" title="Copier le texte">
                                    <span class="material-symbols-outlined text-[18px]">{copyFeedback ? 'check' : 'content_copy'}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GeneratedResult;
