import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Service, FAQ, Integration, ChatMessage } from '../types';
import Button from './common/Button';
import { SparklesIcon, ChatBubbleLeftRightIcon, PresentationChartBarIcon, GlobeAltIcon, WrenchScrewdriverIcon, LinkIcon } from '../constants';
import Card from './common/Card';
import { GoogleGenAI, Chat } from '@google/genai';
import SimpleMarkdown from './common/SimpleMarkdown';
import SwotAnalysisTool from './tools/SwotAnalysisTool';
import TaxCalculatorTool from './tools/TaxCalculatorTool';
import LoanCalculatorTool from './tools/LoanCalculatorTool';
import SalaryCalculatorTool from './tools/SalaryCalculatorTool';
import InvoiceGeneratorTool from './tools/InvoiceGeneratorTool';
import AiBusinessPlanAssistantTool from './tools/AiBusinessPlanAssistantTool';
import AiMarketingIdeasTool from './tools/AiMarketingIdeasTool';
import OnlineRegistrationGuide from './tools/OnlineRegistrationGuide';
import CounterpartyCheckTool from './tools/CounterpartyCheckTool';
import DocumentConstructorTool from './tools/DocumentConstructorTool';
import FinancialSupportFinder from './tools/FinancialSupportFinder';
import LegalAdvicePlatform from './tools/LegalAdvicePlatform';
import ChatUI from './common/ChatUI';
import { useTranslation } from '../utils/translation'; // Added import

// Import API function
import { fetchServiceById } from '../services/api';

type TabId = 'use-service' | 'info' | 'consultation' | 'integrations' | 'faq';

interface ServiceTab {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface ServiceDetailPageProps {
  serviceId: string;
  onBack: () => void;
}

const InformationCircleIcon: React.FC<{className?: string}> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 01.67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 11-.671-1.34l.041-.022zM12 9a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" /></svg> );

const AIConsultant: React.FC<{ service: Service }> = ({ service }) => {
    const { t } = useTranslation(); // Added translation hook
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);

    const getInitialMessageAndPrompts = () => {
        // Since our translation function doesn't support interpolation, we'll use the service name directly
        let text = t("serviceDetailPage.aiConsultant.welcome").replace('{serviceName}', service.title);
        let prompts: string[] = [];

        switch (service.toolComponent) {
            case 'SwotAnalysisTool':
                prompts = [
                    t("serviceDetailPage.aiConsultant.swot.prompt1"),
                    t("serviceDetailPage.aiConsultant.swot.prompt2"),
                    t("serviceDetailPage.aiConsultant.swot.prompt3")
                ];
                break;
            case 'TaxCalculatorTool':
                prompts = [
                    t("serviceDetailPage.aiConsultant.tax.prompt1"),
                    t("serviceDetailPage.aiConsultant.tax.prompt2"),
                    t("serviceDetailPage.aiConsultant.tax.prompt3")
                ];
                break;
            default:
                prompts = [
                    t("serviceDetailPage.aiConsultant.default.prompt1"),
                    t("serviceDetailPage.aiConsultant.default.prompt2"),
                    t("serviceDetailPage.aiConsultant.default.prompt3")
                ];
        }

        return { text, prompts };
    };

    const { text: initialText, prompts: quickPrompts } = useMemo(getInitialMessageAndPrompts, [service]);

