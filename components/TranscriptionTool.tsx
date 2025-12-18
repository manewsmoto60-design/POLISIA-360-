import React, { useState, useRef, useEffect } from 'react';
import { transcribeAudio } from '../services/geminiService';

interface TranscriptionToolProps {
    onBack: () => void;
}

const TranscriptionTool: React.FC<TranscriptionToolProps> = ({ onBack }) => {
    const [isTranslationEnabled, setIsTranslationEnabled] = useState(false);
    const [targetLanguage, setTargetLanguage] = useState('Français');
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [statusMessage, setStatusMessage] = useState('Traitement en cours...');
    const [resultText, setResultText] = useState('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [fileBase64, setFileBase64] = useState<string | null>(null);
    
    // Recording States
    const [isRecording, setIsRecording] = useState(false);
    const [recordingDuration, setRecordingDuration] = useState(0);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const timerIntervalRef = useRef<number | null>(null);
    
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Clean up timer on unmount
    useEffect(() => {
        return () => {
            if (timerIntervalRef.current) window.clearInterval(timerIntervalRef.current);
        };
    }, []);

    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            // Limite client pour la démo pour éviter les crashs navigateur sur gros fichiers
            if (file.size > 20 * 1024 * 1024) { 
                alert("Fichier trop volumineux pour la démo (Max 20MB).");
                return;
            }
            setSelectedFile(file);
            
            const reader = new FileReader();
            reader.onload = (e) => {
                const base64 = e.target?.result as string;
                // On retire le préfixe data URL (ex: "data:audio/mp3;base64,") pour l'API
                const base64Data = base64.split(',')[1];
                setFileBase64(base64Data);
            };
            reader.readAsDataURL(file);
        }
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                const audioFile = new File([audioBlob], "enregistrement_vocal.webm", { type: 'audio/webm' });
                
                setSelectedFile(audioFile);

                const reader = new FileReader();
                reader.readAsDataURL(audioBlob);
                reader.onloadend = () => {
                    const base64String = reader.result as string;
                    setFileBase64(base64String.split(',')[1]);
                };

                // Stop all tracks
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();
            setIsRecording(true);
            setRecordingDuration(0);
            
            timerIntervalRef.current = window.setInterval(() => {
                setRecordingDuration(prev => prev + 1);
            }, 1000);

        } catch (err) {
            console.error("Error accessing microphone:", err);
            alert("Impossible d'accéder au microphone. Veuillez vérifier vos permissions.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            if (timerIntervalRef.current) {
                window.clearInterval(timerIntervalRef.current);
                timerIntervalRef.current = null;
            }
        }
    };

    const handleTranscribe = async () => {
        if (isProcessing) return;
        
        if (!selectedFile || !fileBase64) {
            // Fallback démo si aucun fichier n'est sélectionné
            if(confirm("Aucun fichier sélectionné. Voulez-vous lancer une simulation de démonstration ?")) {
                simulateTranscription();
            }
            return;
        }

        setIsProcessing(true);
        setProgress(5); 
        setStatusMessage('Initialisation...');

        try {
            // Simulation de progression visuelle sophistiquée pendant l'attente API
            const progressInterval = setInterval(() => {
                setProgress(prev => {
                    const increment = Math.random() * 5; // Progression aléatoire pour effet naturel
                    const next = Math.min(prev + increment, 90); // Bloquer à 90% tant que l'API n'a pas répondu
                    
                    // Mise à jour des messages d'état en fonction de la progression
                    if (next > 10 && next < 30) setStatusMessage('Analyse du fichier audio...');
                    else if (next >= 30 && next < 60) setStatusMessage('Identification des locuteurs...');
                    else if (next >= 60 && next < 80) setStatusMessage('Conversion Speech-to-Text...');
                    else if (next >= 80) setStatusMessage('Finalisation du texte...');
                    
                    return next;
                });
            }, 600);

            const transcription = await transcribeAudio(
                fileBase64, 
                selectedFile.type, 
                isTranslationEnabled ? targetLanguage : undefined
            );

            clearInterval(progressInterval);
            setProgress(100);
            setStatusMessage('Terminé !');
            setResultText(transcription);
        } catch (error) {
            console.error("Transcription failed", error);
            alert("Erreur lors de la transcription via l'API.");
        } finally {
            setTimeout(() => {
                setIsProcessing(false);
                setProgress(0);
                setStatusMessage('Traitement en cours...');
            }, 800);
        }
    };

    const simulateTranscription = () => {
        setIsProcessing(true);
        setProgress(0);
        setStatusMessage('Démarrage de la simulation...');
        
        const interval = setInterval(() => {
            setProgress(prev => {
                const next = prev + Math.floor(Math.random() * 15) + 5;
                
                if (next > 20 && next < 50) setStatusMessage('Simulation : Analyse...');
                if (next >= 50 && next < 80) setStatusMessage('Simulation : Écriture...');
                
                if (next >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsProcessing(false);
                        setProgress(0);
                    }, 600);
                    setResultText(`[00:00:01] Interrogateur: Bonjour, nous commençons l'interrogatoire concernant l'incident du 14 juillet. Pouvez-vous décliner votre identité pour l'enregistrement ?

[00:00:12] Témoin: Oui, je m'appelle Martin Durand. Je réside au 45 Avenue de la République.

[00:00:18] Interrogateur: Merci Monsieur Durand. Racontez-nous ce que vous avez vu exactement vers 23h00 ce soir-là.

[00:00:25] Témoin: J'étais sur mon balcon. J'ai vu une voiture bleue arriver très vite. Elle a grillé le feu rouge. C'était une berline, je crois.

[00:00:35] Interrogateur: Avez-vous pu noter une partie de la plaque d'immatriculation ?

[00:00:40] Témoin: Non, ça allait trop vite. Mais il y avait un bruit bizarre, comme un échappement percé.`);
                    return 100;
                }
                return next;
            });
        }, 400);
    }

    return (
        <div class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-x-hidden min-h-screen flex flex-col animate-in fade-in duration-300">
            {/* Top Navigation */}
            <header class="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-border-dark px-6 py-3 bg-white dark:bg-[#111722] sticky top-0 z-50">
                <div class="flex items-center gap-4 cursor-pointer" onClick={onBack}>
                    <div class="size-8 text-primary">
                        <span class="material-symbols-outlined text-3xl">local_police</span>
                    </div>
                    <h2 class="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">Polisia</h2>
                </div>
                <div class="hidden md:flex flex-1 justify-end gap-8 items-center">
                    <nav class="flex items-center gap-6">
                        <a onClick={onBack} class="text-slate-600 dark:text-text-secondary hover:text-primary dark:hover:text-white text-sm font-medium transition-colors cursor-pointer">Accueil</a>
                        <a class="text-primary dark:text-white text-sm font-bold border-b-2 border-primary pb-0.5 cursor-pointer">Transcription</a>
                        <a class="text-slate-600 dark:text-text-secondary hover:text-primary dark:hover:text-white text-sm font-medium transition-colors cursor-pointer">Réduction</a>
                        <a class="text-slate-600 dark:text-text-secondary hover:text-primary dark:hover:text-white text-sm font-medium transition-colors cursor-pointer">Historique</a>
                    </nav>
                    <div class="h-6 w-px bg-slate-200 dark:bg-border-dark"></div>
                    <div class="flex items-center gap-4">
                        <button class="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors">
                            <span class="material-symbols-outlined text-slate-600 dark:text-text-secondary">settings</span>
                        </button>
                        <div 
                            class="bg-center bg-no-repeat bg-cover rounded-full size-10 border-2 border-slate-200 dark:border-border-dark" 
                            style={{ backgroundImage: 'url("https://picsum.photos/100/100")' }}
                        ></div>
                    </div>
                </div>
            </header>

            {/* Main Content Layout */}
            <main class="flex-1 flex flex-col w-full max-w-[1440px] mx-auto p-4 md:p-8 gap-6">
                {/* Page Header */}
                <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-200 dark:border-border-dark/50">
                    <div class="flex flex-col gap-1">
                        <h1 class="text-3xl md:text-4xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">Transcription Studio</h1>
                        <p class="text-slate-500 dark:text-text-secondary text-base">Importez, transcrivez ou enregistrez en direct pour obtenir du texte instantané.</p>
                    </div>
                    <div class="flex items-center gap-3">
                        <span class="flex items-center gap-2 px-3 py-1 rounded-full bg-polisia-yellow/10 text-polisia-yellow text-xs font-bold border border-polisia-yellow/20">
                            <span class="material-symbols-outlined text-[16px]">bolt</span>
                            IA V2.0 ACTIVE
                        </span>
                    </div>
                </div>

                {/* Dashboard Grid */}
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full grow">
                    {/* Left Panel: Configuration & Source (4 Cols) */}
                    <div class="lg:col-span-4 flex flex-col gap-6">
                        
                        {/* Source Media Card */}
                        <div class="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark p-5 flex flex-col gap-5 shadow-sm">
                            <div class="flex items-center gap-2 border-b border-slate-100 dark:border-border-dark pb-3">
                                <span class="material-symbols-outlined text-primary">add_circle</span>
                                <h3 class="text-lg font-bold text-slate-900 dark:text-white">Source du média</h3>
                            </div>
                            
                            {/* File Upload */}
                            <div>
                                <label class="text-xs font-bold text-slate-500 dark:text-text-secondary uppercase mb-2 block">Importer un fichier</label>
                                <input 
                                    type="file" 
                                    ref={fileInputRef} 
                                    onChange={handleFileSelect} 
                                    accept="audio/*,video/*" 
                                    className="hidden" 
                                />
                                <div 
                                    onClick={() => !isRecording && fileInputRef.current?.click()}
                                    class={`border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer group relative overflow-hidden ${selectedFile ? 'border-primary bg-primary/5' : 'border-slate-300 dark:border-border-dark hover:border-primary/50 bg-slate-50 dark:bg-background-dark/30'} ${isRecording ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <div class="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                                    <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                                        <span class="material-symbols-outlined text-2xl">{selectedFile ? 'check' : 'cloud_upload'}</span>
                                    </div>
                                    <div>
                                        <p class="text-sm font-bold text-slate-900 dark:text-white truncate max-w-[250px]">
                                            {selectedFile ? selectedFile.name : 'Glisser-déposer ou cliquer'}
                                        </p>
                                        <p class="text-[10px] text-slate-400">MP3, WAV, MP4 (Max 20Mo)</p>
                                    </div>
                                </div>
                            </div>

                            {/* Separator */}
                            <div class="relative flex py-0 items-center">
                                <div class="flex-grow border-t border-slate-200 dark:border-border-dark"></div>
                                <span class="flex-shrink-0 mx-3 text-slate-300 dark:text-border-dark text-[10px] font-bold uppercase">OU</span>
                                <div class="flex-grow border-t border-slate-200 dark:border-border-dark"></div>
                            </div>

                            {/* Direct Recording */}
                            <div>
                                <label class="text-xs font-bold text-slate-500 dark:text-text-secondary uppercase mb-2 block">Enregistrement Direct</label>
                                {isRecording ? (
                                    <div class="w-full flex flex-col items-center justify-center p-4 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 rounded-lg animate-in fade-in duration-200">
                                        <div class="text-2xl font-mono font-bold text-red-600 mb-2">
                                            {formatDuration(recordingDuration)}
                                        </div>
                                        <div class="flex gap-1 mb-4 h-4 items-end">
                                            {[...Array(5)].map((_, i) => (
                                                <div key={i} class="w-1 bg-red-500 rounded-full animate-[pulse_1s_ease-in-out_infinite]" style={{ height: Math.random() * 16 + 4 + 'px', animationDelay: i * 0.1 + 's' }}></div>
                                            ))}
                                        </div>
                                        <button 
                                            onClick={stopRecording}
                                            class="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full text-sm font-bold shadow-lg transition-colors"
                                        >
                                            <div class="size-3 bg-white rounded-sm"></div>
                                            Arrêter l'enregistrement
                                        </button>
                                    </div>
                                ) : (
                                    <button 
                                        onClick={startRecording}
                                        class="w-full group relative flex items-center justify-between p-3 bg-white dark:bg-background-dark/30 hover:bg-red-50 dark:hover:bg-red-900/10 border border-slate-200 dark:border-border-dark hover:border-red-200 dark:hover:border-red-900/30 rounded-lg transition-all"
                                    >
                                        <div class="flex items-center gap-3">
                                            <div class="size-10 rounded-full bg-red-100 dark:bg-red-900/20 text-polisia-red flex items-center justify-center group-hover:scale-105 group-hover:bg-polisia-red group-hover:text-white transition-all duration-300 shadow-sm">
                                                <span class="material-symbols-outlined text-xl">mic</span>
                                            </div>
                                            <div class="flex flex-col items-start">
                                                <span class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-polisia-red transition-colors">Démarrer le micro</span>
                                                <span class="text-[10px] text-slate-500">Capture audio directe</span>
                                            </div>
                                        </div>
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Settings Card */}
                        <div class="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark p-6 flex flex-col gap-6 shadow-sm">
                            <div class="flex items-center gap-2 border-b border-slate-100 dark:border-border-dark pb-3">
                                <span class="material-symbols-outlined text-text-secondary">tune</span>
                                <h3 class="text-lg font-bold text-slate-900 dark:text-white">Configuration</h3>
                            </div>
                            
                            {/* Toggles */}
                            <div class="flex flex-col gap-4">
                                {/* Direct Translation Toggle */}
                                <div class={`transition-all duration-300 rounded-xl border ${isTranslationEnabled ? 'bg-primary/5 border-primary/20 p-4' : 'border-transparent p-0'}`}>
                                    <label class="flex items-center justify-between cursor-pointer group">
                                        <div class="flex flex-col">
                                            <div class="flex items-center gap-2">
                                                <span class={`text-sm font-medium transition-colors ${isTranslationEnabled ? 'text-primary font-bold' : 'text-slate-700 dark:text-white group-hover:text-primary'}`}>Traduction Directe</span>
                                                {!isTranslationEnabled && <span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-polisia-yellow/20 text-polisia-yellow">NEW</span>}
                                            </div>
                                            <span class="text-xs text-slate-500 dark:text-text-secondary">Traduire le résultat instantanément</span>
                                        </div>
                                        <div class="relative inline-flex items-center cursor-pointer">
                                            <input 
                                                type="checkbox" 
                                                class="sr-only peer" 
                                                checked={isTranslationEnabled}
                                                onChange={(e) => setIsTranslationEnabled(e.target.checked)}
                                            />
                                            <div class="w-11 h-6 bg-slate-200 dark:bg-background-dark rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                        </div>
                                    </label>

                                    {isTranslationEnabled && (
                                        <div class="mt-3 animate-in fade-in slide-in-from-top-2 duration-200">
                                            <label class="text-xs font-bold text-primary uppercase tracking-wider mb-1.5 block">Langue Cible</label>
                                            <div class="relative">
                                                <select 
                                                    value={targetLanguage}
                                                    onChange={(e) => setTargetLanguage(e.target.value)}
                                                    class="w-full h-10 bg-white dark:bg-[#111722] border border-primary/30 rounded-lg px-3 pr-10 text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none appearance-none cursor-pointer"
                                                >
                                                    <option>Français</option>
                                                    <option>Anglais</option>
                                                    <option>Lingala</option>
                                                    <option>Kikongo</option>
                                                    <option>Tshiluba</option>
                                                    <option>Swahili</option>
                                                </select>
                                                <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-primary pointer-events-none text-xl">translate</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Main Action */}
                            <button 
                                onClick={handleTranscribe}
                                disabled={isProcessing || isRecording}
                                class="mt-2 w-full bg-primary hover:bg-blue-600 text-white h-12 rounded-lg font-bold text-base shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait"
                            >
                                {isProcessing ? (
                                    <>
                                        <span class="material-symbols-outlined animate-spin">sync</span>
                                        Traitement en cours...
                                    </>
                                ) : (
                                    <>
                                        <span class="material-symbols-outlined">transcribe</span>
                                        {selectedFile ? 'Lancer la transcription' : 'Simulation'}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Right Panel: Result & Editor (8 Cols) */}
                    <div class="lg:col-span-8 flex flex-col h-full min-h-[500px]">
                        <div class="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark flex flex-col h-full shadow-sm overflow-hidden">
                            {/* Toolbar */}
                            <div class="flex items-center justify-between p-4 border-b border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark">
                                <div class="flex items-center gap-2">
                                    <span class="text-sm font-bold text-slate-900 dark:text-white mr-2">Résultat</span>
                                    <div class="h-4 w-px bg-slate-300 dark:bg-border-dark mx-2"></div>
                                    <div class="flex items-center bg-white dark:bg-surface-dark rounded-lg border border-slate-200 dark:border-border-dark p-0.5">
                                        <button class="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-background-dark text-slate-500 dark:text-text-secondary transition-colors" title="Bold">
                                            <span class="material-symbols-outlined text-[18px]">format_bold</span>
                                        </button>
                                        <button class="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-background-dark text-slate-500 dark:text-text-secondary transition-colors" title="Italic">
                                            <span class="material-symbols-outlined text-[18px]">format_italic</span>
                                        </button>
                                    </div>
                                </div>
                                {/* Actions */}
                                <div class="flex items-center gap-3">
                                    <button 
                                        onClick={() => navigator.clipboard.writeText(resultText)}
                                        class="flex items-center gap-1.5 text-slate-500 dark:text-text-secondary hover:text-primary text-xs font-bold transition-colors"
                                    >
                                        <span class="material-symbols-outlined text-[18px]">content_copy</span>
                                        Copier
                                    </button>
                                </div>
                            </div>
                            
                            {/* Editor Content (Text Area) */}
                            <div class="flex-1 relative bg-white dark:bg-surface-dark">
                                {/* Progress Overlay */}
                                {isProcessing && (
                                    <div class="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/90 dark:bg-surface-dark/90 backdrop-blur-sm animate-in fade-in duration-200">
                                        <div class="w-72 flex flex-col gap-3 p-6 rounded-2xl bg-white dark:bg-[#1a2333] shadow-2xl border border-slate-200 dark:border-[#324467]">
                                            <div class="flex justify-between items-center text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                                                <span>{statusMessage}</span>
                                                <span class="text-primary">{Math.round(progress)}%</span>
                                            </div>
                                            <div class="w-full bg-slate-100 dark:bg-[#111722] rounded-full h-3 overflow-hidden border border-slate-200 dark:border-[#324467]">
                                                <div 
                                                    class="bg-gradient-to-r from-primary to-blue-400 h-full rounded-full transition-all duration-300 ease-out relative overflow-hidden" 
                                                    style={{ width: `${progress}%` }}
                                                >
                                                    <div class="absolute inset-0 bg-white/30 animate-[shimmer_2s_infinite] w-full h-full transform -skew-x-12"></div>
                                                </div>
                                            </div>
                                            <p class="text-[10px] text-center text-slate-400 dark:text-slate-500 mt-1">
                                                L'IA Polisia traite votre fichier. Veuillez patienter...
                                            </p>
                                        </div>
                                    </div>
                                )}
                                
                                {/* Actual Text Content */}
                                <textarea 
                                    class="w-full h-full p-6 bg-transparent border-none resize-none focus:ring-0 text-base leading-relaxed text-slate-700 dark:text-slate-300 font-body outline-none" 
                                    placeholder="La transcription apparaîtra ici après le traitement..."
                                    value={resultText}
                                    onChange={(e) => setResultText(e.target.value)}
                                ></textarea>
                            </div>
                            
                            {/* Footer Info */}
                            <div class="px-4 py-2 border-t border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark flex justify-between items-center text-xs text-slate-500 dark:text-text-secondary">
                                <div class="flex gap-4">
                                    <span>Mots: <span class="font-bold text-slate-700 dark:text-white">{resultText.split(/\s+/).filter(w => w).length}</span></span>
                                    <span>Caractères: <span class="font-bold text-slate-700 dark:text-white">{resultText.length}</span></span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <span class="size-2 rounded-full bg-green-500 animate-pulse"></span>
                                    <span>Sauvegardé</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default TranscriptionTool;