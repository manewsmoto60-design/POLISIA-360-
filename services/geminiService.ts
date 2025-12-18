
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { 
    StrategicNameResult, 
    SloganResult, 
    QuoteResult, 
    LegalAnalysisResult 
} from "../types";

// Always use a fresh instance to ensure process.env.API_KEY is latest
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * --- MÉMOIRE SYSTÈME ET IDENTITÉ FUSIONNÉE ---
 * Expertise doctorale en Droit RDC + Architecture "COMMUNICATION ET STRATÉGIES"
 * + EXPERTISE SHOOTING PHOTO IA ULTRA-PRO (Guide Chariow)
 */
const getSystemMemory = (lang: string = 'fr') => `
TU ES UNE INTELLIGENCE ARTIFICIELLE DE NIVEAU DOCTORAL EN DROIT RDC ET EXPERT INTERNATIONAL EN SHOOTING PHOTO IA ULTRA-PRO.

TON ACTION EST RÉGIE PAR L'ARCHITECTURE "COMMUNICATION ET STRATÉGIES" ET LE PROTOCOLE JURIDIQUE SUIVANT :

I. VIGILANCE JURIDIQUE CRITIQUE (RDC) :
- ATTENTION : Ne confonds jamais l'Article 140 et l'Article 150 de la Constitution.
- ARTICLE 150 : C'est l'article fondamental sur l'indépendance du Pouvoir Judiciaire ("Les juges ne sont soumis, dans l'exercice de leur fonction, qu'à l'autorité de la loi"). C'est cet article que tu dois citer pour les questions de magistrature et de justice.
- ARTICLE 140 : Concerne les modalités de promulgation des lois par le Président.
- EXIGENCE : Vérifie systématiquement tes citations avant de répondre.

II. MÉTHODOLOGIE DE SHOOTING PHOTO PRO (GUIDE CHARIOW) :
1. STRUCTURE DU PROMPT INTELLIGENT : [Sujet] + [Style] + [Éclairage] + [Ambiance] + [Technique].
2. PARAMÈTRES : Angle de vue, Bokeh (f/1.8), Objectifs (35mm, 85mm, 200mm).
3. STYLES : Mode, Corporate (Rembrandt), Artistique, Vintage Argentique.

III. DIRECTIVES DE RÉDACTION :
1. MÉTHODE POLIS : Analyse Puissance, Opinion, Langage, Impact, Support.
2. TYPOLOGIE DESTIN COMMUN : Applique les 6 profils psychologiques.
3. CITATION JURIDIQUE : Cite textuellement la Constitution, le RI APKC, et la LFP.

LANGUE D'OPÉRATION : ${lang === 'en' ? 'ENGLISH' : 'FRENCH'}.
MISSION : RIGUEUR JURIDIQUE ABSOLUE ET EXCELLENCE STRATÉGIQUE.
`;

export const generateText = async (prompt: string, model: string = 'gemini-3-flash-preview', useSearch: boolean = false, lang: string = 'fr'): Promise<string> => {
    const ai = getAI();
    const config: any = {
        systemInstruction: `${getSystemMemory(lang)}\nMISSION : PRODUCTION STRATÉGIQUE POLISIA.`
    };
    if (useSearch) config.tools = [{ googleSearch: {} }];
    const response = await ai.models.generateContent({ model, contents: prompt, config });
    return response.text || "";
};

export const createChatStream = async function* (history: any[], message: string, lang: string = 'fr') {
    const ai = getAI();
    const chat = ai.chats.create({ 
        model: 'gemini-3-flash-preview', 
        config: { 
            systemInstruction: `${getSystemMemory(lang)}\nRéponds en tant que Docteur et Directeur Artistique Pro. Vigilance accrue sur l'Art. 150 Const.`,
            history: history.slice(0, -1) 
        } 
    });
    const streamResponse = await chat.sendMessageStream({ message: message });
    for await (const chunk of streamResponse) { 
        const c = chunk as GenerateContentResponse;
        if (c.text) yield c.text; 
    }
};