    useEffect(() => {
        const initializeChat = async () => {
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
                chatRef.current = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: {
                        systemInstruction: t("serviceDetailPage.aiConsultant.systemInstruction").replace('{serviceName}', service.title)
                    }
                });
                
                setMessages([{ id: 1, text: initialText, sender: 'bot' }]);
            } catch (error) {
                console.error("Gemini AI initialization failed:", error);
                setMessages([{id: Date.now(), text: t("serviceDetailPage.aiConsultant.errorMessage"), sender: 'bot'}]);
            }
        };

        initializeChat();
    }, [service, initialText]);

    const sendMessage = async (messageText: string) => {
        if (messageText.trim() === '' || isLoading) return;
        
        const newUserMessage: ChatMessage = { id: Date.now(), text: messageText, sender: 'user' };
        setMessages(prev => [...prev, newUserMessage]);
        setUserInput('');
        setIsLoading(true);

        try {
            if (!chatRef.current) { throw new Error("Chat session not initialized."); }
            const response = await chatRef.current.sendMessage({ message: messageText });
            const botResponse: ChatMessage = { id: Date.now() + 1, text: response.text, sender: 'bot' };
            setMessages(prev => [...prev, botResponse]);
        } catch (error) {
            console.error("Error sending message to Gemini:", error);
            setMessages(prev => [...prev, {id: Date.now() + 1, text: t("serviceDetailPage.aiConsultant.responseErrorMessage"), sender: 'bot'}]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full">
            <ChatUI 
                messages={messages}
                isLoading={isLoading}
                userInput={userInput}
                onUserInput={setUserInput}
                onSubmit={sendMessage}
                placeholder={t("serviceDetailPage.aiConsultant.placeholder")}
                quickActionPrompts={quickPrompts}
                showBotAvatar={true}
            />
        </div>
    );
};

const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId, onBack }) => {
    const { t } = useTranslation(); // Added translation hook
    const [activeTab, setActiveTab] = useState<TabId>('use-service');
    // Add state for service and loading
    const [service, setService] = useState<Service | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch service details by ID
    useEffect(() => {
        const loadService = async () => {
            try {
                setLoading(true);
                const serviceData = await fetchServiceById(serviceId);
                setService(serviceData);
                setError(null);
            } catch (err) {
                console.error('Failed to fetch service:', err);
                setError(t("serviceDetailPage.error.fetchFailed"));
            } finally {
                setLoading(false);
            }
        };

        loadService();
    }, [serviceId]);

    useEffect(() => {
        setActiveTab('use-service');
    }, [service]);

    const TABS: ServiceTab[] = [
        { id: 'use-service', label: t("serviceDetailPage.tabs.useService"), icon: WrenchScrewdriverIcon },
        { id: 'info', label: t("serviceDetailPage.tabs.info"), icon: InformationCircleIcon },
        { id: 'consultation', label: t("serviceDetailPage.tabs.consultation"), icon: ChatBubbleLeftRightIcon },
        { id: 'integrations', label: t("serviceDetailPage.tabs.integrations"), icon: LinkIcon },
        { id: 'faq', label: t("serviceDetailPage.tabs.faq"), icon: PresentationChartBarIcon },
    ];
    
    const renderTool = () => {
        if (!service) return null;
        
        switch (service.toolComponent) {
            case 'OnlineRegistrationGuide': return <OnlineRegistrationGuide />;
            case 'CounterpartyCheckTool': return <CounterpartyCheckTool />;
            case 'DocumentConstructorTool': return <DocumentConstructorTool />;
            case 'FinancialSupportFinder': return <FinancialSupportFinder />;
            case 'LegalAdvicePlatform': return <LegalAdvicePlatform />;
            case 'SwotAnalysisTool': return <SwotAnalysisTool />;
            case 'TaxCalculatorTool': return <TaxCalculatorTool />;
            case 'LoanCalculatorTool': return <LoanCalculatorTool />;
            case 'SalaryCalculatorTool': return <SalaryCalculatorTool />;
            case 'InvoiceGeneratorTool': return <InvoiceGeneratorTool />;
            case 'AiBusinessPlanAssistantTool': return <AiBusinessPlanAssistantTool />;
            case 'AiMarketingIdeasTool': return <AiMarketingIdeasTool />;
            default: return (
                <div className="text-center py-12">
                    <p className="text-medium-gray">{t("serviceDetailPage.toolNotAvailable")}</p>
                </div>
            );
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-green"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <p className="text-red-500 mb-4">{error}</p>
                <Button onClick={onBack} className="bg-primary-green hover:bg-emerald-700 text-white">
                    {t("serviceDetailPage.backButton")}
                </Button>
            </div>
        );
    }

    if (!service) {
        return (
            <div className="text-center py-12">
                <p className="text-medium-gray">{t("serviceDetailPage.serviceNotFound")}</p>
                <Button onClick={onBack} className="bg-primary-green hover:bg-emerald-700 text-white mt-4">
                    {t("serviceDetailPage.backButton")}
                </Button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <Button 
                onClick={onBack} 
                className="flex items-center gap-2 text-primary-green hover:text-emerald-700 mb-8"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                {t("serviceDetailPage.backButton")}
            </Button>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary-green to-emerald-700 text-white p-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className="bg-white/20 p-4 rounded-xl">
                                <service.icon className="w-12 h-12" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-heading font-bold mb-2">{service.title}</h1>
                                <span className="inline-block bg-white/20 px-3 py-1.5 rounded-full text-sm font-semibold">
                                    {service.category}
                                </span>
                            </div>
                        </div>
                        {service.consultationAvailable && (
                            <Button 
                                onClick={() => setActiveTab('consultation')}
                                className="bg-accent-gold hover:bg-amber-600 text-dark-gray font-bold py-3 px-6 rounded-xl flex items-center gap-2 whitespace-nowrap"
                            >
                                <SparklesIcon className="w-5 h-5" />
                                {t("serviceDetailPage.aiConsultantButton")}
                            </Button>
                        )}
                    </div>
                </div>

                {/* Description */}
                <div className="p-8 border-b border-gray-200">
                    <p className="text-xl text-medium-gray">{service.description}</p>
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200">
                    <nav className="flex overflow-x-auto px-8 py-4 hide-scrollbar">
                        {TABS.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-5 py-3 font-heading font-semibold rounded-lg text-base whitespace-nowrap mr-2 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-green ${
                                    activeTab === tab.id
                                        ? 'bg-primary-green text-white shadow-md'
                                        : 'text-medium-gray hover:bg-gray-100'
                                }`}
                            >
                                <tab.icon className="w-5 h-5" />
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Tab Content */}
                <div className="p-8 min-h-[500px]">
                    {activeTab === 'use-service' && (
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-dark-gray mb-6">{t("serviceDetailPage.tabs.useService")}</h2>
                            {renderTool()}
                        </div>
                    )}

                    {activeTab === 'info' && (
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-dark-gray mb-6">{t("serviceDetailPage.tabs.info")}</h2>
                            {service.detailedInfoContent ? (
                                <SimpleMarkdown markdown={service.detailedInfoContent} />
                            ) : (
                                <p className="text-medium-gray">{t("serviceDetailPage.info.notAvailable")}</p>
                            )}
                        </div>
                    )}

                    {activeTab === 'consultation' && (
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-dark-gray mb-6">{t("serviceDetailPage.tabs.consultation")}</h2>
                            {service.consultationAvailable ? (
                                <AIConsultant service={service} />
                            ) : (
                                <div className="text-center py-12">
                                    <p className="text-medium-gray">{t("serviceDetailPage.consultation.notAvailable")}</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'integrations' && (
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-dark-gray mb-6">{t("serviceDetailPage.tabs.integrations")}</h2>
                            {service.integrations && service.integrations.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {service.integrations.map((integration, index) => (
                                        <Card key={index} className="p-6">
                                            <div className="flex items-start gap-4">
                                                <div className="bg-ultra-light-green text-primary-green rounded-lg p-2">
                                                    <GlobeAltIcon className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <h3 className="font-heading font-bold text-lg text-dark-gray mb-2">{integration.name}</h3>
                                                    <p className="text-medium-gray mb-4">{integration.description}</p>
                                                    <a 
                                                        href={integration.url} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="text-primary-green hover:text-emerald-700 font-semibold flex items-center gap-1"
                                                    >
                                                        {t("serviceDetailPage.integrations.visitSite")}
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                            <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                                                            <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                                                        </svg>
                                                    </a>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <p className="text-medium-gray">{t("serviceDetailPage.integrations.notAvailable")}</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'faq' && (
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-dark-gray mb-6">{t("serviceDetailPage.tabs.faq")}</h2>
                            {service.faqs && service.faqs.length > 0 ? (
                                <div className="space-y-6">
                                    {service.faqs.map((faq, index) => (
                                        <div key={index} className="border border-gray-200 rounded-xl p-6">
                                            <h3 className="font-heading font-bold text-lg text-dark-gray mb-3">{faq.question}</h3>
                                            <p className="text-medium-gray">{faq.answer}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <p className="text-medium-gray">{t("serviceDetailPage.faq.notAvailable")}</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ServiceDetailPage;