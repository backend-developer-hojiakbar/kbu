import React from 'react';
import Card from './common/Card';
import { 
    ChatBubbleOvalLeftEllipsisIcon, 
    GlobeAltIcon, 
    SparklesIcon,
    DocumentTextIcon,
    ScaleIcon,
    PresentationChartBarIcon,
    WrenchScrewdriverIcon,
    UserGroupIcon,
    BuildingOffice2Icon,
    CpuChipIcon,
    CheckCircleIcon,
    FlagIcon
} from '../constants';
import { useTranslation } from '../utils/translation'; // Added import

const FeatureCard: React.FC<{ icon: React.ComponentType<{className?: string}>, title: string, items: string[] }> = ({ icon: Icon, title, items }) => (
    <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
            <div className="bg-ultra-light-green text-primary-green p-3 rounded-lg"><Icon className="w-8 h-8"/></div>
            <h3 className="text-xl font-heading font-bold text-dark-gray">{title}</h3>
        </div>
        <ul className="space-y-2">
            {items.map(item => (
                <li key={item} className="flex items-center text-medium-gray">
                    <div className="w-2 h-2 bg-accent-gold rounded-full mr-3 flex-shrink-0"></div>
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    </Card>
);

const BiznesYordamchiPage: React.FC = () => {
    const { t } = useTranslation(); // Added translation hook

    const mainSections = {
        language: { icon: GlobeAltIcon, title: t("biznesYordamchiPage.mainSections.language.title"), items: [t("biznesYordamchiPage.mainSections.language.items.uzbek"), t("biznesYordamchiPage.mainSections.language.items.russian"), t("biznesYordamchiPage.mainSections.language.items.english")] },
        businessType: { icon: BuildingOffice2Icon, title: t("biznesYordamchiPage.mainSections.businessType.title"), items: [t("biznesYordamchiPage.mainSections.businessType.items.individual"), t("biznesYordamchiPage.mainSections.businessType.items.llc"), t("biznesYordamchiPage.mainSections.businessType.items.startup")] },
        goal: { icon: FlagIcon, title: t("biznesYordamchiPage.mainSections.goal.title"), items: [t("biznesYordamchiPage.mainSections.goal.items.registration"), t("biznesYordamchiPage.mainSections.goal.items.funding"), t("biznesYordamchiPage.mainSections.goal.items.taxes"), t("biznesYordamchiPage.mainSections.goal.items.certification"), t("biznesYordamchiPage.mainSections.goal.items.management"), t("biznesYordamchiPage.mainSections.goal.items.marketing")] }
    };

    const techStack = [
        { icon: CpuChipIcon, title: t("biznesYordamchiPage.techStack.nlp.title"), description: t("biznesYordamchiPage.techStack.nlp.description"), tech: t("biznesYordamchiPage.techStack.nlp.tech") },
        { icon: DocumentTextIcon, title: t("biznesYordamchiPage.techStack.faq.title"), description: t("biznesYordamchiPage.techStack.faq.description"), tech: t("biznesYordamchiPage.techStack.faq.tech") },
        { icon: WrenchScrewdriverIcon, title: t("biznesYordamchiPage.techStack.integrations.title"), description: t("biznesYordamchiPage.techStack.integrations.description"), tech: t("biznesYordamchiPage.techStack.integrations.tech") },
        { icon: SparklesIcon, title: t("biznesYordamchiPage.techStack.training.title"), description: t("biznesYordamchiPage.techStack.training.description"), tech: t("biznesYordamchiPage.techStack.training.tech") },
    ];
    
    const additionalModules = [
        { icon: SparklesIcon, title: t("biznesYordamchiPage.additionalModules.video.title"), example: t("biznesYordamchiPage.additionalModules.video.example") },
        { icon: DocumentTextIcon, title: t("biznesYordamchiPage.additionalModules.documents.title"), example: t("biznesYordamchiPage.additionalModules.documents.example") },
        { icon: ScaleIcon, title: t("biznesYordamchiPage.additionalModules.tax.title"), example: t("biznesYordamchiPage.additionalModules.tax.example") },
        { icon: UserGroupIcon, title: t("biznesYordamchiPage.additionalModules.community.title"), example: t("biznesYordamchiPage.additionalModules.community.example") },
    ];
    
    const advantages = [
        t("biznesYordamchiPage.advantages.entrepreneurs"),
        t("biznesYordamchiPage.advantages.government"),
        t("biznesYordamchiPage.advantages.transparency"),
        t("biznesYordamchiPage.advantages.reforms"),
        t("biznesYordamchiPage.advantages.availability")
    ];

    return (
        <div className="bg-light-bg py-12 sm:py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <section className="text-center max-w-4xl mx-auto mb-20">
                    <SparklesIcon className="w-20 h-20 text-accent-gold mx-auto mb-6" />
                    <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-dark-gray mb-4">
                        {t("biznesYordamchiPage.title")}
                    </h1>
                    <p className="text-xl md:text-2xl text-medium-gray">
                        {t("biznesYordamchiPage.description")}
                    </p>
                </section>

                {/* Main Sections */}
                <section className="mb-20">
                    <h2 className="text-4xl font-heading font-bold text-dark-gray text-center mb-12">{t("biznesYordamchiPage.mainSections.title")}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard {...mainSections.language} />
                        <FeatureCard {...mainSections.businessType} />
                        <FeatureCard {...mainSections.goal} />
                    </div>
                </section>

                {/* Dialogue Structure */}
                <section className="mb-20">
                    <h2 className="text-4xl font-heading font-bold text-dark-gray text-center mb-12">{t("biznesYordamchiPage.dialogue.title")}</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* Example 1 */}
                        <Card className="p-6">
                            <h3 className="font-bold text-lg mb-4">{t("biznesYordamchiPage.dialogue.example1.title")}</h3>
                            <div className="space-y-3">
                                <div className="flex justify-end"><div className="bg-primary-green text-white p-3 rounded-lg rounded-br-none max-w-xs">{t("biznesYordamchiPage.dialogue.example1.userMessage")}</div></div>
                                <div className="flex justify-start"><div className="bg-white p-3 rounded-lg rounded-bl-none max-w-xs shadow">{t("biznesYordamchiPage.dialogue.example1.botResponse1")}</div></div>
                                <div className="flex justify-start space-x-2">
                                    <div className="border border-blue-500 text-blue-600 p-2 rounded-lg text-sm cursor-pointer hover:bg-blue-50">🟢 {t("biznesYordamchiPage.dialogue.example1.option1")}</div>
                                    <div className="border border-blue-500 text-blue-600 p-2 rounded-lg text-sm cursor-pointer hover:bg-blue-50">🔵 {t("biznesYordamchiPage.dialogue.example1.option2")}</div>
                                </div>
                                <div className="flex justify-start"><div className="bg-white p-3 rounded-lg rounded-bl-none max-w-xs shadow">{t("biznesYordamchiPage.dialogue.example1.botResponse2")}</div></div>
                            </div>
                        </Card>
                        {/* Example 2 */}
                        <Card className="p-6">
                             <h3 className="font-bold text-lg mb-4">{t("biznesYordamchiPage.dialogue.example2.title")}</h3>
                            <div className="space-y-3">
                                <div className="flex justify-end"><div className="bg-primary-green text-white p-3 rounded-lg rounded-br-none max-w-xs">{t("biznesYordamchiPage.dialogue.example2.userMessage")}</div></div>
                                <div className="flex justify-start"><div className="bg-white p-3 rounded-lg rounded-bl-none max-w-xs shadow">{t("biznesYordamchiPage.dialogue.example2.botResponse1")}</div></div>
                                <div className="flex justify-start"><div className="bg-white p-3 rounded-lg rounded-bl-none max-w-xs shadow">{t("biznesYordamchiPage.dialogue.example2.botResponse2")}</div></div>
                                <div className="flex justify-start space-x-2">
                                    <div className="bg-green-500 text-white p-2 rounded-lg text-sm cursor-pointer hover:bg-green-600">[ {t("biznesYordamchiPage.dialogue.example2.yes")} ]</div>
                                    <div className="bg-red-500 text-white p-2 rounded-lg text-sm cursor-pointer hover:bg-red-600">[ {t("biznesYordamchiPage.dialogue.example2.no")} ]</div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </section>
                
                {/* Technical solution */}
                <section className="mb-20">
                    <h2 className="text-4xl font-heading font-bold text-dark-gray text-center mb-12">{t("biznesYordamchiPage.techStack.title")}</h2>
                    <Card className="p-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            {techStack.map(item => (
                                <div key={item.title}>
                                    <div className="flex justify-center mb-3"><item.icon className="w-10 h-10 text-primary-green"/></div>
                                    <h4 className="font-bold text-lg">{item.title}</h4>
                                    <p className="text-sm text-medium-gray">{item.description}</p>
                                    <p className="text-xs font-semibold text-accent-gold mt-1">{item.tech}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </section>

                {/* Additional Modules */}
                <section className="mb-20">
                    <h2 className="text-4xl font-heading font-bold text-dark-gray text-center mb-12">{t("biznesYordamchiPage.additionalModules.title")}</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {additionalModules.map(module => (
                            <Card key={module.title} className="p-6 flex items-start gap-4">
                                <div className="bg-ultra-light-green text-primary-green p-3 rounded-lg flex-shrink-0">
                                    <module.icon className="w-8 h-8"/>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-dark-gray">{module.title}</h3>
                                    <p className="text-medium-gray text-base">{module.example}</p>
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Advantages */}
                <section>
                    <h2 className="text-4xl font-heading font-bold text-dark-gray text-center mb-12">{t("biznesYordamchiPage.advantages.title")}</h2>
                    <Card className="p-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {advantages.map(adv => (
                                <div key={adv} className="flex items-start gap-3">
                                    <CheckCircleIcon className="w-7 h-7 text-green-500 flex-shrink-0 mt-0.5"/>
                                    <p className="text-lg text-dark-gray">{adv}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </section>

            </div>
        </div>
    );
};

export default BiznesYordamchiPage;