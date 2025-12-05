import React, { useState, useEffect } from 'react';
import { Page, Service, NewsArticle, EducationResource, User } from '../types';
import Button from './common/Button';
import * as api from '../services/api';

interface EnhancedAdminPanelProps {
  navigateTo: (page: Page) => void;
  onLogout: () => void;
}

const EnhancedAdminPanel: React.FC<EnhancedAdminPanelProps> = ({ navigateTo, onLogout }) => {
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
  
  const [showNewsForm, setShowNewsForm] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsArticle | null>(null);
  
  const [showEducationForm, setShowEducationForm] = useState(false);
  const [editingEducation, setEditingEducation] = useState<EducationResource | null>(null);

  // Service form state
  const [serviceForm, setServiceForm] = useState({
    id: '',
    title: '',
    description: '',
    category: '',
    detailed_info_content: '',
    consultation_available: false,
    tool_component: ''
  });

  // News form state
  const [newsForm, setNewsForm] = useState({
    id: '',
    title: '',
    category: '',
    publish_date: '',
    image: '',
    excerpt: ''
  });

  // Education form state
  const [educationForm, setEducationForm] = useState({
    id: '',
    title: '',
    description: ''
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

  // Handle form changes
  const handleServiceFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    
    setServiceForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNewsFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewsForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEducationFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEducationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Service CRUD operations
  const handleAddService = () => {
    setEditingService(null);
    setServiceForm({
      id: '',
      title: '',
      description: '',
      category: '',
      detailed_info_content: '',
      consultation_available: false,
      tool_component: ''
    });
    setShowServiceForm(true);
  };

  const handleEditService = (service: Service) => {
    setEditingService(service);
    setServiceForm({
      id: service.id,
      title: service.title,
      description: service.description,
      category: service.category,
      detailed_info_content: service.detailedInfoContent || '',
      consultation_available: service.consultationAvailable || false,
      tool_component: service.toolComponent || ''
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

  const handleServiceFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingService) {
        // Update existing service
        const updatedService = await api.updateService(editingService.id, {
          title: serviceForm.title,
          description: serviceForm.description,
          category: serviceForm.category as any,
          detailedInfoContent: serviceForm.detailed_info_content,
          consultationAvailable: serviceForm.consultation_available,
          toolComponent: serviceForm.tool_component
        });
        setServices(services.map(s => s.id === editingService.id ? updatedService : s));
      } else {
        // Add new service
        const newService = await api.createService({
          id: `srv-${Date.now()}`,
          title: serviceForm.title,
          description: serviceForm.description,
          category: serviceForm.category as any,
          detailedInfoContent: serviceForm.detailed_info_content,
          consultationAvailable: serviceForm.consultation_available,
          toolComponent: serviceForm.tool_component
        });
        setServices([...services, newService]);
      }
      closeForms();
    } catch (err) {
      setError('Xizmatni saqlashda xatolik yuz berdi');
    }
  };

  // News CRUD operations
  const handleAddNews = () => {
    setEditingNews(null);
    setNewsForm({
      id: '',
      title: '',
      category: '',
      publish_date: '',
      image: '',
      excerpt: ''
    });
    setShowNewsForm(true);
  };

  const handleEditNews = (news: NewsArticle) => {
    setEditingNews(news);
    setNewsForm({
      id: news.id,
      title: news.title,
      category: news.category,
      publish_date: news.publishDate,
      image: news.imageUrl,
      excerpt: news.excerpt
    });
    setShowNewsForm(true);
  };

  const handleDeleteNews = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu yangilikni o\'chirmoqchimisiz?')) {
      try {
        // Implement delete news API call
        setNewsArticles(newsArticles.filter(news => news.id !== id));
      } catch (err) {
        console.error('Error deleting news:', err);
        setError('Yangilikni o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleNewsFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // In a real implementation, you would call the API here
      if (editingNews) {
        // Update existing news
        setNewsArticles(newsArticles.map(n => n.id === editingNews.id ? {
          ...newsForm,
          id: editingNews.id,
          publishDate: newsForm.publish_date,
          imageUrl: newsForm.image
        } as NewsArticle : n));
      } else {
        // Add new news
        const newNews = {
          ...newsForm,
          id: `news-${Date.now()}`,
          publishDate: newsForm.publish_date,
          imageUrl: newsForm.image
        } as NewsArticle;
        setNewsArticles([...newsArticles, newNews]);
      }
      closeForms();
    } catch (err) {
      setError('Yangilikni saqlashda xatolik yuz berdi');
    }
  };

  // Education CRUD operations
  const handleAddEducation = () => {
    setEditingEducation(null);
    setEducationForm({
      id: '',
      title: '',
      description: ''
    });
    setShowEducationForm(true);
  };

  const handleEditEducation = (education: EducationResource) => {
    setEditingEducation(education);
    setEducationForm({
      id: education.id,
      title: education.title,
      description: education.description
    });
    setShowEducationForm(true);
  };

  const handleDeleteEducation = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu ta\'lim resursini o\'chirmoqchimisiz?')) {
      try {
        // Implement delete education API call
        setEducationResources(educationResources.filter(edu => edu.id !== id));
      } catch (err) {
        console.error('Error deleting education:', err);
        setError('Ta\'lim resursini o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleEducationFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // In a real implementation, you would call the API here
      if (editingEducation) {
        // Update existing education resource
        setEducationResources(educationResources.map(e => e.id === editingEducation.id ? {
          ...educationForm,
          id: editingEducation.id
        } as EducationResource : e));
      } else {
        // Add new education resource
        const newEducation = {
          ...educationForm,
          id: `edu-${Date.now()}`
        } as EducationResource;
        setEducationResources([...educationResources, newEducation]);
      }
      closeForms();
    } catch (err) {
      setError('Ta\'lim resursini saqlashda xatolik yuz berdi');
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
  };

  // Refresh data
  const handleRefresh = () => {
    fetchData();
  };

  // Service Form Modal
  const renderServiceForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            {editingService ? 'Xizmatni tahrirlash' : 'Yangi xizmat qo\'shish'}
          </h3>
        </div>
        <form onSubmit={handleServiceFormSubmit}>
          <div className="px-6 py-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Sarlavha</label>
              <input
                type="text"
                name="title"
                value={serviceForm.title}
                onChange={handleServiceFormChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Tavsif</label>
              <textarea
                name="description"
                value={serviceForm.description}
                onChange={handleServiceFormChange}
                rows={3}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Toifa</label>
              <select
                name="category"
                value={serviceForm.category}
                onChange={handleServiceFormChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                required
              >
                <option value="">Tanlang</option>
                <option value="Biznesni boshlash">Biznesni boshlash</option>
                <option value="Moliyaviy xizmatlar">Moliyaviy xizmatlar</option>
                <option value="Huquqiy yordam">Huquqiy yordam</option>
                <option value="Marketing va sotuv">Marketing va sotuv</option>
                <option value="Operatsion faoliyat">Operatsion faoliyat</option>
                <option value="Ta'lim va Rivojlanish">Ta'lim va Rivojlanish</option>
                <option value="Davlat xizmatlari">Davlat xizmatlari</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Batafsil tavsif</label>
              <textarea
                name="detailed_info_content"
                value={serviceForm.detailed_info_content}
                onChange={handleServiceFormChange}
                rows={4}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                name="consultation_available"
                checked={serviceForm.consultation_available}
                onChange={handleServiceFormChange}
                className="h-4 w-4 text-primary-green focus:ring-primary-green border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-700">
                Konsultatsiya mavjud
              </label>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Vosita komponenti</label>
              <input
                type="text"
                name="tool_component"
                value={serviceForm.tool_component}
                onChange={handleServiceFormChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
          </div>
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end space-x-3">
            <Button variant="outline" type="button" onClick={closeForms}>
              Bekor qilish
            </Button>
            <Button variant="primary" type="submit">
              Saqlash
            </Button>
          </div>
        </form>
      </div>
    </div>
  );

  // News Form Modal
  const renderNewsForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            {editingNews ? 'Yangilikni tahrirlash' : 'Yangi yangilik qo\'shish'}
          </h3>
        </div>
        <form onSubmit={handleNewsFormSubmit}>
          <div className="px-6 py-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Sarlavha</label>
              <input
                type="text"
                name="title"
                value={newsForm.title}
                onChange={handleNewsFormChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Toifa</label>
              <input
                type="text"
                name="category"
                value={newsForm.category}
                onChange={handleNewsFormChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Nashr sanasi</label>
              <input
                type="text"
                name="publish_date"
                value={newsForm.publish_date}
                onChange={handleNewsFormChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Rasm URL</label>
              <input
                type="text"
                name="image"
                value={newsForm.image}
                onChange={handleNewsFormChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Qisqacha mazmuni</label>
              <textarea
                name="excerpt"
                value={newsForm.excerpt}
                onChange={handleNewsFormChange}
                rows={3}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
          </div>
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end space-x-3">
            <Button variant="outline" type="button" onClick={closeForms}>
              Bekor qilish
            </Button>
            <Button variant="primary" type="submit">
              Saqlash
            </Button>
          </div>
        </form>
      </div>
    </div>
  );

  // Education Form Modal
  const renderEducationForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            {editingEducation ? 'Ta\'lim resursini tahrirlash' : 'Yangi ta\'lim resursi qo\'shish'}
          </h3>
        </div>
        <form onSubmit={handleEducationFormSubmit}>
          <div className="px-6 py-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Sarlavha</label>
              <input
                type="text"
                name="title"
                value={educationForm.title}
                onChange={handleEducationFormChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Tavsif</label>
              <textarea
                name="description"
                value={educationForm.description}
                onChange={handleEducationFormChange}
                rows={4}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                required
              />
            </div>
          </div>
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end space-x-3">
            <Button variant="outline" type="button" onClick={closeForms}>
              Bekor qilish
            </Button>
            <Button variant="primary" type="submit">
              Saqlash
            </Button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Admin User</span>
            <Button variant="outline" size="sm" onClick={onLogout}>
              Chiqish
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex flex-wrap space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'dashboard'
                  ? 'border-primary-green text-primary-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Boshqaruv paneli
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'services'
                  ? 'border-primary-green text-primary-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Xizmatlar
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'news'
                  ? 'border-primary-green text-primary-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Yangiliklar
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'education'
                  ? 'border-primary-green text-primary-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Ta'lim resurslari
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'users'
                  ? 'border-primary-green text-primary-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Foydalanuvchilar
            </button>
            <button
              onClick={() => setActiveTab('partners')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'partners'
                  ? 'border-primary-green text-primary-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Hamkorlar
            </button>
            <button
              onClick={() => setActiveTab('testimonials')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'testimonials'
                  ? 'border-primary-green text-primary-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Fikrlar
            </button>
            <button
              onClick={() => setActiveTab('appeals')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'appeals'
                  ? 'border-primary-green text-primary-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Murojaatlar
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'chat'
                  ? 'border-primary-green text-primary-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Chat xabarlar
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg">
            {error}
            <button 
              onClick={() => setError(null)} 
              className="float-right text-red-900 hover:text-red-800"
            >
              ×
            </button>
          </div>
        )}

        {loading && (
          <div className="flex justify-center my-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-green"></div>
          </div>
        )}

        {/* Dashboard Tab */}
        {!loading && activeTab === 'dashboard' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Boshqaruv paneli</h2>
              <Button variant="outline" onClick={handleRefresh}>
                Yangilash
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Xizmatlar</h3>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{services.length}</p>
                <p className="mt-1 text-sm text-gray-500">Jami xizmatlar</p>
              </div>
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Yangiliklar</h3>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{newsArticles.length}</p>
                <p className="mt-1 text-sm text-gray-500">Jami yangiliklar</p>
              </div>
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Ta'lim resurslari</h3>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{educationResources.length}</p>
                <p className="mt-1 text-sm text-gray-500">Jami resurslar</p>
              </div>
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Foydalanuvchilar</h3>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{users.length}</p>
                <p className="mt-1 text-sm text-gray-500">Jami foydalanuvchilar</p>
              </div>
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Hamkorlar</h3>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{partners.length}</p>
                <p className="mt-1 text-sm text-gray-500">Jami hamkorlar</p>
              </div>
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Fikrlar</h3>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{testimonials.length}</p>
                <p className="mt-1 text-sm text-gray-500">Jami fikrlar</p>
              </div>
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Murojaatlar</h3>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{appeals.length}</p>
                <p className="mt-1 text-sm text-gray-500">Jami murojaatlar</p>
              </div>
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">Chat xabarlar</h3>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{chatMessages.length}</p>
                <p className="mt-1 text-sm text-gray-500">Jami xabarlar</p>
              </div>
            </div>
          </div>
        )}

        {/* Services Tab */}
        {!loading && activeTab === 'services' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Xizmatlar</h2>
              <div className="space-x-2">
                <Button variant="outline" onClick={handleRefresh}>
                  Yangilash
                </Button>
                <Button variant="primary" onClick={handleAddService}>
                  Yangi xizmat qo'shish
                </Button>
              </div>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {services.map((service) => (
                  <li key={service.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-primary-green truncate">
                          {service.title}
                        </p>
                        <div className="ml-2 flex-shrink-0 flex space-x-2">
                          <button
                            onClick={() => handleEditService(service)}
                            className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                          >
                            Tahrirlash
                          </button>
                          <button
                            onClick={() => handleDeleteService(service.id)}
                            className="text-red-600 hover:text-red-900 text-sm font-medium"
                          >
                            O'chirish
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {service.description.substring(0, 100)}...
                          </p>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>{service.category}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* News Tab */}
        {!loading && activeTab === 'news' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Yangiliklar</h2>
              <div className="space-x-2">
                <Button variant="outline" onClick={handleRefresh}>
                  Yangilash
                </Button>
                <Button variant="primary" onClick={handleAddNews}>
                  Yangi yangilik qo'shish
                </Button>
              </div>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {newsArticles.map((article) => (
                  <li key={article.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-primary-green truncate">
                          {article.title}
                        </p>
                        <div className="ml-2 flex-shrink-0 flex space-x-2">
                          <button
                            onClick={() => handleEditNews(article)}
                            className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                          >
                            Tahrirlash
                          </button>
                          <button
                            onClick={() => handleDeleteNews(article.id)}
                            className="text-red-600 hover:text-red-900 text-sm font-medium"
                          >
                            O'chirish
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {article.excerpt.substring(0, 100)}...
                          </p>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>{article.publishDate}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Education Resources Tab */}
        {!loading && activeTab === 'education' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Ta'lim resurslari</h2>
              <div className="space-x-2">
                <Button variant="outline" onClick={handleRefresh}>
                  Yangilash
                </Button>
                <Button variant="primary" onClick={handleAddEducation}>
                  Yangi resurs qo'shish
                </Button>
              </div>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {educationResources.map((resource) => (
                  <li key={resource.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-primary-green truncate">
                          {resource.title}
                        </p>
                        <div className="ml-2 flex-shrink-0 flex space-x-2">
                          <button
                            onClick={() => handleEditEducation(resource)}
                            className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                          >
                            Tahrirlash
                          </button>
                          <button
                            onClick={() => handleDeleteEducation(resource.id)}
                            className="text-red-600 hover:text-red-900 text-sm font-medium"
                          >
                            O'chirish
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {resource.description.substring(0, 100)}...
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {!loading && activeTab === 'users' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Foydalanuvchilar</h2>
              <div className="space-x-2">
                <Button variant="outline" onClick={handleRefresh}>
                  Yangilash
                </Button>
              </div>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {users.map((user) => (
                  <li key={user.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-primary-green truncate">
                          {user.fullName}
                        </p>
                        <div className="ml-2 flex-shrink-0 flex">
                          <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {user.organizationName}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            STIR: {user.stir}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>{user.phone}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Partners Tab */}
        {!loading && activeTab === 'partners' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Hamkorlar</h2>
              <div className="space-x-2">
                <Button variant="outline" onClick={handleRefresh}>
                  Yangilash
                </Button>
              </div>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {partners.map((partner) => (
                  <li key={partner.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-primary-green truncate">
                          {partner.name}
                        </p>
                        <div className="ml-2 flex-shrink-0 flex">
                          <a 
                            href={partner.website_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                          >
                            Saytga o'tish
                          </a>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {partner.description?.substring(0, 100)}...
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Testimonials Tab */}
        {!loading && activeTab === 'testimonials' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Fikrlar</h2>
              <div className="space-x-2">
                <Button variant="outline" onClick={handleRefresh}>
                  Yangilash
                </Button>
              </div>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {testimonials.map((testimonial) => (
                  <li key={testimonial.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-primary-green truncate">
                          {testimonial.client_name}
                        </p>
                        <div className="ml-2 flex-shrink-0 flex">
                          <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                            {testimonial.rating}/5
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {testimonial.testimonial_text.substring(0, 100)}...
                          </p>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>{testimonial.company_name}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Appeals Tab */}
        {!loading && activeTab === 'appeals' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Murojaatlar</h2>
              <div className="space-x-2">
                <Button variant="outline" onClick={handleRefresh}>
                  Yangilash
                </Button>
              </div>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {appeals.map((appeal) => (
                  <li key={appeal.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-primary-green truncate">
                          {appeal.full_name} - {appeal.subject}
                        </p>
                        <div className="ml-2 flex-shrink-0 flex">
                          <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {appeal.appeal_type}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {appeal.message.substring(0, 100)}...
                          </p>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>{new Date(appeal.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Chat Messages Tab */}
        {!loading && activeTab === 'chat' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Chat xabarlar</h2>
              <div className="space-x-2">
                <Button variant="outline" onClick={handleRefresh}>
                  Yangilash
                </Button>
              </div>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {chatMessages.map((message) => (
                  <li key={message.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-primary-green truncate">
                          {message.sender === 'user' ? 'Foydalanuvchi' : 'Bot'}
                        </p>
                        <div className="ml-2 flex-shrink-0 flex">
                          <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                            {new Date(message.created_at).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm text-gray-500">
                          {message.text}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Service Form Modal */}
      {showServiceForm && renderServiceForm()}
      
      {/* News Form Modal */}
      {showNewsForm && renderNewsForm()}
      
      {/* Education Form Modal */}
      {showEducationForm && renderEducationForm()}
    </div>
  );
};

export default EnhancedAdminPanel;