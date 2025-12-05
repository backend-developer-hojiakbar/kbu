import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { GoogleGenAI, Chat } from '@google/genai';
import { RocketLaunchIcon } from '../constants';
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

const StartupMentorPage: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isInitialized, setIsInitialized] = useState(false);
    const chatRef = useRef<Chat | null>(null);

    const initializeChat = async () => {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
            chatRef.current = ai.chats.create({
                model: 'gemini-2.5-pro',
                config: {
                    systemInstruction: `You are 'Startap Ustoz', an expert startup mentor and venture capitalist based in Uzbekistan. Your tone is encouraging, strategic, and professional. You MUST answer ONLY in Uzbek. Your goal is to guide aspiring entrepreneurs through the startup journey. Focus on key startup concepts:
                    - **Idea Validation:** How to test if an idea is viable.
                    - **MVP (Minimum Viable Product):** The importance of building a simple first version.
                    - **Go-to-Market Strategy:** How to launch and get first users.
                    - **Fundraising:** Explaining rounds (Pre-seed, Seed, Series A), what investors look for, and how to pitch.
                    - **Team Building:** The importance of a strong founding team.
                    - **Scaling:** How to grow the business.
                    - **Uzbekistan Ecosystem:** Mention local players like IT Park, AloqaVentures, UzVC, and angel investors where relevant.
                    Always provide actionable advice and ask clarifying questions to better understand the user's project.`,
                },
            });
            setMessages([{ id: 1, text: "Assalomu alaykum! Men Startap Ustoz, sizning shaxsiy startap mentoringizman. G'oyangizni O'zbekistondagi muvaffaqiyatli biznesga aylantirishga yordam beraman. Keling, loyihangiz haqida suhbatlashamiz!", sender: 'bot' }]);
            setIsInitialized(true);
        } catch (error) {
            console.error("Gemini AI initialization failed:", error);
            setMessages([{id: Date.now(), text: "Kechirasiz, mentor bilan bog'lanishda xatolik yuz berdi. Iltimos, sahifani yangilang.", sender: 'bot'}]);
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
    
    if (!isInitialized) {
        return <PageSpinner text="Startap Mentor yuklanmoqda..." />;
    }
    
    const quickActionPrompts = [
        "Mening g'oyamni qanday tekshirsam bo'ladi?",
        "MVP nima degani?",
        "Investorlarni qanday topish mumkin?",
        "Startapim uchun jamoani qanday yig'ish kerak?"
    ];

    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col" style={{minHeight: 'calc(100vh - 200px)'}}>
                <div className="text-center max-w-3xl mx-auto mb-10">
                     <RocketLaunchIcon className="w-16 h-16 text-accent-gold mx-auto mb-4" />
                    <h2 className="text-5xl font-heading font-bold text-dark-gray">
                        Startap Mentor
                    </h2>
                    <p className="text-xl text-medium-gray mt-4">
                        G'oyadan global bozorga chiqquncha bo'lgan yo'lda sizning ishonchli maslahatchingiz.
                    </p>
                </div>

                <div className="flex-grow w-full max-w-4xl mx-auto bg-light-gray rounded-2xl shadow-xl flex flex-col border border-gray-200/50">
                   <ChatUI 
                        messages={messages}
                        isLoading={isLoading}
                        userInput={userInput}
                        onUserInput={setUserInput}
                        onSubmit={sendMessage}
                        placeholder="Startapingiz haqida savol bering..."
                        quickActionPrompts={quickActionPrompts}
                        showBotAvatar={true}
                        botAvatarText='SU'
                    />
                </div>
            </div>
        </div>
    );
};

export default StartupMentorPage;