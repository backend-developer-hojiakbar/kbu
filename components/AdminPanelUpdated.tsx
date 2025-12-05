import React, { useState, useEffect } from 'react';
import { Page, Service, NewsArticle, EducationResource, User, ServiceCategory } from '../types';
import Button from './common/Button';
import * as api from '../services/api';

interface AdminPanelProps {
  navigateTo: (page: Page) => void;
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ navigateTo, onLogout }) => {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'services' | 'news' | 'education' | 'users' | 'partners' | 'testimonials' | 'appeals' | 'chat'
  >('dashboard');
  
  // Data states
  const [services, setServices] = useState<Service[]>([]);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [educationResources, setEducationResources] = useState<EducationResource[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [partners, setPartners] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [appeals, setAppeals] = useState<any[]>([]);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  
  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Form states
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [serviceForm, setServiceForm] = useState<Omit<Service, 'id'> & { id?: string }>({
    title: '',
    description: '',
    category: ServiceCategory.START,
    detailedInfoContent: '',
    consultationAvailable: false,
    toolComponent: ''
  });
  
  const [showNewsForm, setShowNewsForm] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsArticle | null>(null);
  const [newsForm, setNewsForm] = useState<Omit<NewsArticle, 'id'> & { id?: string }>({
    title: '',
    category: '',
    publishDate: new Date().toISOString().split('T')[0],
    imageUrl: '',
    excerpt: '',
    image: null
  });
  
  const [showEducationForm, setShowEducationForm] = useState(false);
  const [editingEducation, setEditingEducation] = useState<EducationResource | null>(null);
  const [educationForm, setEducationForm] = useState<Omit<EducationResource, 'id'> & { id?: string }>({
    title: '',
    description: ''
  });
  
  // User form states
  const [showUserForm, setShowUserForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userForm, setUserForm] = useState<Omit<User, 'id'> & { id?: string }>({
    fullName: '',
    stir: '',
    phone: '',
    organizationName: ''
  });
  
  // Partner form states
  const [showPartnerForm, setShowPartnerForm] = useState(false);
  const [editingPartner, setEditingPartner] = useState<any | null>(null);
  const [partnerForm, setPartnerForm] = useState<any>({
    name: '',
    website_url: '',
    description: '',
    logo: null
  });
  
  // Testimonial form states
  const [showTestimonialForm, setShowTestimonialForm] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<any | null>(null);
  const [testimonialForm, setTestimonialForm] = useState<any>({
    client_name: '',
    client_position: '',
    company_name: '',
    testimonial_text: '',
    rating: 5,
    avatar: null
  });
  
  // Appeal form states
  const [showAppealForm, setShowAppealForm] = useState(false);
  const [editingAppeal, setEditingAppeal] = useState<any | null>(null);
  const [appealForm, setAppealForm] = useState<any>({
    full_name: '',
    organization: '',
    stir: '',
    phone: '',
    email: '',
    appeal_type: 'Taklif',
    subject: '',
    message: '',
    file: null
  });

  // Fetch all data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch all data in parallel
      const [
        servicesData,
        newsData,
        educationData,
        usersData,
        partnersData,
        testimonialsData,
        appealsData,
        chatData
      ] = await Promise.all([
        api.fetchServices(),
        api.fetchNews(),
        api.fetchEducationResources(),
        api.fetchUsers(),
        api.fetchPartners(),
        api.fetchTestimonials(),
        api.fetchAppeals(),
        api.fetchChatMessages()
      ]);
      
      setServices(servicesData);
      setNewsArticles(newsData);
      setEducationResources(educationData);
      setUsers(usersData);
      setPartners(partnersData);
      setTestimonials(testimonialsData);
      setAppeals(appealsData);
      setChatMessages(chatData);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Ma\'lumotlarni yuklashda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  // Service CRUD operations
  const handleAddService = () => {
    setEditingService(null);
    setServiceForm({
      title: '',
      description: '',
      category: ServiceCategory.START,
      detailedInfoContent: '',
      consultationAvailable: false,
      toolComponent: ''
    });
    setShowServiceForm(true);
  };

  const handleEditService = (service: Service) => {
    setEditingService(service);
    setServiceForm({
      title: service.title,
      description: service.description,
      category: service.category,
      detailedInfoContent: service.detailedInfoContent || '',
      consultationAvailable: service.consultationAvailable || false,
      toolComponent: service.toolComponent || ''
    });
    setShowServiceForm(true);
  };

  const handleDeleteService = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu xizmatni o\'chirmoqchimisiz?')) {
      try {
        await api.deleteService(id);
        setServices(services.filter(service => service.id !== id));
      } catch (err) {
        console.error('Error deleting service:', err);
        setError('Xizmatni o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleSaveService = async () => {
    try {
      if (editingService) {
        // Update existing service
        const updatedService = await api.updateService(editingService.id, serviceForm);
        setServices(services.map(s => s.id === editingService.id ? updatedService : s));
      } else {
        // Create new service
        const newService = await api.createService({ ...serviceForm, id: Date.now().toString() });
        setServices([...services, newService]);
      }
      closeForms();
    } catch (err) {
      console.error('Error saving service:', err);
      setError('Xizmatni saqlashda xatolik yuz berdi');
    }
  };

  // News CRUD operations
  const handleAddNews = () => {
    setEditingNews(null);
    setNewsForm({
      title: '',
      category: '',
      publishDate: new Date().toISOString().split('T')[0],
      imageUrl: '',
      excerpt: '',
      image: null
    });
    setShowNewsForm(true);
  };

  const handleEditNews = (news: NewsArticle) => {
    setEditingNews(news);
    setNewsForm({
      title: news.title,
      category: news.category,
      publishDate: news.publishDate,
      imageUrl: news.imageUrl,
      excerpt: news.excerpt,
      image: null
    });
    setShowNewsForm(true);
  };

  const handleDeleteNews = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu yangilikni o\'chirmoqchimisiz?')) {
      try {
        await api.deleteNews(id);
        setNewsArticles(newsArticles.filter(news => news.id !== id));
      } catch (err) {
        console.error('Error deleting news:', err);
        setError('Yangilikni o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleSaveNews = async () => {
    try {
      if (editingNews) {
        // Update existing news
        const updatedNews = await api.updateNews(editingNews.id, newsForm);
        setNewsArticles(newsArticles.map(n => n.id === editingNews.id ? updatedNews : n));
      } else {
        // Create new news
        const newNews = await api.createNews({ ...newsForm, id: Date.now().toString() });
        setNewsArticles([...newsArticles, newNews]);
      }
      closeForms();
    } catch (err) {
      console.error('Error saving news:', err);
      setError('Yangilikni saqlashda xatolik yuz berdi');
    }
  };

  // Education CRUD operations
  const handleAddEducation = () => {
    setEditingEducation(null);
    setEducationForm({
      title: '',
      description: ''
    });
    setShowEducationForm(true);
  };

  const handleEditEducation = (education: EducationResource) => {
    setEditingEducation(education);
    setEducationForm({
      title: education.title,
      description: education.description
    });
    setShowEducationForm(true);
  };

  const handleDeleteEducation = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu ta\'lim resursini o\'chirmoqchimisiz?')) {
      try {
        await api.deleteEducationResource(id);
        setEducationResources(educationResources.filter(edu => edu.id !== id));
      } catch (err) {
        console.error('Error deleting education:', err);
        setError('Ta\'lim resursini o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleSaveEducation = async () => {
    try {
      if (editingEducation) {
        // Update existing education resource
        const updatedEducation = await api.updateEducationResource(editingEducation.id, educationForm);
        setEducationResources(educationResources.map(e => e.id === editingEducation.id ? updatedEducation : e));
      } else {
        // Create new education resource
        const newEducation = await api.createEducationResource({ ...educationForm, id: Date.now().toString() });
        setEducationResources([...educationResources, newEducation]);
      }
      closeForms();
    } catch (err) {
      console.error('Error saving education:', err);
      setError('Ta\'lim resursini saqlashda xatolik yuz berdi');
    }
  };

  // User CRUD operations
  const handleAddUser = () => {
    setEditingUser(null);
    setUserForm({
      fullName: '',
      stir: '',
      phone: '',
      organizationName: ''
    });
    setShowUserForm(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setUserForm({
      fullName: user.fullName,
      stir: user.stir,
      phone: user.phone,
      organizationName: user.organizationName
    });
    setShowUserForm(true);
  };

  const handleDeleteUser = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu foydalanuvchini o\'chirmoqchimisiz?')) {
      try {
        await api.deleteUser(id);
        setUsers(users.filter(user => user.id !== id));
      } catch (err) {
        console.error('Error deleting user:', err);
        setError('Foydalanuvchini o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleSaveUser = async () => {
    try {
      if (editingUser) {
        // Update existing user
        const updatedUser = await api.updateUser(editingUser.id, userForm);
        setUsers(users.map(u => u.id === editingUser.id ? updatedUser : u));
      } else {
        // Create new user
        const newUser = await api.registerUser(userForm);
        setUsers([...users, newUser]);
      }
      closeForms();
    } catch (err) {
      console.error('Error saving user:', err);
      setError('Foydalanuvchini saqlashda xatolik yuz berdi');
    }
  };

  // Partner CRUD operations
  const handleAddPartner = () => {
    setEditingPartner(null);
    setPartnerForm({
      name: '',
      website_url: '',
      description: '',
      logo: null
    });
    setShowPartnerForm(true);
  };

  const handleEditPartner = (partner: any) => {
    setEditingPartner(partner);
    setPartnerForm({
      name: partner.name,
      website_url: partner.website_url || '',
      description: partner.description || '',
      logo: null
    });
    setShowPartnerForm(true);
  };

  const handleDeletePartner = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu hamkorni o\'chirmoqchimisiz?')) {
      try {
        await api.deletePartner(id);
        setPartners(partners.filter(partner => partner.id !== id));
      } catch (err) {
        console.error('Error deleting partner:', err);
        setError('Hamkorni o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleSavePartner = async () => {
    try {
      if (editingPartner) {
        // Update existing partner
        const updatedPartner = await api.updatePartner(editingPartner.id, partnerForm);
        setPartners(partners.map(p => p.id === editingPartner.id ? updatedPartner : p));
      } else {
        // Create new partner
        const newPartner = await api.createPartner({ ...partnerForm, id: `PRT-${Date.now()}` });
        setPartners([...partners, newPartner]);
      }
      closeForms();
    } catch (err) {
      console.error('Error saving partner:', err);
      setError('Hamkorni saqlashda xatolik yuz berdi');
    }
  };

  // Testimonial CRUD operations
  const handleAddTestimonial = () => {
    setEditingTestimonial(null);
    setTestimonialForm({
      client_name: '',
      client_position: '',
      company_name: '',
      testimonial_text: '',
      rating: 5,
      avatar: null
    });
    setShowTestimonialForm(true);
  };

  const handleEditTestimonial = (testimonial: any) => {
    setEditingTestimonial(testimonial);
    setTestimonialForm({
      client_name: testimonial.client_name,
      client_position: testimonial.client_position || '',
      company_name: testimonial.company_name || '',
      testimonial_text: testimonial.testimonial_text,
      rating: testimonial.rating,
      avatar: null
    });
    setShowTestimonialForm(true);
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu fikrni o\'chirmoqchimisiz?')) {
      try {
        await api.deleteTestimonial(id);
        setTestimonials(testimonials.filter(testimonial => testimonial.id !== id));
      } catch (err) {
        console.error('Error deleting testimonial:', err);
        setError('Fikrni o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleSaveTestimonial = async () => {
    try {
      if (editingTestimonial) {
        // Update existing testimonial
        const updatedTestimonial = await api.updateTestimonial(editingTestimonial.id, testimonialForm);
        setTestimonials(testimonials.map(t => t.id === editingTestimonial.id ? updatedTestimonial : t));
      } else {
        // Create new testimonial
        const newTestimonial = await api.createTestimonial({ ...testimonialForm, id: `TST-${Date.now()}` });
        setTestimonials([...testimonials, newTestimonial]);
      }
      closeForms();
    } catch (err) {
      console.error('Error saving testimonial:', err);
      setError('Fikrni saqlashda xatolik yuz berdi');
    }
  };

  // Appeal CRUD operations
  const handleAddAppeal = () => {
    setEditingAppeal(null);
    setAppealForm({
      full_name: '',
      organization: '',
      stir: '',
      phone: '',
      email: '',
      appeal_type: 'Taklif',
      subject: '',
      message: '',
      file: null
    });
    setShowAppealForm(true);
  };

  const handleEditAppeal = (appeal: any) => {
    setEditingAppeal(appeal);
    setAppealForm({
      full_name: appeal.full_name,
      organization: appeal.organization || '',
      stir: appeal.stir || '',
      phone: appeal.phone,
      email: appeal.email || '',
      appeal_type: appeal.appeal_type,
      subject: appeal.subject,
      message: appeal.message,
      file: null
    });
    setShowAppealForm(true);
  };

  const handleDeleteAppeal = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu murojaatni o\'chirmoqchimisiz?')) {
      try {
        await api.deleteAppeal(id);
        setAppeals(appeals.filter(appeal => appeal.id !== id));
      } catch (err) {
        console.error('Error deleting appeal:', err);
        setError('Murojaatni o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleSaveAppeal = async () => {
    try {
      if (editingAppeal) {
        // Update existing appeal
        const updatedAppeal = await api.updateAppeal(editingAppeal.id, appealForm);
        setAppeals(appeals.map(a => a.id === editingAppeal.id ? updatedAppeal : a));
      } else {
        // Create new appeal
        const newAppeal = await api.createAppeal({ ...appealForm, id: `APL-${Date.now()}` });
        setAppeals([...appeals, newAppeal]);
      }
      closeForms();
    } catch (err) {
      console.error('Error saving appeal:', err);
      setError('Murojaatni saqlashda xatolik yuz berdi');
    }
  };

  // Handle file changes for forms
  const handleNewsImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNewsForm({ ...newsForm, image: file });
    }
  };

  const handlePartnerLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPartnerForm({ ...partnerForm, logo: file });
    }
  };

  const handleTestimonialAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setTestimonialForm({ ...testimonialForm, avatar: file });
    }
  };

  const handleAppealFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAppealForm({ ...appealForm, file: file });
    }
  };

  // Close all forms
  const closeForms = () => {
    setShowServiceForm(false);
    setEditingService(null);
    setShowNewsForm(false);
    setEditingNews(null);
    setShowEducationForm(false);
    setEditingEducation(null);
    setShowUserForm(false);
    setEditingUser(null);
    setShowPartnerForm(false);
    setEditingPartner(null);
    setShowTestimonialForm(false);
    setEditingTestimonial(null);
    setShowAppealForm(false);
    setEditingAppeal(null);
  };

  // Refresh data
  const handleRefresh = () => {
    fetchData();
  };

  // Render stat cards with modern styling
  const renderStatCard = (title: string, value: number, icon: string) => (
    <div className="glass-card p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="flex items-center">
        <div className="p-3 rounded-xl bg-primary-green/10 text-primary-green">
          <span className="text-2xl">{icon}</span>
        </div>
        <div className="ml-4">
          <h3 className="text-lg font-medium text-gray-900">{title}</h3>
          <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
      </div>
    </div>
  );

  // Render data table with modern styling
  const renderDataTable = (title: string, data: any[], columns: { key: string; label: string }[], onEdit: (item: any) => void, onDelete: (id: string) => void, onAdd?: () => void) => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={handleRefresh}>
            Yangilash
          </Button>
          {onAdd && (
            <Button variant="primary" onClick={onAdd}>
              Yangi qo'shish
            </Button>
          )}
        </div>
      </div>
      
      <div className="glass-card rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50/50">
              <tr>
                {columns.map((column) => (
                  <th key={column.key} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {column.label}
                  </th>
                ))}
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Harakatlar
                </th>
              </tr>
            </thead>
            <tbody className="bg-white/30 divide-y divide-gray-200">
              {data.map((item, index) => (
                <tr key={item.id} className={index % 2 === 0 ? 'bg-white/20' : 'bg-white/40'}>
                  {columns.map((column) => (
                    <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {typeof item[column.key] === 'string' && item[column.key].length > 50 
                        ? `${item[column.key].substring(0, 50)}...` 
                        : item[column.key]}
                    </td>
                  ))}
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => onEdit(item)}
                      className="text-indigo-600 hover:text-indigo-900 mr-4 transition-colors duration-200"
                    >
                      Tahrirlash
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:text-red-900 transition-colors duration-200"
                    >
                      O'chirish
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-light-bg to-ultra-light-green p-4 md:p-8">
      {/* Admin Header */}
      <header className="glass-card rounded-2xl shadow-xl border border-gray-100 sticky top-4 z-10 mb-8">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-3xl font-heading font-bold text-dark-gray bg-gradient-to-r from-primary-green to-dark-green bg-clip-text text-transparent">
            Administrator Paneli
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 font-medium hidden sm:block">Admin Foydalanuvchi</span>
            <Button variant="outline" size="sm" onClick={onLogout}>
              Chiqish
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="glass-card rounded-2xl p-2 shadow-lg border border-gray-100">
          <nav className="flex flex-wrap gap-2 overflow-x-auto py-2">
            {[
              { id: 'dashboard', label: 'Boshqaruv paneli' },
              { id: 'services', label: 'Xizmatlar' },
              { id: 'news', label: 'Yangiliklar' },
              { id: 'education', label: "Ta'lim resurslari" },
              { id: 'users', label: 'Foydalanuvchilar' },
              { id: 'partners', label: 'Hamkorlar' },
              { id: 'testimonials', label: 'Fikrlar' },
              { id: 'appeals', label: 'Murojaatlar' },
              { id: 'chat', label: 'Chat xabarlar' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl font-heading font-semibold text-sm transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-primary-green to-dark-green text-white shadow-md transform scale-105'
                    : 'text-gray-600 hover:bg-gray-100/50 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto">
        <div className="glass-card rounded-2xl shadow-xl border border-gray-100 overflow-hidden p-6">
          {error && (
            <div className="mb-6 p-4 bg-red-50/80 text-red-700 rounded-xl border border-red-200 shadow-sm">
              <div className="flex justify-between items-center">
                <span>{error}</span>
                <button 
                  onClick={() => setError(null)} 
                  className="text-red-900 hover:text-red-800 font-bold text-xl"
                >
                  ×
                </button>
              </div>
            </div>
          )}

          {loading && (
            <div className="flex justify-center my-12">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-green"></div>
            </div>
          )}

          {/* Dashboard Tab */}
          {!loading && activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-900">Boshqaruv paneli</h2>
                <Button variant="outline" onClick={handleRefresh}>
                  Yangilash
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {renderStatCard("Xizmatlar", services.length, "🔧")}
                {renderStatCard("Yangiliklar", newsArticles.length, "📰")}
                {renderStatCard("Ta'lim resurslari", educationResources.length, "📚")}
                {renderStatCard("Foydalanuvchilar", users.length, "👥")}
                {renderStatCard("Hamkorlar", partners.length, "🤝")}
                {renderStatCard("Fikrlar", testimonials.length, "💬")}
                {renderStatCard("Murojaatlar", appeals.length, "📩")}
                {renderStatCard("Chat xabarlar", chatMessages.length, "💬")}
              </div>
              
              <div className="glass-card rounded-2xl p-6 mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Tezkor statistika</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-primary-green/10 to-dark-green/10 p-4 rounded-xl">
                    <p className="text-sm text-gray-600">Bugun qo'shilgan foydalanuvchilar</p>
                    <p className="text-2xl font-bold text-dark-green">12</p>
                  </div>
                  <div className="bg-gradient-to-br from-accent-gold/10 to-yellow-600/10 p-4 rounded-xl">
                    <p className="text-sm text-gray-600">Yangi murojaatlar</p>
                    <p className="text-2xl font-bold text-yellow-600">5</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-500/10 to-indigo-600/10 p-4 rounded-xl">
                    <p className="text-sm text-gray-600">Faol chatlar</p>
                    <p className="text-2xl font-bold text-indigo-600">3</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Services Tab */}
          {!loading && activeTab === 'services' && renderDataTable(
            "Xizmatlar",
            services,
            [
              { key: 'title', label: 'Nomi' },
              { key: 'category', label: 'Kategoriya' },
              { key: 'description', label: 'Tavsif' }
            ],
            handleEditService,
            handleDeleteService,
            handleAddService
          )}

          {/* News Tab */}
          {!loading && activeTab === 'news' && renderDataTable(
            "Yangiliklar",
            newsArticles,
            [
              { key: 'title', label: 'Sarlavha' },
              { key: 'category', label: 'Kategoriya' },
              { key: 'publishDate', label: 'Chop etilgan sana' },
              { key: 'excerpt', label: 'Qisqacha mazmuni' }
            ],
            handleEditNews,
            handleDeleteNews,
            handleAddNews
          )}

          {/* Education Resources Tab */}
          {!loading && activeTab === 'education' && renderDataTable(
            "Ta'lim resurslari",
            educationResources,
            [
              { key: 'title', label: 'Nomi' },
              { key: 'description', label: 'Tavsif' }
            ],
            handleEditEducation,
            handleDeleteEducation,
            handleAddEducation
          )}

          {/* Users Tab */}
          {!loading && activeTab === 'users' && renderDataTable(
            "Foydalanuvchilar",
            users,
            [
              { key: 'fullName', label: 'To\'liq ismi' },
              { key: 'stir', label: 'STIR' },
              { key: 'phone', label: 'Telefon' },
              { key: 'organizationName', label: 'Tashkilot nomi' }
            ],
            handleEditUser,
            handleDeleteUser,
            handleAddUser
          )}

          {/* Partners Tab */}
          {!loading && activeTab === 'partners' && renderDataTable(
            "Hamkorlar",
            partners,
            [
              { key: 'name', label: 'Nomi' },
              { key: 'website_url', label: 'Veb-sayt' },
              { key: 'description', label: 'Tavsif' }
            ],
            handleEditPartner,
            handleDeletePartner,
            handleAddPartner
          )}

          {/* Testimonials Tab */}
          {!loading && activeTab === 'testimonials' && renderDataTable(
            "Fikrlar",
            testimonials,
            [
              { key: 'client_name', label: 'Mijoz ismi' },
              { key: 'company_name', label: 'Kompaniya' },
              { key: 'testimonial_text', label: 'Fikr matni' },
              { key: 'rating', label: 'Reyting' }
            ],
            handleEditTestimonial,
            handleDeleteTestimonial,
            handleAddTestimonial
          )}

          {/* Appeals Tab */}
          {!loading && activeTab === 'appeals' && renderDataTable(
            "Murojaatlar",
            appeals,
            [
              { key: 'full_name', label: 'Ism' },
              { key: 'subject', label: 'Mavzu' },
              { key: 'appeal_type', label: 'Tur' },
              { key: 'message', label: 'Xabar' }
            ],
            handleEditAppeal,
            handleDeleteAppeal,
            handleAddAppeal
          )}

          {/* Chat Messages Tab */}
          {!loading && activeTab === 'chat' && renderDataTable(
            "Chat xabarlar",
            chatMessages,
            [
              { key: 'sender', label: 'Yuboruvchi' },
              { key: 'text', label: 'Matn' },
              { key: 'created_at', label: 'Sana' }
            ],
            () => {},
            () => {},
            undefined
          )}
        </div>
      </main>

      {/* User Form Modal */}
      {showUserForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingUser ? 'Foydalanuvchini tahrirlash' : 'Yangi foydalanuvchi qo\'shish'}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveUser();
              }}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="userFullName" className="block text-sm font-medium text-gray-700 mb-1">
                      To'liq ism
                    </label>
                    <input
                      type="text"
                      id="userFullName"
                      value={userForm.fullName}
                      onChange={(e) => setUserForm({...userForm, fullName: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="userStir" className="block text-sm font-medium text-gray-700 mb-1">
                      STIR
                    </label>
                    <input
                      type="text"
                      id="userStir"
                      value={userForm.stir}
                      onChange={(e) => setUserForm({...userForm, stir: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="userPhone" className="block text-sm font-medium text-gray-700 mb-1">
                      Telefon
                    </label>
                    <input
                      type="text"
                      id="userPhone"
                      value={userForm.phone}
                      onChange={(e) => setUserForm({...userForm, phone: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="userOrganizationName" className="block text-sm font-medium text-gray-700 mb-1">
                      Tashkilot nomi
                    </label>
                    <input
                      type="text"
                      id="userOrganizationName"
                      value={userForm.organizationName}
                      onChange={(e) => setUserForm({...userForm, organizationName: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                Bekor qilish
              </Button>
              <Button variant="primary" onClick={handleSaveUser}>
                Saqlash
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Partner Form Modal */}
      {showPartnerForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingPartner ? 'Hamkorni tahrirlash' : 'Yangi hamkor qo\'shish'}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSavePartner();
              }}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="partnerName" className="block text-sm font-medium text-gray-700 mb-1">
                      Nomi
                    </label>
                    <input
                      type="text"
                      id="partnerName"
                      value={partnerForm.name}
                      onChange={(e) => setPartnerForm({...partnerForm, name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="partnerWebsiteUrl" className="block text-sm font-medium text-gray-700 mb-1">
                      Veb-sayt URL
                    </label>
                    <input
                      type="text"
                      id="partnerWebsiteUrl"
                      value={partnerForm.website_url}
                      onChange={(e) => setPartnerForm({...partnerForm, website_url: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      placeholder="https://example.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="partnerLogo" className="block text-sm font-medium text-gray-700 mb-1">
                      Logo yuklash
                    </label>
                    <input
                      type="file"
                      id="partnerLogo"
                      accept="image/*"
                      onChange={handlePartnerLogoChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                    {partnerForm.logo && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {partnerForm.logo.name}</p>
                    )}
                  </div>
                      
                  <div>
                    <label htmlFor="partnerDescription" className="block text-sm font-medium text-gray-700 mb-1">
                      Tavsif
                    </label>
                    <textarea
                      id="partnerDescription"
                      rows={4}
                      value={partnerForm.description}
                      onChange={(e) => setPartnerForm({...partnerForm, description: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                Bekor qilish
              </Button>
              <Button variant="primary" onClick={handleSavePartner}>
                Saqlash
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Testimonial Form Modal */}
      {showTestimonialForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingTestimonial ? 'Fikrni tahrirlash' : 'Yangi fikr qo\'shish'}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveTestimonial();
              }}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="testimonialClientName" className="block text-sm font-medium text-gray-700 mb-1">
                      Mijoz ismi
                    </label>
                    <input
                      type="text"
                      id="testimonialClientName"
                      value={testimonialForm.client_name}
                      onChange={(e) => setTestimonialForm({...testimonialForm, client_name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="testimonialClientPosition" className="block text-sm font-medium text-gray-700 mb-1">
                      Lavozimi
                    </label>
                    <input
                      type="text"
                      id="testimonialClientPosition"
                      value={testimonialForm.client_position}
                      onChange={(e) => setTestimonialForm({...testimonialForm, client_position: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="testimonialAvatar" className="block text-sm font-medium text-gray-700 mb-1">
                      Avatar yuklash
                    </label>
                    <input
                      type="file"
                      id="testimonialAvatar"
                      accept="image/*"
                      onChange={handleTestimonialAvatarChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                    {testimonialForm.avatar && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {testimonialForm.avatar.name}</p>
                    )}
                  </div>
                      
                  <div>
                    <label htmlFor="testimonialCompanyName" className="block text-sm font-medium text-gray-700 mb-1">
                      Kompaniya nomi
                    </label>
                    <input
                      type="text"
                      id="testimonialCompanyName"
                      value={testimonialForm.company_name}
                      onChange={(e) => setTestimonialForm({...testimonialForm, company_name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="testimonialText" className="block text-sm font-medium text-gray-700 mb-1">
                      Fikr matni
                    </label>
                    <textarea
                      id="testimonialText"
                      rows={4}
                      value={testimonialForm.testimonial_text}
                      onChange={(e) => setTestimonialForm({...testimonialForm, testimonial_text: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="testimonialRating" className="block text-sm font-medium text-gray-700 mb-1">
                      Reyting (1-5)
                    </label>
                    <input
                      type="number"
                      id="testimonialRating"
                      min="1"
                      max="5"
                      value={testimonialForm.rating}
                      onChange={(e) => setTestimonialForm({...testimonialForm, rating: parseInt(e.target.value)})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                Bekor qilish
              </Button>
              <Button variant="primary" onClick={handleSaveTestimonial}>
                Saqlash
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Appeal Form Modal */}
      {showAppealForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingAppeal ? 'Murojaatni tahrirlash' : 'Yangi murojaat qo\'shish'}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveAppeal();
              }}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="appealFullName" className="block text-sm font-medium text-gray-700 mb-1">
                      To'liq ism
                    </label>
                    <input
                      type="text"
                      id="appealFullName"
                      value={appealForm.full_name}
                      onChange={(e) => setAppealForm({...appealForm, full_name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="appealOrganization" className="block text-sm font-medium text-gray-700 mb-1">
                      Tashkilot
                    </label>
                    <input
                      type="text"
                      id="appealOrganization"
                      value={appealForm.organization}
                      onChange={(e) => setAppealForm({...appealForm, organization: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="appealStir" className="block text-sm font-medium text-gray-700 mb-1">
                      STIR
                    </label>
                    <input
                      type="text"
                      id="appealStir"
                      value={appealForm.stir}
                      onChange={(e) => setAppealForm({...appealForm, stir: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="appealPhone" className="block text-sm font-medium text-gray-700 mb-1">
                      Telefon
                    </label>
                    <input
                      type="text"
                      id="appealPhone"
                      value={appealForm.phone}
                      onChange={(e) => setAppealForm({...appealForm, phone: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="appealEmail" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="appealEmail"
                      value={appealForm.email}
                      onChange={(e) => setAppealForm({...appealForm, email: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="appealFile" className="block text-sm font-medium text-gray-700 mb-1">
                      Fayl biriktirish
                    </label>
                    <input
                      type="file"
                      id="appealFile"
                      onChange={handleAppealFileChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                    {appealForm.file && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {appealForm.file.name}</p>
                    )}
                  </div>
                      
                  <div>
                    <label htmlFor="appealType" className="block text-sm font-medium text-gray-700 mb-1">
                      Murojaat turi
                    </label>
                    <select
                      id="appealType"
                      value={appealForm.appeal_type}
                      onChange={(e) => setAppealForm({...appealForm, appeal_type: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    >
                      <option value="Taklif">Taklif</option>
                      <option value="Ariza">Ariza</option>
                      <option value="Shikoyat">Shikoyat</option>
                    </select>
                  </div>
                      
                  <div>
                    <label htmlFor="appealSubject" className="block text-sm font-medium text-gray-700 mb-1">
                      Mavzu
                    </label>
                    <input
                      type="text"
                      id="appealSubject"
                      value={appealForm.subject}
                      onChange={(e) => setAppealForm({...appealForm, subject: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="appealMessage" className="block text-sm font-medium text-gray-700 mb-1">
                      Xabar
                    </label>
                    <textarea
                      id="appealMessage"
                      rows={4}
                      value={appealForm.message}
                      onChange={(e) => setAppealForm({...appealForm, message: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                Bekor qilish
              </Button>
              <Button variant="primary" onClick={handleSaveAppeal}>
                Saqlash
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Service Form Modal */}
      {showServiceForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingService ? 'Xizmatni tahrirlash' : 'Yangi xizmat qo\'shish'}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveService();
              }}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="serviceTitle" className="block text-sm font-medium text-gray-700 mb-1">
                      Sarlavha
                    </label>
                    <input
                      type="text"
                      id="serviceTitle"
                      value={serviceForm.title}
                      onChange={(e) => setServiceForm({...serviceForm, title: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="serviceDescription" className="block text-sm font-medium text-gray-700 mb-1">
                      Tavsif
                    </label>
                    <textarea
                      id="serviceDescription"
                      rows={3}
                      value={serviceForm.description}
                      onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="serviceCategory" className="block text-sm font-medium text-gray-700 mb-1">
                      Kategoriya
                    </label>
                    <select
                      id="serviceCategory"
                      value={serviceForm.category}
                      onChange={(e) => setServiceForm({...serviceForm, category: e.target.value as ServiceCategory})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    >
                      {Object.values(ServiceCategory).map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="detailedInfoContent" className="block text-sm font-medium text-gray-700 mb-1">
                      Batafsil ma'lumot
                    </label>
                    <textarea
                      id="detailedInfoContent"
                      rows={4}
                      value={serviceForm.detailedInfoContent}
                      onChange={(e) => setServiceForm({...serviceForm, detailedInfoContent: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      id="consultationAvailable"
                      type="checkbox"
                      checked={serviceForm.consultationAvailable}
                      onChange={(e) => setServiceForm({...serviceForm, consultationAvailable: e.target.checked})}
                      className="h-5 w-5 text-primary-green focus:ring-primary-green border-gray-300 rounded"
                    />
                    <label htmlFor="consultationAvailable" className="ml-2 block text-sm text-gray-900">
                      Konsultatsiya mavjud
                    </label>
                  </div>
                  
                  <div>
                    <label htmlFor="toolComponent" className="block text-sm font-medium text-gray-700 mb-1">
                      Vosita komponenti
                    </label>
                    <input
                      type="text"
                      id="toolComponent"
                      value={serviceForm.toolComponent}
                      onChange={(e) => setServiceForm({...serviceForm, toolComponent: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                Bekor qilish
              </Button>
              <Button variant="primary" onClick={handleSaveService}>
                Saqlash
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* News Form Modal */}
      {showNewsForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingNews ? 'Yangilikni tahrirlash' : 'Yangi yangilik qo\'shish'}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveNews();
              }}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="newsTitle" className="block text-sm font-medium text-gray-700 mb-1">
                      Sarlavha
                    </label>
                    <input
                      type="text"
                      id="newsTitle"
                      value={newsForm.title}
                      onChange={(e) => setNewsForm({...newsForm, title: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="newsCategory" className="block text-sm font-medium text-gray-700 mb-1">
                      Kategoriya
                    </label>
                    <input
                      type="text"
                      id="newsCategory"
                      value={newsForm.category}
                      onChange={(e) => setNewsForm({...newsForm, category: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="publishDate" className="block text-sm font-medium text-gray-700 mb-1">
                      Chop etilgan sana
                    </label>
                    <input
                      type="date"
                      id="publishDate"
                      value={newsForm.publishDate}
                      onChange={(e) => setNewsForm({...newsForm, publishDate: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-1">
                      Rasm URL
                    </label>
                    <input
                      type="text"
                      id="imageUrl"
                      value={newsForm.imageUrl}
                      onChange={(e) => setNewsForm({...newsForm, imageUrl: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="newsImage" className="block text-sm font-medium text-gray-700 mb-1">
                      Rasm yuklash
                    </label>
                    <input
                      type="file"
                      id="newsImage"
                      accept="image/*"
                      onChange={handleNewsImageChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                    {newsForm.image && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {newsForm.image.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-1">
                      Qisqacha mazmuni
                    </label>
                    <textarea
                      id="excerpt"
                      rows={3}
                      value={newsForm.excerpt}
                      onChange={(e) => setNewsForm({...newsForm, excerpt: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                Bekor qilish
              </Button>
              <Button variant="primary" onClick={handleSaveNews}>
                Saqlash
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Education Form Modal */}
      {showEducationForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingEducation ? "Ta'lim resursini tahrirlash" : "Yangi ta'lim resursi qo'shish"}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveEducation();
              }}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="educationTitle" className="block text-sm font-medium text-gray-700 mb-1">
                      Sarlavha
                    </label>
                    <input
                      type="text"
                      id="educationTitle"
                      value={educationForm.title}
                      onChange={(e) => setEducationForm({...educationForm, title: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="educationDescription" className="block text-sm font-medium text-gray-700 mb-1">
                      Tavsif
                    </label>
                    <textarea
                      id="educationDescription"
                      rows={4}
                      value={educationForm.description}
                      onChange={(e) => setEducationForm({...educationForm, description: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      required
                    />
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                Bekor qilish
              </Button>
              <Button variant="primary" onClick={handleSaveEducation}>
                Saqlash
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;