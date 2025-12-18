import React, { useState } from 'react';
import { generateText } from '../services/geminiService';

interface TextReducerModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const TextReducerModal: React.FC<TextReducerModalProps> = ({ isOpen, onClose }) => {
    const [inputText, setInputText] = useState('');
    const [result, setResult] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    const handleReduce = async () => {
        if (!inputText.trim()) return;
        setIsProcessing(true);
        
        const prompt = `
            Agis comme un expert en communication administrative.
            Réduis le texte suivant d'environ 50% tout en gardant les points clés et un ton professionnel.
            
            Texte:
            "${inputText}"
        `;

        const response = await generateText(prompt);
        setResult(response);
        setIsProcessing(false);
    };

    if (!isOpen) return null;

    return (
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div class="bg-white dark:bg-[#192233] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-gray-200 dark:border-border-dark animate-in fade-in zoom-in duration-200">
                {/* Header */}
                <div class="flex items-center justify-between p-6 border-b border-gray-100 dark:border-[#324467]">
                    <div class="flex items-center gap-3">
                         <div class="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                            <span class="material-symbols-outlined text-[24px]">cut</span>
                        </div>
                        <div>
                            <h2 class="text-xl font-bold text-slate-900 dark:text-white">Réducteur de Texte</h2>
                            <p class="text-sm text-slate-500 dark:text-text-secondary">Simplifiez vos communications complexes</p>
                        </div>
                    </div>
                    <button onClick={onClose} class="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                        <span class="material-symbols-outlined text-[24px]">close</span>
                    </button>
                </div>

                {/* Content */}
                <div class="flex-1 overflow-y-auto p-6 space-y-6">
                    <div class="space-y-2">
                        <label class="text-sm font-medium text-slate-700 dark:text-gray-300">Texte Original</label>
                        <textarea 
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Collez votre texte ici..."
                            class="w-full h-32 p-4 rounded-xl bg-gray-50 dark:bg-[#111722] border-gray-200 dark:border-[#324467] text-slate-900 dark:text-white focus:ring-primary focus:border-primary resize-none"
                        ></textarea>
                    </div>

                    {result && (
                         <div class="space-y-2">
                            <div class="flex items-center justify-between">
                                <label class="text-sm font-medium text-slate-700 dark:text-gray-300">Résultat Optimisé</label>
                                <button 
                                    onClick={() => navigator.clipboard.writeText(result)}
                                    class="text-xs text-primary hover:underline flex items-center gap-1"
                                >
                                    <span class="material-symbols-outlined text-[14px]">content_copy</span>
                                    Copier
                                </button>
                            </div>
                            <div class="w-full p-4 rounded-xl bg-green-50 dark:bg-green-500/5 border border-green-100 dark:border-green-500/20 text-slate-800 dark:text-gray-200 text-sm leading-relaxed">
                                {result}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div class="p-6 border-t border-gray-100 dark:border-[#324467] flex justify-end gap-3 bg-gray-50 dark:bg-[#111722]/50">
                    <button 
                        onClick={onClose}
                        class="px-4 py-2 rounded-lg text-slate-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#232f48] font-medium transition-colors text-sm"
                    >
                        Annuler
                    </button>
                    <button 
                        onClick={handleReduce}
                        disabled={isProcessing || !inputText}
                        class="px-5 py-2 rounded-lg bg-primary text-white hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors text-sm flex items-center gap-2"
                    >
                        {isProcessing ? (
                            <>
                                <span class="material-symbols-outlined text-[18px] animate-spin">sync</span>
                                Traitement...
                            </>
                        ) : (
                            <>
                                <span class="material-symbols-outlined text-[18px]">auto_fix_high</span>
                                Réduire le texte
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TextReducerModal;