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

const AboutPage: React.FC = () => {

    const values = [
        {
            icon: RocketLaunchIcon,
            title: "Tadbirkorlikni qo'llab-quvvatlash",
            description: "Biz har bir tadbirkorning g'oyasini qo'llab-quvvatlaymiz va uning rivojlanishi uchun qulay sharoitlar yaratamiz."
        },
        {
            icon: LightBulbIcon,
            title: "Innovatsiya va Texnologiya",
            description: "Biznesni yuritishni osonlashtirish uchun eng zamonaviy raqamli yechimlarni joriy etamiz."
        },
        {
            icon: ShieldCheckIcon,
            title: "Shaffoflik va Ishonch",
            description: "Biz barcha jarayonlarning ochiq va shaffof bo'lishini ta'minlaymiz, tadbirkorlar va davlat o'rtasida ishonchli ko'prik bo'lamiz."
        },
        {
            icon: UserGroupIcon,
            title: "Hamjamiyat va Hamkorlik",
            description: "Biznes egalari o'rtasida tajriba almashish va yangi hamkorlik aloqalarini o'rnatish uchun platforma yaratamiz."
        }
    ];

    const goals = [
        { icon: IdentificationIcon, text: "Biznesni ro'yxatdan o'tkazish jarayonlarini to'liq raqamlashtirish va 15 daqiqaga qisqartirish." },
        { icon: SparklesIcon, text: "Sun'iy intellektga asoslangan 'Biznes Yordamchi' chatbotini ishga tushirish." },
        { icon: BanknotesIcon, text: "Tadbirkorlar uchun moliyaviy manbalar (kredit, grant, subsidiya) topish jarayonini avtomatlashtirish." },
        { icon: GlobeAltIcon, text: "Mahalliy mahsulotlarni eksport qilishga ko'maklashuvchi raqamli platforma yaratish." },
        { icon: AcademicCapIcon, text: "Onlayn biznes-akselerator dasturlarini yo'lga qo'yish." },
        { icon: ScaleIcon, text: "Soliq va buxgalteriya hisobotlarini topshirishni maksimal darajada soddalashtirish." }
    ];

    return (
        <div className="bg-white">
            <div className="relative bg-primary-green/10 pt-20 pb-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-dark-gray mb-4">
                        Biz haqimizda
                    </h1>
                    <p className="text-xl text-medium-gray max-w-3xl mx-auto">
                        Biz - O'zbekistonda kichik biznesni rivojlantirish, tadbirkorlarni qo'llab-quvvatlash va ular uchun qulay ekotizim yaratishni o'z oldiga maqsad qilgan jamoamiz.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                
                {/* Mission Section */}
                <section className="mb-24">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="font-bold text-primary-green uppercase tracking-wider">Bizning Missiyamiz</span>
                            <h2 className="text-3xl font-heading font-bold text-dark-gray mt-2 mb-4">
                                Har bir tadbirkor uchun muvaffaqiyatga yo'l ochish
                            </h2>
                            <p className="text-medium-gray leading-relaxed">
                                "Kichik Biznes Uyushmasi" (KBU HUB) – bu O'zbekistondagi kichik biznes vakillari uchun yagona, universal raqamli platforma. Bizning asosiy vazifamiz - tadbirkorlik faoliyatining barcha bosqichlarida qonunchilik ma'lumotlari, moliyaviy vositalar, ta'lim resurslari va interaktiv xizmatlardan markazlashtirilgan holda foydalanishni ta'minlash orqali O'zbekistonda ishbilarmonlik muhitini yaxshilashdir.
                            </p>
                        </div>
                        <div className="p-4 bg-gradient-to-br from-primary-green/20 to-accent-gold/20 rounded-2xl">
                            <img 
                                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop" 
                                alt="Team collaboration" 
                                className="rounded-xl object-cover shadow-lg"
                            />
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="mb-24">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                         <span className="font-bold text-primary-green uppercase tracking-wider">Bizning Qadriyatlarimiz</span>
                        <h2 className="text-3xl font-heading font-bold text-dark-gray mt-2">
                           Bizni nima ilhomlantiradi
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map(value => (
                            <Card key={value.title} className="p-6 text-center">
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
                         <span className="font-bold text-primary-green uppercase tracking-wider">Bizning Maqsadlarimiz</span>
                        <h2 className="text-3xl font-heading font-bold text-dark-gray mt-2">
                           Kelajak uchun strategik rejalarimiz
                        </h2>
                    </div>
                    <Card className="p-8 bg-ultra-light-green border-primary-green/20 border">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {goals.map(goal => (
                                <div key={goal.text} className="flex items-start gap-4">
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