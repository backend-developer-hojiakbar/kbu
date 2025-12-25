import React from 'react';
import Card from './common/Card';
import { 
    TrophyIcon, 
    RocketLaunchIcon, 
    UserGroupIcon, 
    ShieldCheckIcon, 
    LightBulbIcon,
    IdentificationIcon,
    SparklesIcon,
    BanknotesIcon,
    GlobeAltIcon,
    AcademicCapIcon,
    ScaleIcon,
    CpuChipIcon
} from '../constants';
import { useTranslation } from '../utils/translation'; // Added import

const AboutPage: React.FC = () => {
    const { t } = useTranslation(); // Added translation hook

    const values = [
        {
            icon: RocketLaunchIcon,
            title: t("aboutPage.values.support.title"),
            description: t("aboutPage.values.support.description")
        },
        {
            icon: LightBulbIcon,
            title: t("aboutPage.values.innovation.title"),
            description: t("aboutPage.values.innovation.description")
        },
        {
            icon: ShieldCheckIcon,
            title: t("aboutPage.values.transparency.title"),
            description: t("aboutPage.values.transparency.description")
        },
        {
            icon: UserGroupIcon,
            title: t("aboutPage.values.community.title"),
            description: t("aboutPage.values.community.description")
        }
    ];

    const goals = [
        { icon: IdentificationIcon, text: t("aboutPage.goals.registration") },
        { icon: SparklesIcon, text: t("aboutPage.goals.aiAssistant") },
        { icon: BanknotesIcon, text: t("aboutPage.goals.financialSupport") },
        { icon: GlobeAltIcon, text: t("aboutPage.goals.export") },
        { icon: AcademicCapIcon, text: t("aboutPage.goals.accelerator") },
        { icon: ScaleIcon, text: t("aboutPage.goals.taxReporting") }
    ];

    return (
        <div className="bg-white">
            <div className="relative bg-primary-green/10 pt-20 pb-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-dark-gray mb-4">
                        {t("aboutPage.title")}
                    </h1>
                    <p className="text-xl text-medium-gray max-w-3xl mx-auto">
                        {t("aboutPage.description")} <a href="https://lex.uz/docs/-7444738" target="_blank" rel="noopener noreferrer" className="text-primary-green hover:underline">{t("aboutPage.linkText")}</a>) {t("aboutPage.description2")}
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                
                {/* Mission Section */}
                <section className="mb-24">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="font-bold text-primary-green uppercase tracking-wider">{t("aboutPage.mission.tagline")}</span>
                            <h2 className="text-3xl font-heading font-bold text-dark-gray mt-2 mb-4">
                                {t("aboutPage.mission.title")}
                            </h2>
                            <p className="text-medium-gray leading-relaxed">
                                {t("aboutPage.mission.description1")}
                            </p>
                            <p className="text-medium-gray leading-relaxed mt-4">
                                {t("aboutPage.mission.description2")}
                            </p>
                            <p className="text-medium-gray leading-relaxed mt-4">
                                {t("aboutPage.mission.description3")}
                            </p>
                        </div>
                        <div className="p-4 bg-gradient-to-br from-primary-green/20 to-accent-gold/20 rounded-2xl">
                            <img 
                                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop" 
                                alt={t("aboutPage.mission.imageAlt")} 
                                className="rounded-xl object-cover shadow-lg"
                            />
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="mb-24">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                         <span className="font-bold text-primary-green uppercase tracking-wider">{t("aboutPage.values.tagline")}</span>
                        <h2 className="text-3xl font-heading font-bold text-dark-gray mt-2">
                           {t("aboutPage.values.title")}
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <Card key={index} className="p-6 text-center">
                                <div className="flex justify-center mb-4">
                                    <div className="bg-ultra-light-green text-primary-green p-4 rounded-xl">
                                        <value.icon className="w-8 h-8"/>
                                    </div>
                                </div>
                                <h3 className="text-xl font-heading font-bold text-dark-gray mb-2">{value.title}</h3>
                                <p className="text-medium-gray text-sm">{value.description}</p>
                            </Card>
                        ))}
                    </div>
                </section>

                 {/* Goals Section */}
                <section>
                    <div className="text-center max-w-2xl mx-auto mb-12">
                         <span className="font-bold text-primary-green uppercase tracking-wider">{t("aboutPage.goals.tagline")}</span>
                        <h2 className="text-3xl font-heading font-bold text-dark-gray mt-2">
                           {t("aboutPage.goals.title")}
                        </h2>
                    </div>
                    <Card className="p-8 bg-ultra-light-green border-primary-green/20 border">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {goals.map((goal, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className="bg-white text-primary-green p-3 rounded-lg mt-1">
                                         <goal.icon className="w-6 h-6"/>
                                    </div>
                                    <p className="text-lg text-dark-gray font-semibold">{goal.text}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </section>
            </div>
        </div>
    );
};

export default AboutPage;