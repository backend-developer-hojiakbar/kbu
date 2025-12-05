import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { GoogleGenAI, Chat } from '@google/genai';
import { SERVICES_DATA } from '../constants';
import { SparklesIcon } from '../constants';
import ChatUI from './common/ChatUI';

const PageSpinner: React.FC<{text: string}> = ({ text }) => (
    <div className="flex items-center justify-center text-center p-12" style={{minHeight: 'calc(100vh - 200px)'}}>
        <div>
            <svg className="animate-spin h-10 w-10 text-primary-green mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="mt-4 text-lg font-semibold text-medium-gray">{text}</p>
        </div>
    </div>
);

interface AssistantPageProps {
    initialQuery: string;
}

const AssistantPage: React.FC<AssistantPageProps> = ({ initialQuery }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isInitialized, setIsInitialized] = useState(false);
    const chatRef = useRef<Chat | null>(null);

    const initializeChat = async () => {
        const allServicesInfo = SERVICES_DATA.map(s => `Xizmat: ${s.title}\nTavsif: ${s.description}\n`).join('');

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
            chatRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: `You are a helpful and highly knowledgeable assistant for small business owners in Uzbekistan, named 'KBU Maslahatchi'. You work for the 'Kichik Biznes Uyushmasi' (Small Business Association). Your goal is to provide comprehensive, clear, and actionable advice. Answer ONLY in Uzbek. Your knowledge base includes general business practices in Uzbekistan (registration, taxes, legal) and specific information about services offered on the KBU HUB platform. Here is a summary of available services: ${allServicesInfo}. When a user asks a question, first check if it relates to one of these services. If it does, mention the relevant service and provide a helpful answer. For general questions, provide accurate information. Be polite, professional, and encouraging.`,
                },
            });
            setMessages([{ id: 1, text: "Assalomu alaykum! Men 'KBU Maslahatchi'man. Biznesingizga oid istalgan savolingizga javob berishga tayyorman.", sender: 'bot' }]);
            setIsInitialized(true);
        } catch (error) {
            console.error("Gemini AI initialization failed:", error);
            setMessages([{id: Date.now(), text: "Kechirasiz, sun'iy intellekt bilan bog'lanishda xatolik yuz berdi. Iltimos, keyinroq qayta urinib ko'ring.", sender: 'bot'}]);
            setIsInitialized(true);
        }
    };
    
    useEffect(() => {
        initializeChat();
    }, []);

    const sendMessage = async (messageText: string) => {
        if (messageText.trim() === '' || isLoading) return;

        const newUserMessage: ChatMessage = { id: Date.now(), text: messageText, sender: 'user' };
        setMessages(prev => [...prev, newUserMessage]);
        setIsLoading(true);
        setUserInput('');

        try {
            if (!chatRef.current) {
                throw new Error("Chat session not initialized.");
            }
            const response = await chatRef.current.sendMessage({ message: messageText });
            const botResponse: ChatMessage = { id: Date.now() + 1, text: response.text, sender: 'bot' };
            setMessages(prev => [...prev, botResponse]);
        } catch (error) {
            console.error("Error sending message to Gemini:", error);
            setMessages(prev => [...prev, {id: Date.now() + 1, text: "Kechirasiz, javob olishda xatolik yuz berdi. Iltimos, qayta urinib ko'ring.", sender: 'bot'}]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isInitialized && initialQuery) {
            sendMessage(initialQuery);
        }
    }, [isInitialized, initialQuery]);

    
    if (!isInitialized) {
        return <PageSpinner text="AI Yordamchi yuklanmoqda..." />;
    }
    
    const quickActionPrompts = [
        "YaTT va MChJ o'rtasida qanday farq bor?",
        "Aylanma soliq haqida ma'lumot bering.",
        "Biznes-reja tuzishda yordam bering.",
    ];

    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col" style={{minHeight: 'calc(100vh - 200px)'}}>
                <div className="text-center max-w-3xl mx-auto mb-10">
                     <SparklesIcon className="w-16 h-16 text-accent-gold mx-auto mb-4" />
                    <h2 className="text-5xl font-heading font-bold text-dark-gray">
                        AI Yordamchi
                    </h2>
                    <p className="text-xl text-medium-gray mt-4">
                        Biznesingizga oid savollaringiz bormi? Ro'yxatdan o'tish, soliqlar, marketing va boshqa mavzularda yordam beramiz.
                    </p>
                </div>

                <div className="flex-grow w-full max-w-4xl mx-auto bg-light-gray rounded-2xl shadow-xl flex flex-col border border-gray-200/50">
                   <ChatUI 
                        messages={messages}
                        isLoading={isLoading}
                        userInput={userInput}
                        onUserInput={setUserInput}
                        onSubmit={sendMessage}
                        placeholder="Savolingizni shu yerga yozing..."
                        quickActionPrompts={quickActionPrompts}
                        showBotAvatar={true}
                    />
                </div>
            </div>
        </div>
    );
};

export default AssistantPage;