import React, { useRef, useEffect } from 'react';
import { ChatMessage } from '../../types';

const TypingIndicator: React.FC = () => (
    <div className="flex justify-start mb-4">
        <div className="rounded-2xl px-4 py-3 bg-white text-dark-gray shadow-md">
            <div className="flex items-center justify-center space-x-1.5">
                <div className="w-2.5 h-2.5 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                <div className="w-2.5 h-2.5 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                <div className="w-2.5 h-2.5 bg-gray-400 rounded-full animate-pulse"></div>
            </div>
        </div>
    </div>
);

interface ChatUIProps {
    messages: ChatMessage[];
    isLoading: boolean;
    userInput: string;
    onUserInput: (input: string) => void;
    onSubmit: (message: string) => void;
    placeholder: string;
    quickActionPrompts?: string[];
    showBotAvatar?: boolean;
    botAvatarText?: string;
}

const ChatUI: React.FC<ChatUIProps> = ({
    messages,
    isLoading,
    userInput,
    onUserInput,
    onSubmit,
    placeholder,
    quickActionPrompts = [],
    showBotAvatar = false,
    botAvatarText = 'AI'
}) => {
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(userInput);
    };

    const handleQuickActionClick = (prompt: string) => {
        onUserInput(prompt);
        onSubmit(prompt);
    };

    return (
        <>
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {messages.map(msg => (
                    <div key={msg.id} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {showBotAvatar && msg.sender === 'bot' && (
                            <div className="w-9 h-9 rounded-full bg-primary-green text-white flex items-center justify-center flex-shrink-0 text-sm font-bold shadow-sm">{botAvatarText}</div>
                        )}
                        <div className={`rounded-2xl px-5 py-3 max-w-lg shadow-md ${msg.sender === 'user' ? 'bg-primary-green text-white rounded-br-none' : 'bg-white text-dark-gray rounded-bl-none'}`}>
                            <p className="text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-end gap-3 justify-start">
                         {showBotAvatar && <div className="w-9 h-9 rounded-full bg-primary-green text-white flex items-center justify-center flex-shrink-0 text-sm font-bold shadow-sm">{botAvatarText}</div>}
                        <TypingIndicator />
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            <div className="mt-auto p-4 border-t border-gray-200 bg-white/50 backdrop-blur-sm rounded-b-2xl">
                {quickActionPrompts.length > 0 && !isLoading && messages.length < 3 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                        {quickActionPrompts.map((prompt, index) => (
                            <button
                                key={index}
                                onClick={() => handleQuickActionClick(prompt)}
                                className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-sm text-medium-gray hover:bg-gray-100 hover:border-primary-green hover:text-primary-green transition-all"
                            >
                                {prompt}
                            </button>
                        ))}
                    </div>
                )}
                <form onSubmit={handleFormSubmit}>
                    <div className="flex items-center gap-3">
                        <input
                            type="text"
                            value={userInput}
                            onChange={(e) => onUserInput(e.target.value)}
                            placeholder={placeholder}
                            disabled={isLoading}
                            className="w-full px-6 py-4 bg-white text-dark-gray border-2 border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-green transition-all text-base"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !userInput.trim()}
                            className="bg-primary-green text-white rounded-full p-4 shadow-lg hover:bg-dark-green disabled:bg-green-300 disabled:cursor-not-allowed transition-all transform hover:scale-110"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default ChatUI;