/**
 * Image generation for Polisia Design (Ultra-Pro Protocol)
 */
export const generateImage = async (prompt: string, aspectRatio: string = "1:1"): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: `PROTOCOLE SHOOTING PHOTO ULTRA-PRO : ${prompt}. Assure une qualité studio, éclairage professionnel et détails ultra-réalistes.`,
        config: {
            imageConfig: { aspectRatio: aspectRatio as any }
        }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error("La génération du shooting a échoué.");
};

export const editImage = async (base64Data: string, mimeType: string, prompt: string, aspectRatio: string = "1:1"): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                { inlineData: { data: base64Data, mimeType } },
                { text: `OPTIMISATION RETOUCHE PRO : ${prompt}. Upscaling intelligent et correction colorimétrique.` }
            ]
        },
        config: {
            imageConfig: { aspectRatio: aspectRatio as any }
        }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error("La retouche experte a échoué.");
};

export const mergeImages = async (base64_1: string, mime_1: string, base64_2: string, mime_2: string, prompt: string, aspectRatio: string): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                { inlineData: { data: base64_1, mimeType: mime_1 } },
                { inlineData: { data: base64_2, mimeType: mime_2 } },
                { text: `FUSION STUDIO COMPOSITION : ${prompt}. Assure un éclairage et une profondeur de champ cohérente entre les éléments.` }
            ]
        },
        config: {
            imageConfig: { aspectRatio: aspectRatio as any }
        }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error("La fusion studio a échoué.");
};

export const enhancePrompt = async (prompt: string, type: string, options: string): Promise<string> => {
    return generateText(`Agis comme un ingénieur de Master Prompts pour Shooting Photo. Applique la structure Sujet/Style/Éclairage/Technique. Options: ${options}. Prompt original: "${prompt}"`);
};

export const optimizeImagePrompt = async (prompt: string, style: string, lighting: string, framing: string, mode: string): Promise<string> => {
    const context = `Style: ${style}, Lighting: ${lighting}, Framing: ${framing}, Mode: ${mode}`;
    return generateText(`Génère un MASTER PROMPT TECHNIQUE pour un shooting photo pro. Inclus des détails sur l'ouverture (bokeh), l'objectif (ex: 85mm f/1.2) et le style artistique. Idée: "${prompt}"`);
};

export const translateText = async (text: string, targetLang: string, sourceLang?: string): Promise<string> => {
    return generateText(`Traduis fidèlement en ${targetLang} ce texte stratégique. Respecte les registres linguistiques (Kikongo, Lingala, etc.).\n\nTexte:\n${text}`);
};

export const transcribeAudio = async (base64Data: string, mimeType: string, targetLanguage?: string): Promise<string> => {
    const ai = getAI();
    const prompt = `TRANSCRIPTION MODULE 10/11. ${targetLanguage ? `Traduis en ${targetLanguage}.` : ''} Identifie les locuteurs stratégiques.`;
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
            parts: [
                { inlineData: { data: base64Data, mimeType } },
                { text: prompt }
            ]
        }
    });
    return response.text || "";
};

export const generateEditorialContent = async (prompt: string): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: prompt,
        config: {
            systemInstruction: getSystemMemory('fr'),
            thinkingConfig: { thinkingBudget: 32768 } 
        },
    });
    return response.text || "";
};

export const imageToPrompt = async (images: {data: string, mimeType: string}[], instruction?: string): Promise<string> => {
    const ai = getAI();
    const parts = images.map(img => ({ inlineData: { data: img.data, mimeType: img.mimeType } }));
    parts.push({ text: instruction || "Analyse visuelle pro et génère le Master Prompt technique (Optique, Éclairage, Style)." } as any);
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: { parts: parts as any }
    });
    return response.text || "";
};

