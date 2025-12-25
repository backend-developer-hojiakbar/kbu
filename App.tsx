import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './HomePage';
import ServicesPage from './components/ServicesPage';
import EducationPage from './components/EducationPage';
import Chatbot from './components/Chatbot';
import ServiceDetailPage from './components/ServiceDetailPage';
import AssistantPage from './components/AssistantPage';
import AboutPage from './components/AboutPage';
import AppealsPage from './components/AppealsPage';
import MembershipPage from './components/MembershipPage';
import MembershipGate from './components/MembershipGate';
import MembershipCertificate from './components/MembershipCertificate';
import BiznesYordamchiPage from './components/BiznesYordamchiPage';
import StartupMentorPage from './components/StartupMentorPage';
import LoginPage from './components/LoginPage'; // Add this import
import AdminPanel from './components/AdminPanel'; // Add this import
import { Page, Service, User } from './types';
import { useTranslation } from './utils/translation';
import AnnouncementBanner from './components/common/AnnouncementBanner';
import PublicOfferModal from './components/PublicOfferModal';
import AccessibilityPanel from './components/AccessibilityPanel';

const App: React.FC = () => {
  const { t } = useTranslation(); // Add translation hook
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  // Change to store service ID instead of the whole service object
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [assistantQuery, setAssistantQuery] = useState<string>('');
  
  // New state for membership and authentication
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showMembershipGate, setShowMembershipGate] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [serviceToAccess, setServiceToAccess] = useState<Service | null>(null);
  const [showOfferModal, setShowOfferModal] = useState(false);
  
  // Accessibility State
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState(0); // Steps: -2, -1, 0, 1, 2, 3, 4
  const [isAccessPanelOpen, setIsAccessPanelOpen] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem('offerAccepted');
    if (hasAccepted !== 'true') {
        setShowOfferModal(true);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle('high-contrast', isHighContrast);
  }, [isHighContrast]);

  useEffect(() => {
    const step = 0.1; // 0.1rem step
    document.documentElement.style.setProperty('--font-size-adjust', `${fontSize * step}rem`);
  }, [fontSize]);


  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setSelectedService(null);
    setSelectedServiceId(null);
    if (page !== Page.Assistant) {
      setAssistantQuery('');
    }
    window.scrollTo(0, 0);
  };
  
  const navigateToAssistant = (query: string) => {
    setAssistantQuery(query);
    navigateTo(Page.Assistant);
  };

  // Add this function to handle login success
  const handleLoginSuccess = (isAdmin: boolean) => {
    console.log('Login success called with isAdmin:', isAdmin);
    if (isAdmin) {
      // For admin users, we navigate to our custom admin panel
      console.log('Navigating to custom admin panel');
      setCurrentPage(Page.Admin);
    } else {
      // For regular users, we update the login state
      console.log('Setting logged in state and navigating to home');
      setIsLoggedIn(true);
      setCurrentPage(Page.Home);
    }
  };

  // Updated to work with service ID
  const selectService = (service: Service) => {
    if (isLoggedIn) {
      setCurrentPage(Page.Services);
      setSelectedServiceId(service.id);
      window.scrollTo(0, 0);
    } else {
      setServiceToAccess(service);
      setShowMembershipGate(true);
    }
  };

  const handleRegistrationSuccess = (user: User) => {
    setIsLoggedIn(true);
    setCurrentUser(user);
    setShowMembershipGate(false);
    setShowCertificate(true);
  };

  const handleMembershipRegistration = (user: User) => {
    setIsLoggedIn(true);
    setCurrentUser(user);
  };
  
  const handleCertificateContinue = () => {
    setShowCertificate(false);
    if (serviceToAccess) {
        // Automatically navigate to the service the user wanted to access
        setCurrentPage(Page.Services);
        setSelectedServiceId(serviceToAccess.id);
        setServiceToAccess(null);
        window.scrollTo(0, 0);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentPage(Page.Home);
  };

  const handleAcceptOffer = () => {
    localStorage.setItem('offerAccepted', 'true');
    setShowOfferModal(false);
  };

  const accessibilityHandlers = {
    toggleHighContrast: () => setIsHighContrast(prev => !prev),
    increaseFont: () => setFontSize(prev => Math.min(prev + 1, 4)),
    decreaseFont: () => setFontSize(prev => Math.max(prev - 1, -2)),
    resetAccessibility: () => {
        setFontSize(0);
        setIsHighContrast(false);
    },
  };

  const toggleAccessPanel = () => setIsAccessPanelOpen(prev => !prev);


  const renderPage = () => {
    switch (currentPage) {
      case Page.Admin: // Add this case
        return <AdminPanel navigateTo={navigateTo} onLogout={handleLogout} />;
      case Page.Login: // Add this case
        return <LoginPage navigateTo={navigateTo} onLoginSuccess={handleLoginSuccess} />;
      case Page.Home:
        return <HomePage navigateTo={navigateTo} onServiceSelect={selectService} navigateToAssistant={navigateToAssistant} />;
      case Page.Services:
        return selectedServiceId ? (
          <ServiceDetailPage serviceId={selectedServiceId} onBack={() => setSelectedServiceId(null)} />
        ) : (
          <ServicesPage onServiceSelect={selectService} />
        );
      case Page.Education:
        return <EducationPage />;
      case Page.BiznesYordamchi:
        return <BiznesYordamchiPage />;
      case Page.Appeals:
        return <AppealsPage />;
      case Page.Membership:
        return <MembershipPage 
                  onRegister={handleMembershipRegistration}
                  isLoggedIn={isLoggedIn}
                  currentUser={currentUser}
                  navigateTo={navigateTo}
               />;
      case Page.About:
        return <AboutPage />;
      case Page.Assistant:
        return <AssistantPage initialQuery={assistantQuery} />;
      case Page.StartupMentor:
        return <StartupMentorPage />;
      default:
        return <HomePage navigateTo={navigateTo} onServiceSelect={selectService} navigateToAssistant={navigateToAssistant} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-light-bg text-dark-gray font-sans">
      {showOfferModal && <PublicOfferModal onAccept={handleAcceptOffer} />}
      <AnnouncementBanner />
      <Header 
        activePage={currentPage} 
        navigateTo={navigateTo} 
        isLoggedIn={isLoggedIn}
        toggleAccessPanel={toggleAccessPanel} 
      />
      <main className="flex-grow">
        {showMembershipGate && <MembershipGate onSuccess={handleRegistrationSuccess} onClose={() => setShowMembershipGate(false)} />}
        {showCertificate && currentUser && <MembershipCertificate user={currentUser} onContinue={handleCertificateContinue} />}
        {renderPage()}
      </main>
      <Footer />
      <Chatbot navigateTo={navigateTo} />
      <AccessibilityPanel
        isOpen={isAccessPanelOpen}
        isHighContrast={isHighContrast}
        fontSize={fontSize}
        handlers={accessibilityHandlers}
      />
    </div>
  );
};

export default App;