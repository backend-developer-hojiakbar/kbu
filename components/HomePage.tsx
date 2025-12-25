import React, { useState, useRef, useEffect } from 'react';
import Button from './common/Button';
import Card from './common/Card';
import { Page, Service, ServiceCategory } from '../types';
import { 
  SearchIcon,
  BookOpenIcon,
  RocketLaunchIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  FlagIcon,
  GlobeEuropeAfricaIcon,
  LeafIcon,
  UsersIcon,
} from '../constants';
import { fetchFeaturedServices } from '../services/api';
import { useTranslation } from '../utils/translation'; // Added import

interface HomePageProps {
  navigateTo: (page: Page) => void;
  onServiceSelect: (service: Service) => void;
  navigateToAssistant: (query: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigateTo, onServiceSelect, navigateToAssistant }) => {
  const { t } = useTranslation(); // Added translation hook
  const [searchQuery, setSearchQuery] = useState('');
  const roadmapRef = useRef<HTMLDivElement>(null);
  const [isRoadmapVisible, setIsRoadmapVisible] = useState(false);
  const [featuredServices, setFeaturedServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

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

  const featuredServiceCategories = [
    ServiceCategory.START,
    ServiceCategory.FINANCE,
    ServiceCategory.LEGAL
  ];

  const roadmapSteps = [
    { 
      title: t("homepage.roadmap.steps.0.title"), 
      description: t("homepage.roadmap.steps.0.description"),
      icon: FlagIcon
    },
    { 
      title: t("homepage.roadmap.steps.1.title"), 
      description: t("homepage.roadmap.steps.1.description"),
      icon: LeafIcon
    },
    { 
      title: t("homepage.roadmap.steps.2.title"), 
      description: t("homepage.roadmap.steps.2.description"),
      icon: GlobeEuropeAfricaIcon
    },
    { 
      title: t("homepage.roadmap.steps.3.title"), 
      description: t("homepage.roadmap.steps.3.description"),
      icon: UsersIcon
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-green to-emerald-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 leading-tight">
              {t("homepage.hero.title")} <span className="text-accent-gold">{t("homepage.hero.subtitle")}</span>
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-10 max-w-3xl">
              {t("homepage.hero.description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => navigateTo(Page.Services)} 
                className="bg-accent-gold hover:bg-amber-600 text-dark-gray font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {t("homepage.hero.cta")}
              </Button>
              <Button 
                onClick={() => navigateToAssistant('')}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 border-2 border-white/30 hover:border-white/50"
              >
                {t("navigation.aiAssistant")}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-16 bg-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-center text-dark-gray mb-4">
              {t("homepage.search.title")}
            </h2>
            <p className="text-center text-medium-gray mb-10">
              {t("homepage.search.subtitle")}
            </p>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <SearchIcon className="w-6 h-6 text-gray-400" />
              </div>
              <input
                type="search"
                placeholder={t("homepage.search.placeholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    navigateToAssistant(searchQuery);
                  }
                }}
                className="w-full pl-16 pr-36 py-5 bg-white text-dark-gray border-2 border-gray-200 rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent text-lg placeholder-gray-500 transition-all"
                aria-label={t("homepage.search.label")}
              />
              <Button 
                onClick={() => searchQuery.trim() && navigateToAssistant(searchQuery)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary-green hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300"
              >
                {t("homepage.search.button")}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Business Roadmap Section */}
      <section ref={roadmapRef} className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-light-gray -z-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-dark-gray mb-4">{t("homepage.roadmap.title")}</h2>
            <p className="text-xl text-medium-gray">
              {t("homepage.roadmap.subtitle")}
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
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
                  {/* Icon */}
                  <div className="flex-shrink-0 mb-6 md:mb-0 md:mx-8 relative z-10">
                    <div className="w-24 h-24 rounded-full bg-primary-green/10 flex items-center justify-center">
                      <step.icon className="w-12 h-12 text-primary-green" />
                    </div>
                  </div>
                  
                  {/* Content */}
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
            <h2 className="text-4xl font-heading font-bold text-dark-gray mb-4">{t("homepage.services.title")}</h2>
            <p className="text-xl text-medium-gray">
              {t("homepage.services.subtitle")}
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
                      <service.icon className="w-9 h-9" />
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

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary-green to-emerald-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">{t("homepage.cta.title")}</h2>
          <p className="text-xl text-green-100 mb-10 max-w-3xl mx-auto">
            {t("homepage.cta.subtitle")}
          </p>
          <Button 
            onClick={() => navigateTo(Page.Membership)} 
            className="bg-accent-gold hover:bg-amber-600 text-dark-gray font-bold py-4 px-10 text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            {t("navigation.membership")}
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;