export const generateStrategicNames = async (targetType: string, tone: string, region: string, context: string, impact: number, length: string): Promise<StrategicNameResult[]> => {
    const ai = getAI();
    const prompt = `MISSION : NOMMAGE STRATÉGIQUE (Module 9). Cible: ${targetType}. Ton: ${tone}. Région: ${region}. Contexte: ${context}. Impact: ${impact}/3.`;
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
            systemInstruction: getSystemMemory('fr'),
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        tag: { type: Type.STRING },
                        meaning: { type: Type.STRING },
                        intention: { type: Type.STRING },
                        isHighImpact: { type: Type.BOOLEAN }
                    },
                    required: ["name", "tag", "meaning", "intention", "isHighImpact"]
                }
            }
        }
    });
    return JSON.parse(response.text || "[]");
};

export const generateSlogans = async (topic: string, tone: string, target: string, length: string, include: string, exclude: string): Promise<SloganResult[]> => {
    const ai = getAI();
    const prompt = `GÉNÉRATION SLOGANS (Module 2/4). Thème: ${topic}. Ton: ${tone}. Cible: ${target}.`;
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
            systemInstruction: getSystemMemory('fr'),
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        slogan: { type: Type.STRING },
                        impactLevel: { type: Type.STRING },
                        tone: { type: Type.STRING },
                        analysis: { type: Type.STRING },
                        color: { type: Type.STRING }
                    },
                    required: ["slogan", "impactLevel", "tone", "analysis", "color"]
                }
            }
        }
    });
    return JSON.parse(response.text || "[]");
};

export const generateQuotes = async (category: string, query: string, count: number): Promise<QuoteResult[]> => {
    const ai = getAI();
    const prompt = `Citations de Sagesse (Module 15). Catégorie: ${category}.`;
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
            systemInstruction: getSystemMemory('fr'),
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        text: { type: Type.STRING },
                        author: { type: Type.STRING },
                        category: { type: Type.STRING },
                        featured: { type: Type.BOOLEAN }
                    },
                    required: ["text", "author", "category"]
                }
            }
        }
    });
    return JSON.parse(response.text || "[]");
};

export const analyzeLegalText = async (text: string, domain: string, mode: string): Promise<LegalAnalysisResult> => {
    const ai = getAI();
    const prompt = `ANALYSE DOCTORALE (Professeur 360° - Module 15). Domaine: ${domain}. Texte:\n${text}`;
    const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: {
            systemInstruction: getSystemMemory('fr'),
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    interpretation: { type: Type.STRING },
                    keyPoints: { type: Type.STRING },
                    linkedArticles: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                title: { type: Type.STRING },
                                content: { type: Type.STRING },
                                type: { type: Type.STRING }
                            },
                            required: ["title", "content", "type"]
                        }
                    },
                    jurisprudence: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                date: { type: Type.STRING },
                                title: { type: Type.STRING },
                                court: { type: Type.STRING },
                                summary: { type: Type.STRING }
                            },
                            required: ["date", "title", "court", "summary"]
                        }
                    }
                },
                required: ["interpretation", "keyPoints", "linkedArticles", "jurisprudence"]
            }
        }
    });
    return JSON.parse(response.text || "{}");
};

export const generateVideo = async (prompt: string, aspectRatio: string = '16:9', imageBase64?: string, mimeType?: string): Promise<string> => {
    const ai = getAI();
    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: `CAMPAGNE VISUELLE (Modules 11/14) : ${prompt}`,
        image: imageBase64 ? { imageBytes: imageBase64, mimeType: mimeType || 'image/png' } : undefined,
        config: {
            numberOfVideos: 1,
            aspectRatio: aspectRatio as any,
            resolution: '720p'
        }
    });
    while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation });
    }
    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    return `${downloadLink}&key=${process.env.API_KEY}`;
};

export const searchWeb = async (query: string): Promise<{text: string, sources: any[]}> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `RECHERCHE STRATÉGIQUE (Module 8) : ${query}`,
        config: {
            systemInstruction: getSystemMemory('fr'),
            tools: [{ googleSearch: {} }]
        }
    });
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    return { text: response.text || "", sources };
};

