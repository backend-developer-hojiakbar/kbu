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

    const mainSections = {
        language: { icon: GlobeAltIcon, title: "🌐 Til tanlash", items: ["O‘zbek", "Русский", "English"] },
        businessType: { icon: BuildingOffice2Icon, title: "💼 Biznes turi", items: ["Yakka tartibdagi tadbirkor", "MChJ / Fermer xo'jaligi", "Startap / IT-kompaniya"] },
        goal: { icon: FlagIcon, title: "🎯 Murojaat maqsadi", items: ["Biznesni ro'yxatdan o'tkazish", "Moliyalashtirish topish", "Soliq va hisobot", "Sertifikatsiya va eksport", "Boshqaruv va HR", "Marketing va raqamlashtirish"] }
    };

    const techStack = [
        { icon: CpuChipIcon, title: "NLP-modul", description: "Foydalanuvchi savolini tushunadi", tech: "GPT-model (o'zbek/rus)" },
        { icon: DocumentTextIcon, title: "FAQ-baza", description: "Shablon javoblarni saqlaydi", tech: "PostgreSQL / Firebase" },
        { icon: WrenchScrewdriverIcon, title: "Integratsiyalar", description: "Davlat portallariga ulanish", tech: "API (REST / GraphQL)" },
        { icon: SparklesIcon, title: "O'qitish", description: "Yangi savollarni tahlil qilish", tech: "Machine Learning Pipeline" },
    ];
    
    const additionalModules = [
        { icon: SparklesIcon, title: "Video-yordamchi", example: "60 soniyali roliklar (masalan, 'my.gov.uz orqali YaTT ochish')" },
        { icon: DocumentTextIcon, title: "Hujjat shablonlari", example: "Tayyor formalar ('Ijara shartnomasi', 'Biznes-reja', 'Ustav')" },
        { icon: ScaleIcon, title: "Soliq kalkulyatori", example: "Aylanma solig'i, QQS, Ijtimoiy soliqni hisoblash" },
        { icon: UserGroupIcon, title: "Tadbirkorlar hamjamiyati", example: "Marketologlar, buxgalterlar bilan maslahatlashish uchun chat" },
    ];
    
    const advantages = [
        "Ish boshlayotgan tadbirkorlar hayotini yengillashtiradi",
        "Vazirliklar va call-markazlarga tushadigan yukni kamaytiradi",
        "Biznes-jarayonlar shaffofligini oshiradi",
        "Davlatga islohotlar uchun real tahlillarni taqdim etadi",
        "24/7 rejimida, navbatlarsiz va korrupsiyasiz ishlaydi"
    ];

    return (
        <div className="bg-light-bg py-12 sm:py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <section className="text-center max-w-4xl mx-auto mb-20">
                    <SparklesIcon className="w-20 h-20 text-accent-gold mx-auto mb-6" />
                    <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-dark-gray mb-4">
                        Biznes Yordamchi
                    </h1>
                    <p className="text-xl md:text-2xl text-medium-gray">
                        O'zbekiston kichik va o'rta biznes vakillari uchun 24/7 rejimida ishlovchi sun'iy intellektga asoslangan bepul maslahatchi chatbot prototipi.
                    </p>
                </section>

                {/* Main Sections */}
                <section className="mb-20">
                    <h2 className="text-4xl font-heading font-bold text-dark-gray text-center mb-12">Asosiy Bo'limlar</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard {...mainSections.language} />
                        <FeatureCard {...mainSections.businessType} />
                        <FeatureCard {...mainSections.goal} />
                    </div>
                </section>

                {/* Dialogue Structure */}
                <section className="mb-20">
                    <h2 className="text-4xl font-heading font-bold text-dark-gray text-center mb-12">Dialog Strukturasi (Misollar)</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* Example 1 */}
                        <Card className="p-6">
                            <h3 className="font-bold text-lg mb-4">Misol 1: Biznesni ro'yxatdan o'tkazish</h3>
                            <div className="space-y-3">
                                <div className="flex justify-end"><div className="bg-primary-green text-white p-3 rounded-lg rounded-br-none max-w-xs">Xizmatlar bo'limidan "Biznesni ro'yxatdan o'tkazish"ni tanladim</div></div>
                                <div className="flex justify-start"><div className="bg-white p-3 rounded-lg rounded-bl-none max-w-xs shadow">Ajoyib! Qanday biznes turini ochmoqchisiz?</div></div>
                                <div className="flex justify-start space-x-2">
                                    <div className="border border-blue-500 text-blue-600 p-2 rounded-lg text-sm cursor-pointer hover:bg-blue-50">🟢 Yakka tartibdagi tadbirkor</div>
                                    <div className="border border-blue-500 text-blue-600 p-2 rounded-lg text-sm cursor-pointer hover:bg-blue-50">🔵 MChJ</div>
                                </div>
                                <div className="flex justify-start"><div className="bg-white p-3 rounded-lg rounded-bl-none max-w-xs shadow">Tanlovingizdan so'ng, sizga kerakli qadamlar, hujjatlar, xarajatlar va my.gov.uz havolasini taqdim etaman.</div></div>
                            </div>
                        </Card>
                        {/* Example 2 */}
                        <Card className="p-6">
                             <h3 className="font-bold text-lg mb-4">Misol 2: Kredit olish</h3>
                            <div className="space-y-3">
                                <div className="flex justify-end"><div className="bg-primary-green text-white p-3 rounded-lg rounded-br-none max-w-xs">Kredit olmoqchiman</div></div>
                                <div className="flex justify-start"><div className="bg-white p-3 rounded-lg rounded-bl-none max-w-xs shadow">O'zbekistonda biznesni qo'llab-quvvatlash bo'yicha 7 ta dastur mavjud. Siz uchun past foizli dasturlarni tavsiya qilaman.</div></div>
                                <div className="flex justify-start"><div className="bg-white p-3 rounded-lg rounded-bl-none max-w-xs shadow">Biznes-reja tayyorlash va kredit miqdorini hisoblashda yordam berishimni xohlaysizmi?</div></div>
                                <div className="flex justify-start space-x-2">
                                    <div className="bg-green-500 text-white p-2 rounded-lg text-sm cursor-pointer hover:bg-green-600">[ Ha ]</div>
                                    <div className="bg-red-500 text-white p-2 rounded-lg text-sm cursor-pointer hover:bg-red-600">[ Yo'q ]</div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </section>
                
                {/* Technical solution */}
                <section className="mb-20">
                    <h2 className="text-4xl font-heading font-bold text-dark-gray text-center mb-12">Texnik Yechimlar</h2>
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
                    <h2 className="text-4xl font-heading font-bold text-dark-gray text-center mb-12">Rivojlanish uchun qo'shimcha modullar</h2>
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
                    <h2 className="text-4xl font-heading font-bold text-dark-gray text-center mb-12">O'zbekiston uchun afzalliklari</h2>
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