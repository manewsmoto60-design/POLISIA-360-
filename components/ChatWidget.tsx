import React, { useState, useRef, useEffect } from 'react';
import { createChatStream } from '../services/geminiService';
import { ChatMessage } from '../types';

interface ChatWidgetProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    initialInput?: string;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ isOpen, setIsOpen, initialInput = '' }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [messages, isOpen]);

    useEffect(() => {
        if (initialInput && isOpen) {
            setInput(initialInput);
        }
    }, [initialInput, isOpen]);

    const handleSendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            text: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const aiMessageId = (Date.now() + 1).toString();
        const aiMessagePlaceholder: ChatMessage = {
            id: aiMessageId,
            role: 'model',
            text: '',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessagePlaceholder]);

        const history = messages.map(msg => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
        }));

        const stream = await createChatStream(history, userMessage.text);

        let fullText = "";
        for await (const chunk of stream) {
            fullText += chunk;
            setMessages(prev => prev.map(msg => 
                msg.id === aiMessageId ? { ...msg, text: fullText } : msg
            ));
        }
        setIsLoading(false);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const fileMessage: ChatMessage = {
                id: Date.now().toString(),
                role: 'user',
                text: `📂 Document stratégique importé : ${file.name}`,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, fileMessage]);
            setIsLoading(true);

            setTimeout(() => {
                const aiResponse: ChatMessage = {
                    id: (Date.now() + 1).toString(),
                    role: 'model',
                    text: `Expertise lancée sur le document "${file.name}". En tant que Docteur Juriste, je suis prêt à analyser sa conformité ou sa portée politique. Que souhaitez-vous prioriser ?`,
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, aiResponse]);
                setIsLoading(false);
            }, 1500);
        }
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <>
            {!isOpen && (
                <button 
                    onClick={() => setIsOpen(true)}
                    class="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-slate-900 dark:bg-primary hover:bg-primary-hover text-white pl-4 pr-5 py-3 rounded-full shadow-2xl hover:-translate-y-1 transition-all duration-300 group border border-white/10"
                >
                    <div class="size-8 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
                        <span class="material-symbols-outlined text-[20px]">psychology</span>
                    </div>
                    <div class="flex flex-col items-start">
                        <span class="text-sm font-bold leading-none uppercase tracking-tighter">Dr. Polisia</span>
                        <span class="text-[10px] font-medium text-blue-200 group-hover:text-white transition-colors">Conseiller de Cabinet</span>
                    </div>
                </button>
            )}

            <div class={`fixed bottom-8 right-8 z-50 w-96 max-w-[calc(100vw-2rem)] bg-white dark:bg-[#192233] rounded-2xl shadow-2xl border border-gray-200 dark:border-border-dark flex flex-col transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`} style={{ height: '600px', maxHeight: '80vh' }}>
                
                <div class="flex items-center justify-between p-4 border-b border-gray-100 dark:border-[#324467] bg-slate-900 dark:bg-primary rounded-t-2xl">
                    <div class="flex items-center gap-3">
                         <div class="size-9 rounded-full bg-white/20 flex items-center justify-center text-white border border-white/20">
                            <span class="material-symbols-outlined text-[22px]">gavel</span>
                        </div>
                        <div class="flex flex-col">
                            <h3 class="text-white font-bold text-sm tracking-tight">Docteur Polisia</h3>
                            <span class="text-blue-200 text-[10px] uppercase font-black flex items-center gap-1">
                                <span class="size-1.5 bg-green-400 rounded-full animate-pulse"></span>
                                Expertise Temps Réel
                            </span>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} class="text-white/70 hover:text-white transition-colors">
                        <span class="material-symbols-outlined text-[20px]">close</span>
                    </button>
                </div>

                <div class="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-[#111722] custom-scrollbar">
                    {messages.length === 0 ? (
                        <div class="flex flex-col items-center justify-center h-full text-center text-gray-400 dark:text-gray-500 p-6">
                            <div class="size-16 rounded-full bg-slate-100 dark:bg-[#1a2333] flex items-center justify-center mb-4">
                                <span class="material-symbols-outlined text-[40px] opacity-40">gavel</span>
                            </div>
                            <p class="text-sm font-medium">Bonjour. Je suis le Docteur Polisia, votre conseiller expert en stratégie et droit (RDC/Kongo Central). En quoi puis-je éclairer vos décisions aujourd'hui ?</p>
                        </div>
                    ) : (
                        messages.map(msg => (
                            <div key={msg.id} class={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div class={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                                    msg.role === 'user' 
                                        ? 'bg-primary text-white rounded-tr-sm shadow-md' 
                                        : 'bg-white dark:bg-[#192233] text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-[#324467] rounded-tl-sm shadow-sm font-newsreader text-base'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div class="p-3 bg-white dark:bg-[#192233] border-t border-gray-100 dark:border-[#324467] rounded-b-2xl">
                    <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                    <div class="flex items-center gap-2">
                        <button 
                            onClick={() => fileInputRef.current?.click()}
                            class="p-2 rounded-xl text-slate-400 hover:text-primary hover:bg-gray-100 dark:hover:bg-[#232f48] transition-colors border border-transparent hover:border-slate-200 dark:hover:border-[#324467]"
                            title="Importer un document stratégique"
                        >
                            <span class="material-symbols-outlined text-[20px]">upload_file</span>
                        </button>
                        <div class="relative flex-1 flex items-center">
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                placeholder="Consultation en cours..."
                                disabled={isLoading}
                                class="w-full bg-gray-100 dark:bg-[#111722] border-none rounded-xl py-3 pl-4 pr-12 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-1 focus:ring-primary focus:bg-white dark:focus:bg-[#0d121c] transition-all outline-none"
                            />
                            <button 
                                onClick={handleSendMessage}
                                disabled={!input.trim() || isLoading}
                                class="absolute right-2 p-1.5 rounded-lg bg-primary text-white disabled:opacity-50 hover:bg-primary-hover transition-colors shadow-lg"
                            >
                                <span class="material-symbols-outlined text-[20px]">arrow_upward</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ChatWidget;