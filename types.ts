
export interface Activity {
    id: string;
    name: string;
    type: string;
    status: 'Terminé' | 'En cours' | 'Brouillon';
    date: string;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
    timestamp: Date;
}

export enum GeminiModel {
    FLASH = 'gemini-2.5-flash',
}

export interface ModuleData {
    id: number;
    title: string;
    icon: string;
    description: string;
    types: string[];
    color: string;
}

export interface GeneratedData {
    text: string;
    metadata: {
        date: string;
        time: string;
        wordCountSource: number;
        wordCountFinal: number;
        moduleName: string;
        docType: string;
        timeTaken: string;
        title: string;
    }
}

export interface Project {
    id: number;
    name: string;
    type: string;
    date: string;
    status: 'Terminé' | 'En cours' | 'Brouillon' | 'Revue';
    score: number;
    icon: string;
}

export interface UserProfile {
    nom: string;
    postnom: string;
    prenom: string;
    email: string;
    role: string;
    bio: string;
}

// Added missing interfaces for Gemini services
export interface StrategicNameResult {
    name: string;
    tag: string;
    meaning: string;
    intention: string;
    isHighImpact: boolean;
}

export interface SloganResult {
    slogan: string;
    impactLevel: string;
    tone: string;
    analysis: string;
    color: string;
}

export interface QuoteResult {
    text: string;
    author: string;
    category: string;
    image?: string;
    featured?: boolean;
}

export interface LegalAnalysisResult {
    interpretation: string;
    keyPoints: string;
    linkedArticles: Array<{ title: string; content: string; type: string }>;
    jurisprudence: Array<{ date: string; title: string; court: string; summary: string }>;
}
