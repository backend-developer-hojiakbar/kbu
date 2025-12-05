import React, { useState, useRef, useEffect } from 'react';
import Button from './components/common/Button';
import Card from './components/common/Card';
import { Page, Service, ServiceCategory, NewsArticle } from './types';
import { 
  SearchIcon,
  FlagIcon,
  GlobeEuropeAfricaIcon,
  LeafIcon,
  UsersIcon,
} from './constants';
import { fetchFeaturedServices, fetchNews, fetchPartners, fetchTestimonials } from './services/api';

interface HomePageProps {
  navigateTo: (page: Page) => void;
  onServiceSelect: (service: Service) => void;
  navigateToAssistant: (query: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigateTo, onServiceSelect, navigateToAssistant }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const roadmapRef = useRef<HTMLDivElement>(null);
  const [isRoadmapVisible, setIsRoadmapVisible] = useState(false);
  const [featuredServices, setFeaturedServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [partners, setPartners] = useState<any[]>([]);
  const [partnersLoading, setPartnersLoading] = useState(true);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);

  // API yuklash qismlari (o'zgarishsiz qoldirildi)
  useEffect(() => {
    const loadFeaturedServices = async () => {
      try {
        const services = await fetchFeaturedServices();
        setFeaturedServices(services);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch featured services:', error);
        setLoading(false);
      }
    };
    loadFeaturedServices();
  }, []);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const news = await fetchNews();
        setNewsArticles(news);
        setNewsLoading(false);
      } catch (error) {
        console.error('Failed to fetch news:', error);
        setNewsLoading(false);
      }
    };
    loadNews();
  }, []);

  useEffect(() => {
    const loadPartners = async () => {
      try {
        const partnerData = await fetchPartners();
        setPartners(partnerData);
        setPartnersLoading(false);
      } catch (error) {
        console.error('Failed to fetch partners:', error);
        setPartnersLoading(false);
      }
    };
    loadPartners();
  }, []);

  useEffect(() => {
    const loadTestimonials = async () => {
      try {
        const testimonialData = await fetchTestimonials();
        setTestimonials(testimonialData);
        setTestimonialsLoading(false);
      } catch (error) {
        console.error('Failed to fetch testimonials:', error);
        setTestimonialsLoading(false);
      }
    };
    loadTestimonials();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                setIsRoadmapVisible(true);
                observer.unobserve(entry.target);
            }
        },
        { threshold: 0.4 }
    );
    if (roadmapRef.current) {
        observer.observe(roadmapRef.current);
    }
    return () => {
        if (roadmapRef.current) {
            observer.unobserve(roadmapRef.current);
        }
    };
  }, []);

  const roadmapSteps = [
    { 
      title: "Ro'yxatdan o'tish", 
      description: "Biznesingizni onlayn tarzda ro'yxatdan o'tkazing va kerakli hujjatlarni oling.",
      icon: FlagIcon
    },
    { 
      title: "Soliq rejalashtirish", 
      description: "Optimal soliq sxemasini tanlang va moliyaviy rejalashtirish bo'yicha maslahat oling.",
      icon: LeafIcon
    },
    { 
      title: "Bozorga kirish", 
      description: "Mijozlarni jalb qilish, marketing va sotuvlar strategiyasini ishlab chiqing.",
      icon: GlobeEuropeAfricaIcon
    },
    { 
      title: "Kengaytirish", 
      description: "Biznesingizni kengaytirish, jamoa yig'ish va investitsiya jalb qilish.",
      icon: UsersIcon
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/asosiybanner.jpg)' }}></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 py-64 sm:py-100 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 leading-tight">
              O'zbekiston tadbirkorlari uchun <span className="text-accent-gold">raqamli yordamchi</span>
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-10 max-w-3xl">
              Biznesingizni boshlash, rivojlantirish va kengaytirish uchun barcha kerakli xizmatlar bir joyda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => navigateTo(Page.Services)} 
                className="bg-accent-gold hover:bg-amber-600 text-dark-gray font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Xizmatlardan foydalanish
              </Button>
              <Button 
                onClick={() => navigateToAssistant('')}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 border-2 border-white/30 hover:border-white/50"
              >
                AI Yordamchiga murojaat
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SEARCH QISMI (TUZATILDI) --- */}
      <section className="py-16 bg-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-center text-dark-gray mb-4">
              Qayerdan boshlashni bilmasangiz...
            </h2>
            <p className="text-center text-medium-gray mb-10">
              Savolingizni yozing - AI yordamchi sizga mos xizmatlarni tavsiya etadi
            </p>
            
            <div className="relative max-w-4xl mx-auto">
              {/* Ikonka chap tomonda */}
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none z-10">
                <SearchIcon className="w-6 h-6 text-gray-400" />
              </div>
              
              <input
                type="search"
                placeholder="Masalan: 'Biznesni ro'yxatdan o'tkazish', 'Soliq hisoboti', 'Kredit olish'..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    navigateToAssistant(searchQuery);
                  }
                }}
                // DIQQAT: pr-40 qo'shildi (Button uchun joy)
                className="w-full pl-16 py-5 bg-white text-dark-gray border-2 border-gray-200 rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent text-lg placeholder-gray-500 transition-all pr-40 relative z-0"
                aria-label="Savol yoki kalit so'z kiriting"
              />
              
              {/* BUTTON TUZATILDI: right-2 va markazlashtirish */}
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10">
                <Button 
                  onClick={() => searchQuery.trim() && navigateToAssistant(searchQuery)}
                  className="bg-primary-green hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded-xl transition-all duration-300 h-12 flex items-center justify-center shadow-md"
                >
                  Izlash
                </Button>
              </div>
            </div>
            
          </div>
        </div>
      </section>
      {/* --- SEARCH QISMI TUGADI --- */}

      {/* Business Roadmap Section */}
      <section ref={roadmapRef} className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-light-gray -z-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-dark-gray mb-4">Biznesingizni rivojlantirish yo'riqnomasi</h2>
            <p className="text-xl text-medium-gray">
              Har bir bosqichda sizga yordam beradigan xizmatlar bilan tanishing
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-200 z-0 hidden md:block"></div>
            
            <div className="space-y-12 md:space-y-0">
              {roadmapSteps.map((step, index) => (
                <div 
                  key={index} 
                  className={`relative flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } ${isRoadmapVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex-shrink-0 mb-6 md:mb-0 md:mx-8 relative z-10">
                    <div className="w-24 h-24 rounded-full bg-primary-green/10 flex items-center justify-center">
                      <step.icon className="w-12 h-12 text-primary-green" />
                    </div>
                  </div>
                  
                  <div className={`flex-grow ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'} text-center md:text-left`}>
                    <h3 className="text-2xl font-heading font-bold text-dark-gray mb-3">{step.title}</h3>
                    <p className="text-medium-gray text-lg">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-24 bg-white/70">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-dark-gray mb-4">Ommabop Xizmatlar</h2>
            <p className="text-xl text-medium-gray">
              Tadbirkorlar tomonidan eng ko'p foydalaniladigan xizmatlar bilan tanishing va biznesingizni bugunoq optimallashtiring.
            </p>
          </div>
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-green"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredServices.slice(0, 6).map((service, index) => (
                <Card key={service.id} onClick={() => onServiceSelect(service)} className="p-8 flex flex-col h-full animate-fade-in-up" style={{animationDelay: `${index * 100}ms`}}>
                  <div className="flex items-center gap-5 mb-5">
                    <div className="bg-ultra-light-green text-primary-green rounded-xl p-4">
                      {service.icon && <service.icon className="w-9 h-9" />}
                    </div>
                    <h3 className="text-xl font-heading font-bold text-dark-gray leading-tight">{service.title}</h3>
                  </div>
                  <p className="text-medium-gray text-base flex-grow">{service.description}</p>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Success Summit Section */}
      <section className="py-24 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-bold text-dark-gray mb-4">Biznesingizni Muvaffaqiyat Cho'qqisiga Olib Chiqing</h2>
              <p className="text-xl text-medium-gray max-w-3xl mx-auto">
                O'zbekiston tadbirkorlari uchun maxsus ishlab chiqilgan strategik yo'riqnoma - biznesingizni keyingi bosqichga olib chiqish uchun.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
                  <h3 className="text-3xl font-heading font-bold text-dark-gray mb-6">Uch oddiy qadamda muvaffaqiyat sari</h3>
                  
                  <div className="space-y-8">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-green/10 flex items-center justify-center mr-6">
                        <span className="text-primary-green font-heading font-bold text-xl">1</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-heading font-bold text-dark-gray mb-2">Baholash va Tashxis</h4>
                        <p className="text-medium-gray">
                          Biznesingizning joriy holatini tahlil qilamiz, kuchli va zaif tomonlarini aniqlaymiz.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-green/10 flex items-center justify-center mr-6">
                        <span className="text-primary-green font-heading font-bold text-xl">2</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-heading font-bold text-dark-gray mb-2">Strategik Rejalashtirish</h4>
                        <p className="text-medium-gray">
                          Maqsadlaringizga mos keladigan individual rivojlanish strategiyasini ishlab chiqamiz.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-green/10 flex items-center justify-center mr-6">
                        <span className="text-primary-green font-heading font-bold text-xl">3</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-heading font-bold text-dark-gray mb-2">Amalga Oshirish va Nazorat</h4>
                        <p className="text-medium-gray">
                          Rejalashtirilgan choralarni amalga oshiramiz va natijalarni muntazam nazorat qilamiz.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => navigateTo(Page.StartupMentor)}
                    className="mt-10 bg-gradient-to-r from-primary-green to-emerald-700 hover:from-emerald-700 hover:to-primary-green text-white font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Batafsil ma'lumot oling
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute -top-6 -right-6 w-64 h-64 bg-accent-gold/20 rounded-full blur-3xl"></div>
                  <div className="relative bg-gradient-to-br from-primary-green to-emerald-700 rounded-3xl shadow-2xl overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop" 
                      alt="Biznes muvaffaqiyat strategiyasi" 
                      className="w-full h-auto object-cover opacity-90"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials, Partners, News qismlari o'zgarishsiz qoldirildi (joy tejash uchun) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-4xl font-heading font-bold text-dark-gray mb-4">Mijozlarimiz biz haqimizda</h2>
                <p className="text-xl text-medium-gray">O'zbekiston tadbirkorlari bizning platformamizdan qanday foydalanayotganini bilib oling</p>
            </div>
            {testimonialsLoading ? (
                 <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-green"></div></div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card key={testimonial.id} className="p-8 bg-light-gray rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                             <div className="flex items-center mb-6">
                                <div className="w-16 h-16 rounded-full bg-primary-green/10 flex items-center justify-center mr-4">
                                  {testimonial.avatar ? <img src={`http://127.0.0.1:8000${testimonial.avatar}`} alt={testimonial.client_name} className="w-12 h-12 rounded-full object-cover" /> : <span className="text-primary-green font-heading font-bold text-2xl">{testimonial.client_name.charAt(0)}</span>}
                                </div>
                                <div><h4 className="font-heading font-bold text-dark-gray text-lg">{testimonial.client_name}</h4><p className="text-medium-gray text-sm">{testimonial.client_position}</p></div>
                             </div>
                             <p className="text-medium-gray italic">{testimonial.testimonial_text}</p>
                        </Card>
                    ))}
                </div>
            )}
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center max-w-3xl mx-auto mb-20"><h2 className="text-4xl font-heading font-bold text-dark-gray mb-4">Bizning Ishonchli Hamkorlarimiz</h2></div>
             {partnersLoading ? <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-green"></div></div> : 
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">{partners.map((partner) => (<div key={partner.id} className="flex justify-center"><div className="bg-white p-6 rounded-2xl shadow-md w-32 h-32 flex items-center justify-center">{partner.logo ? <img src={`http://127.0.0.1:8000${partner.logo}`} alt={partner.name} className="max-w-full max-h-full object-contain" /> : <span className="text-2xl font-bold text-primary-green">{partner.name.substring(0, 3)}</span>}</div></div>))}</div>}
          </div>
      </section>

      <section className="py-24 bg-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-dark-gray mb-4">So'nggi Yangiliklar</h2>
          </div>
          {newsLoading ? (
            <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-green"></div></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsArticles.slice(0, 3).map((article, index) => (
                <Card key={article.id} className="overflow-hidden animate-fade-in-up" style={{animationDelay: `${index * 100}ms`}}>
                   <div className="h-48 overflow-hidden"><img src={`http://127.0.0.1:8000${article.image}`} alt={article.title} className="w-full h-full object-cover" /></div>
                   <div className="p-6">
                      <h3 className="text-xl font-heading font-bold text-dark-gray mb-3">{article.title}</h3>
                      <p className="text-medium-gray mb-4">{article.excerpt}</p>
                      <Button onClick={() => navigateTo(Page.News)} className="text-primary-green font-bold">Batafsil o'qish →</Button>
                   </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default HomePage;