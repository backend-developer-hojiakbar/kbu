import React, { useState, useEffect } from 'react';
import { Page, Service, NewsArticle, EducationResource, User, ServiceCategory } from '../types';
import Button from './common/Button';
import * as api from '../services/api';
import { useTranslation } from '../utils/translation';

interface AdminPanelProps {
  navigateTo: (page: Page) => void;
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ navigateTo, onLogout }) => {
  const { t } = useTranslation();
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
  const [serviceForm, setServiceForm] = useState<Omit<Service, 'id'> & { id?: string } & {
    title_uz: string;
    title_cy: string;
    title_ru: string;
    title_en: string;
    description_uz: string;
    description_cy: string;
    description_ru: string;
    description_en: string;
    detailedInfoContent_uz: string;
    detailedInfoContent_cy: string;
    detailedInfoContent_ru: string;
    detailedInfoContent_en: string;
  }>({
    title: '',
    title_uz: '',
    title_cy: '',
    title_ru: '',
    title_en: '',
    description: '',
    description_uz: '',
    description_cy: '',
    description_ru: '',
    description_en: '',
    category: ServiceCategory.START,
    detailedInfoContent: '',
    detailedInfoContent_uz: '',
    detailedInfoContent_cy: '',
    detailedInfoContent_ru: '',
    detailedInfoContent_en: '',
    consultationAvailable: false,
    toolComponent: ''
  });
  
  const [showNewsForm, setShowNewsForm] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsArticle | null>(null);
  const [newsForm, setNewsForm] = useState<Omit<NewsArticle, 'id'> & { id?: string } & {
    title_uz: string;
    title_cy: string;
    title_ru: string;
    title_en: string;
    excerpt_uz: string;
    excerpt_cy: string;
    excerpt_ru: string;
    excerpt_en: string;
  }>({
    title: '',
    title_uz: '',
    title_cy: '',
    title_ru: '',
    title_en: '',
    category: '',
    publishDate: new Date().toISOString().split('T')[0],
    imageUrls: [],
    excerpt: '',
    excerpt_uz: '',
    excerpt_cy: '',
    excerpt_ru: '',
    excerpt_en: ''
  });
  
  // Add images property for file upload
  const [newsImages, setNewsImages] = useState<File[]>([]);
  const [currentImage, setCurrentImage] = useState<File | null>(null);
  
  const [showEducationForm, setShowEducationForm] = useState(false);
  const [editingEducation, setEditingEducation] = useState<EducationResource | null>(null);
  const [educationForm, setEducationForm] = useState<Omit<EducationResource, 'id'> & { id?: string } & {
    title_uz: string;
    title_cy: string;
    title_ru: string;
    title_en: string;
    description_uz: string;
    description_cy: string;
    description_ru: string;
    description_en: string;
  }>({
    title: '',
    title_uz: '',
    title_cy: '',
    title_ru: '',
    title_en: '',
    description: '',
    description_uz: '',
    description_cy: '',
    description_ru: '',
    description_en: ''
  });
  
  // User form states
  const [showUserForm, setShowUserForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userForm, setUserForm] = useState<Omit<User, 'id'> & { id?: string } & {
    fullName_uz: string;
    fullName_cy: string;
    fullName_ru: string;
    fullName_en: string;
    organizationName_uz: string;
    organizationName_cy: string;
    organizationName_ru: string;
    organizationName_en: string;
  }>({
    fullName: '',
    fullName_uz: '',
    fullName_cy: '',
    fullName_ru: '',
    fullName_en: '',
    stir: '',
    phone: '',
    organizationName: '',
    organizationName_uz: '',
    organizationName_cy: '',
    organizationName_ru: '',
    organizationName_en: ''
  });
  
  // Partner form states
  const [showPartnerForm, setShowPartnerForm] = useState(false);
  const [editingPartner, setEditingPartner] = useState<any | null>(null);
  const [partnerForm, setPartnerForm] = useState<any & {
    title_uz: string;
    title_cy: string;
    title_ru: string;
    title_en: string;
    description_uz: string;
    description_cy: string;
    description_ru: string;
    description_en: string;
  }>({
    name: '',
    title_uz: '',
    title_cy: '',
    title_ru: '',
    title_en: '',
    website_url: '',
    description: '',
    description_uz: '',
    description_cy: '',
    description_ru: '',
    description_en: ''
  });
  
  // Add logo property for file upload
  const [partnerLogo, setPartnerLogo] = useState<File | null>(null);
  
  // Testimonial form states
  const [showTestimonialForm, setShowTestimonialForm] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<any | null>(null);
  const [testimonialForm, setTestimonialForm] = useState<any & {
    client_name_uz: string;
    client_name_cy: string;
    client_name_ru: string;
    client_name_en: string;
    client_position_uz: string;
    client_position_cy: string;
    client_position_ru: string;
    client_position_en: string;
    company_name_uz: string;
    company_name_cy: string;
    company_name_ru: string;
    company_name_en: string;
    testimonial_text_uz: string;
    testimonial_text_cy: string;
    testimonial_text_ru: string;
    testimonial_text_en: string;
  }>({
    client_name: '',
    client_name_uz: '',
    client_name_cy: '',
    client_name_ru: '',
    client_name_en: '',
    client_position: '',
    client_position_uz: '',
    client_position_cy: '',
    client_position_ru: '',
    client_position_en: '',
    company_name: '',
    company_name_uz: '',
    company_name_cy: '',
    company_name_ru: '',
    company_name_en: '',
    testimonial_text: '',
    testimonial_text_uz: '',
    testimonial_text_cy: '',
    testimonial_text_ru: '',
    testimonial_text_en: '',
    rating: 5
  });
  
  // Add avatar property for file upload
  const [testimonialAvatar, setTestimonialAvatar] = useState<File | null>(null);
  
  // Appeal form states
  const [showAppealForm, setShowAppealForm] = useState(false);
  const [editingAppeal, setEditingAppeal] = useState<any | null>(null);
  const [appealForm, setAppealForm] = useState<any & {
    full_name_uz: string;
    full_name_cy: string;
    full_name_ru: string;
    full_name_en: string;
    organization_uz: string;
    organization_cy: string;
    organization_ru: string;
    organization_en: string;
    subject_uz: string;
    subject_cy: string;
    subject_ru: string;
    subject_en: string;
    message_uz: string;
    message_cy: string;
    message_ru: string;
    message_en: string;
  }>({
    full_name: '',
    full_name_uz: '',
    full_name_cy: '',
    full_name_ru: '',
    full_name_en: '',
    organization: '',
    organization_uz: '',
    organization_cy: '',
    organization_ru: '',
    organization_en: '',
    stir: '',
    phone: '',
    email: '',
    appeal_type: 'Taklif',
    subject: '',
    subject_uz: '',
    subject_cy: '',
    subject_ru: '',
    subject_en: '',
    message: '',
    message_uz: '',
    message_cy: '',
    message_ru: '',
    message_en: ''
  });
  
  // Add file property for file upload
  const [appealFile, setAppealFile] = useState<File | null>(null);
  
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
  const renderDataTable = (title: string, data: any[], columns: { key: string; label: string }[], onEdit: (item: any) => void, onDelete: (id: string) => void, onAdd?: () => void, searchableFields?: string[]) => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={handleRefresh}>
            {t("adminPanel.refresh")}
          </Button>
          {onAdd && (
            <Button variant="primary" onClick={onAdd}>
              {t("adminPanel.addNew")}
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
                  {t("adminPanel.actions")}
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
                      {t("adminPanel.edit")}
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:text-red-900 transition-colors duration-200"
                    >
                      {t("adminPanel.delete")}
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

  // Handle file changes for forms
  const handleNewsImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNewsImages([...newsImages, file]);
      setCurrentImage(file);
    }
  };

  const handlePartnerLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPartnerLogo(file);
    }
  };

  const handleTestimonialAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setTestimonialAvatar(file);
    }
  };

  const handleAppealFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAppealFile(file);
    }
  };

  const removeNewsImage = (index: number) => {
    const newImages = [...newsImages];
    newImages.splice(index, 1);
    setNewsImages(newImages);
    
    // If we're removing the current image, reset it
    if (currentImage && index === newsImages.indexOf(currentImage)) {
      setCurrentImage(newImages.length > 0 ? newImages[0] : null);
    }
  };

  // Fetch all data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  // Persist data in localStorage to prevent loss on refresh
  useEffect(() => {
    if (services.length > 0) {
      localStorage.setItem('admin_services', JSON.stringify(services));
    }
  }, [services]);

  useEffect(() => {
    if (newsArticles.length > 0) {
      localStorage.setItem('admin_news', JSON.stringify(newsArticles));
    }
  }, [newsArticles]);

  useEffect(() => {
    if (educationResources.length > 0) {
      localStorage.setItem('admin_education', JSON.stringify(educationResources));
    }
  }, [educationResources]);

  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem('admin_users', JSON.stringify(users));
    }
  }, [users]);

  useEffect(() => {
    if (partners.length > 0) {
      localStorage.setItem('admin_partners', JSON.stringify(partners));
    }
  }, [partners]);

  useEffect(() => {
    if (testimonials.length > 0) {
      localStorage.setItem('admin_testimonials', JSON.stringify(testimonials));
    }
  }, [testimonials]);

  useEffect(() => {
    if (appeals.length > 0) {
      localStorage.setItem('admin_appeals', JSON.stringify(appeals));
    }
  }, [appeals]);

  useEffect(() => {
    if (chatMessages.length > 0) {
      localStorage.setItem('admin_chat', JSON.stringify(chatMessages));
    }
  }, [chatMessages]);

  // Periodically refresh cached data (every 5 minutes)
  useEffect(() => {
    const interval = setInterval(() => {
      fetchData();
    }, 5 * 60 * 1000); // 5 minutes
    
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Check for cached data first
      const cachedServices = localStorage.getItem('admin_services');
      const cachedNews = localStorage.getItem('admin_news');
      const cachedEducation = localStorage.getItem('admin_education');
      const cachedUsers = localStorage.getItem('admin_users');
      const cachedPartners = localStorage.getItem('admin_partners');
      const cachedTestimonials = localStorage.getItem('admin_testimonials');
      const cachedAppeals = localStorage.getItem('admin_appeals');
      const cachedChat = localStorage.getItem('admin_chat');
      
      if (cachedServices && cachedNews && cachedEducation && cachedUsers && 
          cachedPartners && cachedTestimonials && cachedAppeals && cachedChat) {
        // Use cached data
        const partnersData = JSON.parse(cachedPartners);
        console.log('Cached partners:', partnersData);
        setServices(JSON.parse(cachedServices));
        setNewsArticles(JSON.parse(cachedNews));
        setEducationResources(JSON.parse(cachedEducation));
        setUsers(JSON.parse(cachedUsers));
        setPartners(partnersData);
        setTestimonials(JSON.parse(cachedTestimonials));
        setAppeals(JSON.parse(cachedAppeals));
        setChatMessages(JSON.parse(cachedChat));
        setLoading(false);
        return;
      }
      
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
      
      console.log('Fetched partners:', partnersData);
      
      setServices(servicesData);
      setNewsArticles(newsData);
      setEducationResources(educationData);
      setUsers(usersData);
      setPartners(partnersData);
      setTestimonials(testimonialsData);
      setAppeals(appealsData);
      setChatMessages(chatData);
      
      // Log the first partner if it exists
      if (partnersData && partnersData.length > 0) {
        console.log('First partner:', partnersData[0]);
      }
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
      title_uz: '',
      title_cy: '',
      title_ru: '',
      title_en: '',
      description: '',
      description_uz: '',
      description_cy: '',
      description_ru: '',
      description_en: '',
      category: ServiceCategory.START,
      detailedInfoContent: '',
      detailedInfoContent_uz: '',
      detailedInfoContent_cy: '',
      detailedInfoContent_ru: '',
      detailedInfoContent_en: '',
      consultationAvailable: false,
      toolComponent: ''
    });
    setShowServiceForm(true);
  };

  const handleEditService = (service: Service) => {
    setEditingService(service);
    setServiceForm({
      title: service.title,
      title_uz: (service as any).title_uz || service.title || '',
      title_cy: (service as any).title_cy || service.title || '',
      title_ru: (service as any).title_ru || service.title || '',
      title_en: (service as any).title_en || service.title || '',
      description: service.description,
      description_uz: (service as any).description_uz || service.description || '',
      description_cy: (service as any).description_cy || service.description || '',
      description_ru: (service as any).description_ru || service.description || '',
      description_en: (service as any).description_en || service.description || '',
      category: service.category,
      detailedInfoContent: service.detailedInfoContent || '',
      detailedInfoContent_uz: (service as any).detailedInfoContent_uz || service.detailedInfoContent || '',
      detailedInfoContent_cy: (service as any).detailedInfoContent_cy || service.detailedInfoContent || '',
      detailedInfoContent_ru: (service as any).detailedInfoContent_ru || service.detailedInfoContent || '',
      detailedInfoContent_en: (service as any).detailedInfoContent_en || service.detailedInfoContent || '',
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
        // Map frontend field names to backend field names
        const serviceData: any = {};
        if (serviceForm.title !== undefined) serviceData.title = serviceForm.title;
        if (serviceForm.title_uz !== undefined) serviceData.title_uz = serviceForm.title_uz;
        if (serviceForm.title_cy !== undefined) serviceData.title_cy = serviceForm.title_cy;
        if (serviceForm.title_ru !== undefined) serviceData.title_ru = serviceForm.title_ru;
        if (serviceForm.title_en !== undefined) serviceData.title_en = serviceForm.title_en;
        if (serviceForm.description !== undefined) serviceData.description = serviceForm.description;
        if (serviceForm.description_uz !== undefined) serviceData.description_uz = serviceForm.description_uz;
        if (serviceForm.description_cy !== undefined) serviceData.description_cy = serviceForm.description_cy;
        if (serviceForm.description_ru !== undefined) serviceData.description_ru = serviceForm.description_ru;
        if (serviceForm.description_en !== undefined) serviceData.description_en = serviceForm.description_en;
        if (serviceForm.category !== undefined) serviceData.category = serviceForm.category;
        if (serviceForm.detailedInfoContent !== undefined) serviceData.detailed_info_content = serviceForm.detailedInfoContent;
        if (serviceForm.detailedInfoContent_uz !== undefined) serviceData.detailed_info_content_uz = serviceForm.detailedInfoContent_uz;
        if (serviceForm.detailedInfoContent_cy !== undefined) serviceData.detailed_info_content_cy = serviceForm.detailedInfoContent_cy;
        if (serviceForm.detailedInfoContent_ru !== undefined) serviceData.detailed_info_content_ru = serviceForm.detailedInfoContent_ru;
        if (serviceForm.detailedInfoContent_en !== undefined) serviceData.detailed_info_content_en = serviceForm.detailedInfoContent_en;
        if (serviceForm.consultationAvailable !== undefined) serviceData.consultation_available = serviceForm.consultationAvailable;
        if (serviceForm.toolComponent !== undefined) serviceData.tool_component = serviceForm.toolComponent;
        
        const updatedService = await api.updateService(editingService.id, serviceData);
        setServices(services.map(s => s.id === editingService.id ? updatedService : s));
      } else {
        // Create new service
        // Map frontend field names to backend field names
        const serviceData: any = {};
        if (serviceForm.title !== undefined) serviceData.title = serviceForm.title;
        if (serviceForm.title_uz !== undefined) serviceData.title_uz = serviceForm.title_uz;
        if (serviceForm.title_cy !== undefined) serviceData.title_cy = serviceForm.title_cy;
        if (serviceForm.title_ru !== undefined) serviceData.title_ru = serviceForm.title_ru;
        if (serviceForm.title_en !== undefined) serviceData.title_en = serviceForm.title_en;
        if (serviceForm.description !== undefined) serviceData.description = serviceForm.description;
        if (serviceForm.description_uz !== undefined) serviceData.description_uz = serviceForm.description_uz;
        if (serviceForm.description_cy !== undefined) serviceData.description_cy = serviceForm.description_cy;
        if (serviceForm.description_ru !== undefined) serviceData.description_ru = serviceForm.description_ru;
        if (serviceForm.description_en !== undefined) serviceData.description_en = serviceForm.description_en;
        if (serviceForm.category !== undefined) serviceData.category = serviceForm.category;
        if (serviceForm.detailedInfoContent !== undefined) serviceData.detailed_info_content = serviceForm.detailedInfoContent;
        if (serviceForm.detailedInfoContent_uz !== undefined) serviceData.detailed_info_content_uz = serviceForm.detailedInfoContent_uz;
        if (serviceForm.detailedInfoContent_cy !== undefined) serviceData.detailed_info_content_cy = serviceForm.detailedInfoContent_cy;
        if (serviceForm.detailedInfoContent_ru !== undefined) serviceData.detailed_info_content_ru = serviceForm.detailedInfoContent_ru;
        if (serviceForm.detailedInfoContent_en !== undefined) serviceData.detailed_info_content_en = serviceForm.detailedInfoContent_en;
        if (serviceForm.consultationAvailable !== undefined) serviceData.consultation_available = serviceForm.consultationAvailable;
        if (serviceForm.toolComponent !== undefined) serviceData.tool_component = serviceForm.toolComponent;
        
        const newService = await api.createService(serviceData);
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
      title_uz: '',
      title_cy: '',
      title_ru: '',
      title_en: '',
      category: '',
      publishDate: new Date().toISOString().split('T')[0],
      imageUrls: [],
      excerpt: '',
      excerpt_uz: '',
      excerpt_cy: '',
      excerpt_ru: '',
      excerpt_en: ''
    });
    setShowNewsForm(true);
  };

  const handleEditNews = (news: NewsArticle) => {
    setEditingNews(news);
    setNewsForm({
      title: news.title,
      title_uz: (news as any).title_uz || news.title || '',
      title_cy: (news as any).title_cy || news.title || '',
      title_ru: (news as any).title_ru || news.title || '',
      title_en: (news as any).title_en || news.title || '',
      category: news.category,
      publishDate: news.publishDate,
      imageUrls: news.imageUrls || [],
      excerpt: news.excerpt,
      excerpt_uz: (news as any).excerpt_uz || news.excerpt || '',
      excerpt_cy: (news as any).excerpt_cy || news.excerpt || '',
      excerpt_ru: (news as any).excerpt_ru || news.excerpt || '',
      excerpt_en: (news as any).excerpt_en || news.excerpt || ''
    });
    // Initialize newsImages as empty array since we can't recreate File objects from URLs
    setNewsImages([]);
    setCurrentImage(null);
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
        // Update existing news with file upload
        if (newsImages.length > 0) {
          // If there are new images, use FormData
          const formData = new FormData();
          formData.append('title', newsForm.title);
          formData.append('title_uz', newsForm.title_uz);
          formData.append('title_cy', newsForm.title_cy);
          formData.append('title_ru', newsForm.title_ru);
          formData.append('title_en', newsForm.title_en);
          formData.append('category', newsForm.category);
          formData.append('publish_date', newsForm.publishDate);
          formData.append('excerpt', newsForm.excerpt);
          formData.append('excerpt_uz', newsForm.excerpt_uz);
          formData.append('excerpt_cy', newsForm.excerpt_cy);
          formData.append('excerpt_ru', newsForm.excerpt_ru);
          formData.append('excerpt_en', newsForm.excerpt_en);
          // Append all images
          newsImages.forEach(image => {
            formData.append('images', image);
          });
          
          const updatedNews = await api.updateNewsWithFile(editingNews.id, formData);
          setNewsArticles(newsArticles.map(n => n.id === editingNews.id ? updatedNews : n));
        } else {
          // No image change, update normally but map field names
          const newsData: any = {};
          if (newsForm.title !== undefined) newsData.title = newsForm.title;
          if (newsForm.title_uz !== undefined) newsData.title_uz = newsForm.title_uz;
          if (newsForm.title_cy !== undefined) newsData.title_cy = newsForm.title_cy;
          if (newsForm.title_ru !== undefined) newsData.title_ru = newsForm.title_ru;
          if (newsForm.title_en !== undefined) newsData.title_en = newsForm.title_en;
          if (newsForm.category !== undefined) newsData.category = newsForm.category;
          if (newsForm.publishDate !== undefined) newsData.publish_date = newsForm.publishDate;
          if (newsForm.excerpt !== undefined) newsData.excerpt = newsForm.excerpt;
          if (newsForm.excerpt_uz !== undefined) newsData.excerpt_uz = newsForm.excerpt_uz;
          if (newsForm.excerpt_cy !== undefined) newsData.excerpt_cy = newsForm.excerpt_cy;
          if (newsForm.excerpt_ru !== undefined) newsData.excerpt_ru = newsForm.excerpt_ru;
          if (newsForm.excerpt_en !== undefined) newsData.excerpt_en = newsForm.excerpt_en;
          // Note: We don't send the image field if it hasn't changed
          
          const updatedNews = await api.updateNews(editingNews.id, newsData);
          setNewsArticles(newsArticles.map(n => n.id === editingNews.id ? updatedNews : n));
        }
      } else {
        // Create new news with file upload
        if (newsImages.length > 0) {
          // If there are images, use FormData
          const formData = new FormData();
          formData.append('title', newsForm.title);
          formData.append('title_uz', newsForm.title_uz);
          formData.append('title_cy', newsForm.title_cy);
          formData.append('title_ru', newsForm.title_ru);
          formData.append('title_en', newsForm.title_en);
          formData.append('category', newsForm.category);
          formData.append('publish_date', newsForm.publishDate);
          formData.append('excerpt', newsForm.excerpt);
          formData.append('excerpt_uz', newsForm.excerpt_uz);
          formData.append('excerpt_cy', newsForm.excerpt_cy);
          formData.append('excerpt_ru', newsForm.excerpt_ru);
          formData.append('excerpt_en', newsForm.excerpt_en);
          // Append all images
          newsImages.forEach(image => {
            formData.append('images', image);
          });
          
          const newNews = await api.createNewsWithFile(formData);
          setNewsArticles([...newsArticles, newNews]);
        } else {
          // No image, create normally
          const newsData: any = {};
          if (newsForm.title !== undefined) newsData.title = newsForm.title;
          if (newsForm.title_uz !== undefined) newsData.title_uz = newsForm.title_uz;
          if (newsForm.title_cy !== undefined) newsData.title_cy = newsForm.title_cy;
          if (newsForm.title_ru !== undefined) newsData.title_ru = newsForm.title_ru;
          if (newsForm.title_en !== undefined) newsData.title_en = newsForm.title_en;
          if (newsForm.category !== undefined) newsData.category = newsForm.category;
          if (newsForm.publishDate !== undefined) newsData.publish_date = newsForm.publishDate;
          if (newsForm.excerpt !== undefined) newsData.excerpt = newsForm.excerpt;
          if (newsForm.excerpt_uz !== undefined) newsData.excerpt_uz = newsForm.excerpt_uz;
          if (newsForm.excerpt_cy !== undefined) newsData.excerpt_cy = newsForm.excerpt_cy;
          if (newsForm.excerpt_ru !== undefined) newsData.excerpt_ru = newsForm.excerpt_ru;
          if (newsForm.excerpt_en !== undefined) newsData.excerpt_en = newsForm.excerpt_en;
          
          const newNews = await api.createNews(newsData);
          setNewsArticles([...newsArticles, newNews]);
        }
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
      title_uz: '',
      title_cy: '',
      title_ru: '',
      title_en: '',
      description: '',
      description_uz: '',
      description_cy: '',
      description_ru: '',
      description_en: ''
    });
    setShowEducationForm(true);
  };

  const handleEditEducation = (education: EducationResource) => {
    setEditingEducation(education);
    setEducationForm({
      title: education.title,
      title_uz: (education as any).title_uz || education.title || '',
      title_cy: (education as any).title_cy || education.title || '',
      title_ru: (education as any).title_ru || education.title || '',
      title_en: (education as any).title_en || education.title || '',
      description: education.description,
      description_uz: (education as any).description_uz || education.description || '',
      description_cy: (education as any).description_cy || education.description || '',
      description_ru: (education as any).description_ru || education.description || '',
      description_en: (education as any).description_en || education.description || ''
    });
    setShowEducationForm(true);
  };

  const handleDeleteEducation = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu ta\'lim resursini o\'chirmoqchimisiz?')) {
      try {
        await api.deleteEducationResource(id);
        setEducationResources(educationResources.filter(education => education.id !== id));
      } catch (err) {
        console.error('Error deleting education resource:', err);
        setError('Ta\'lim resursini o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleSaveEducation = async () => {
    try {
      if (editingEducation) {
        // Update existing education resource
        // Map frontend field names to backend field names
        const educationData: any = {};
        if (educationForm.title !== undefined) educationData.title = educationForm.title;
        if (educationForm.title_uz !== undefined) educationData.title_uz = educationForm.title_uz;
        if (educationForm.title_cy !== undefined) educationData.title_cy = educationForm.title_cy;
        if (educationForm.title_ru !== undefined) educationData.title_ru = educationForm.title_ru;
        if (educationForm.title_en !== undefined) educationData.title_en = educationForm.title_en;
        if (educationForm.description !== undefined) educationData.description = educationForm.description;
        if (educationForm.description_uz !== undefined) educationData.description_uz = educationForm.description_uz;
        if (educationForm.description_cy !== undefined) educationData.description_cy = educationForm.description_cy;
        if (educationForm.description_ru !== undefined) educationData.description_ru = educationForm.description_ru;
        if (educationForm.description_en !== undefined) educationData.description_en = educationForm.description_en;
        
        const updatedEducation = await api.updateEducationResource(editingEducation.id, educationData);
        setEducationResources(educationResources.map(e => e.id === editingEducation.id ? updatedEducation : e));
      } else {
        // Create new education resource
        // Map frontend field names to backend field names
        const educationData: any = {};
        if (educationForm.title !== undefined) educationData.title = educationForm.title;
        if (educationForm.title_uz !== undefined) educationData.title_uz = educationForm.title_uz;
        if (educationForm.title_cy !== undefined) educationData.title_cy = educationForm.title_cy;
        if (educationForm.title_ru !== undefined) educationData.title_ru = educationForm.title_ru;
        if (educationForm.title_en !== undefined) educationData.title_en = educationForm.title_en;
        if (educationForm.description !== undefined) educationData.description = educationForm.description;
        if (educationForm.description_uz !== undefined) educationData.description_uz = educationForm.description_uz;
        if (educationForm.description_cy !== undefined) educationData.description_cy = educationForm.description_cy;
        if (educationForm.description_ru !== undefined) educationData.description_ru = educationForm.description_ru;
        if (educationForm.description_en !== undefined) educationData.description_en = educationForm.description_en;
        
        const newEducation = await api.createEducationResource(educationData);
        setEducationResources([...educationResources, newEducation]);
      }
      closeForms();
    } catch (err) {
      console.error('Error saving education resource:', err);
      setError('Ta\'lim resursini saqlashda xatolik yuz berdi');
    }
  };

  // User CRUD operations
  const handleAddUser = () => {
    setEditingUser(null);
    setUserForm({
      fullName: '',
      fullName_uz: '',
      fullName_cy: '',
      fullName_ru: '',
      fullName_en: '',
      stir: '',
      phone: '',
      organizationName: '',
      organizationName_uz: '',
      organizationName_cy: '',
      organizationName_ru: '',
      organizationName_en: ''
    });
    setShowUserForm(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setUserForm({
      fullName: user.fullName,
      fullName_uz: (user as any).fullName_uz || user.fullName || '',
      fullName_cy: (user as any).fullName_cy || user.fullName || '',
      fullName_ru: (user as any).fullName_ru || user.fullName || '',
      fullName_en: (user as any).fullName_en || user.fullName || '',
      stir: user.stir,
      phone: user.phone,
      organizationName: user.organizationName,
      organizationName_uz: (user as any).organizationName_uz || user.organizationName || '',
      organizationName_cy: (user as any).organizationName_cy || user.organizationName || '',
      organizationName_ru: (user as any).organizationName_ru || user.organizationName || '',
      organizationName_en: (user as any).organizationName_en || user.organizationName || ''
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
        const userData: any = {};
        if (userForm.fullName !== undefined) userData.full_name = userForm.fullName;
        if (userForm.fullName_uz !== undefined) userData.full_name_uz = userForm.fullName_uz;
        if (userForm.fullName_cy !== undefined) userData.full_name_cy = userForm.fullName_cy;
        if (userForm.fullName_ru !== undefined) userData.full_name_ru = userForm.fullName_ru;
        if (userForm.fullName_en !== undefined) userData.full_name_en = userForm.fullName_en;
        if (userForm.stir !== undefined) userData.stir = userForm.stir;
        if (userForm.phone !== undefined) userData.phone = userForm.phone;
        if (userForm.organizationName !== undefined) userData.organization_name = userForm.organizationName;
        if (userForm.organizationName_uz !== undefined) userData.organization_name_uz = userForm.organizationName_uz;
        if (userForm.organizationName_cy !== undefined) userData.organization_name_cy = userForm.organizationName_cy;
        if (userForm.organizationName_ru !== undefined) userData.organization_name_ru = userForm.organizationName_ru;
        if (userForm.organizationName_en !== undefined) userData.organization_name_en = userForm.organizationName_en;
        
        const updatedUser = await api.updateUser(editingUser.id, userData);
        setUsers(users.map(u => u.id === editingUser.id ? updatedUser : u));
      } else {
        // Create new user
        const userData: any = {};
        if (userForm.fullName !== undefined) userData.full_name = userForm.fullName;
        if (userForm.fullName_uz !== undefined) userData.full_name_uz = userForm.fullName_uz;
        if (userForm.fullName_cy !== undefined) userData.full_name_cy = userForm.fullName_cy;
        if (userForm.fullName_ru !== undefined) userData.full_name_ru = userForm.fullName_ru;
        if (userForm.fullName_en !== undefined) userData.full_name_en = userForm.fullName_en;
        if (userForm.stir !== undefined) userData.stir = userForm.stir;
        if (userForm.phone !== undefined) userData.phone = userForm.phone;
        if (userForm.organizationName !== undefined) userData.organization_name = userForm.organizationName;
        if (userForm.organizationName_uz !== undefined) userData.organization_name_uz = userForm.organizationName_uz;
        if (userForm.organizationName_cy !== undefined) userData.organization_name_cy = userForm.organizationName_cy;
        if (userForm.organizationName_ru !== undefined) userData.organization_name_ru = userForm.organizationName_ru;
        if (userForm.organizationName_en !== undefined) userData.organization_name_en = userForm.organizationName_en;
        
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
      title_uz: '',
      title_cy: '',
      title_ru: '',
      title_en: '',
      website_url: '',
      description: '',
      description_uz: '',
      description_cy: '',
      description_ru: '',
      description_en: ''
    });
    setShowPartnerForm(true);
  };

  const handleEditPartner = (partner: any) => {
    setEditingPartner(partner);
    setPartnerForm({
      name: partner.name,
      title_uz: (partner as any).title_uz || partner.name || '',
      title_cy: (partner as any).title_cy || partner.name || '',
      title_ru: (partner as any).title_ru || partner.name || '',
      title_en: (partner as any).title_en || partner.name || '',
      website_url: partner.website_url,
      description: partner.description,
      description_uz: (partner as any).description_uz || partner.description || '',
      description_cy: (partner as any).description_cy || partner.description || '',
      description_ru: (partner as any).description_ru || partner.description || '',
      description_en: (partner as any).description_en || partner.description || ''
    });
    setPartnerLogo(null);
    setShowPartnerForm(true);
  };

  const handleDeletePartner = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu hamkorini o\'chirmoqchimisiz?')) {
      try {
        await api.deletePartner(id);
        setPartners(partners.filter(partner => partner.id !== id));
      } catch (err) {
        console.error('Error deleting partner:', err);
        setError('Hamkorini o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleSavePartner = async () => {
    try {
      if (editingPartner) {
        // Update existing partner with file upload
        if (partnerLogo) {
          // If there is a new logo, use FormData
          const formData = new FormData();
          formData.append('name', partnerForm.name);
          formData.append('title_uz', partnerForm.title_uz);
          formData.append('title_cy', partnerForm.title_cy);
          formData.append('title_ru', partnerForm.title_ru);
          formData.append('title_en', partnerForm.title_en);
          formData.append('website_url', partnerForm.website_url);
          formData.append('description', partnerForm.description);
          formData.append('description_uz', partnerForm.description_uz);
          formData.append('description_cy', partnerForm.description_cy);
          formData.append('description_ru', partnerForm.description_ru);
          formData.append('description_en', partnerForm.description_en);
          formData.append('logo', partnerLogo);
          
          const updatedPartner = await api.updatePartnerWithFile(editingPartner.id, formData);
          setPartners(partners.map(p => p.id === editingPartner.id ? updatedPartner : p));
        } else {
          // No logo change, update normally but map field names
          const partnerData: any = {};
          if (partnerForm.name !== undefined) partnerData.name = partnerForm.name;
          if (partnerForm.title_uz !== undefined) partnerData.title_uz = partnerForm.title_uz;
          if (partnerForm.title_cy !== undefined) partnerData.title_cy = partnerForm.title_cy;
          if (partnerForm.title_ru !== undefined) partnerData.title_ru = partnerForm.title_ru;
          if (partnerForm.title_en !== undefined) partnerData.title_en = partnerForm.title_en;
          if (partnerForm.website_url !== undefined) partnerData.website_url = partnerForm.website_url;
          if (partnerForm.description !== undefined) partnerData.description = partnerForm.description;
          if (partnerForm.description_uz !== undefined) partnerData.description_uz = partnerForm.description_uz;
          if (partnerForm.description_cy !== undefined) partnerData.description_cy = partnerForm.description_cy;
          if (partnerForm.description_ru !== undefined) partnerData.description_ru = partnerForm.description_ru;
          if (partnerForm.description_en !== undefined) partnerData.description_en = partnerForm.description_en;
          // Note: We don't send the logo field if it hasn't changed
          
          const updatedPartner = await api.updatePartner(editingPartner.id, partnerData);
          setPartners(partners.map(p => p.id === editingPartner.id ? updatedPartner : p));
        }
      } else {
        // Create new partner with file upload
        if (partnerLogo) {
          // If there is a logo, use FormData
          const formData = new FormData();
          formData.append('name', partnerForm.name);
          formData.append('title_uz', partnerForm.title_uz);
          formData.append('title_cy', partnerForm.title_cy);
          formData.append('title_ru', partnerForm.title_ru);
          formData.append('title_en', partnerForm.title_en);
          formData.append('website_url', partnerForm.website_url);
          formData.append('description', partnerForm.description);
          formData.append('description_uz', partnerForm.description_uz);
          formData.append('description_cy', partnerForm.description_cy);
          formData.append('description_ru', partnerForm.description_ru);
          formData.append('description_en', partnerForm.description_en);
          formData.append('logo', partnerLogo);
          
          const newPartner = await api.createPartnerWithFile(formData);
          setPartners([...partners, newPartner]);
        } else {
          // No logo, create normally
          const partnerData: any = {};
          if (partnerForm.name !== undefined) partnerData.name = partnerForm.name;
          if (partnerForm.title_uz !== undefined) partnerData.title_uz = partnerForm.title_uz;
          if (partnerForm.title_cy !== undefined) partnerData.title_cy = partnerForm.title_cy;
          if (partnerForm.title_ru !== undefined) partnerData.title_ru = partnerForm.title_ru;
          if (partnerForm.title_en !== undefined) partnerData.title_en = partnerForm.title_en;
          if (partnerForm.website_url !== undefined) partnerData.website_url = partnerForm.website_url;
          if (partnerForm.description !== undefined) partnerData.description = partnerForm.description;
          if (partnerForm.description_uz !== undefined) partnerData.description_uz = partnerForm.description_uz;
          if (partnerForm.description_cy !== undefined) partnerData.description_cy = partnerForm.description_cy;
          if (partnerForm.description_ru !== undefined) partnerData.description_ru = partnerForm.description_ru;
          if (partnerForm.description_en !== undefined) partnerData.description_en = partnerForm.description_en;
          
          const newPartner = await api.createPartner(partnerData);
          setPartners([...partners, newPartner]);
        }
      }
      closeForms();
    } catch (err) {
      console.error('Error saving partner:', err);
      setError('Hamkorini saqlashda xatolik yuz berdi');
    }
  };

  // Testimonial CRUD operations
  const handleAddTestimonial = () => {
    setEditingTestimonial(null);
    setTestimonialForm({
      client_name: '',
      client_name_uz: '',
      client_name_cy: '',
      client_name_ru: '',
      client_name_en: '',
      client_position: '',
      client_position_uz: '',
      client_position_cy: '',
      client_position_ru: '',
      client_position_en: '',
      company_name: '',
      company_name_uz: '',
      company_name_cy: '',
      company_name_ru: '',
      company_name_en: '',
      testimonial_text: '',
      testimonial_text_uz: '',
      testimonial_text_cy: '',
      testimonial_text_ru: '',
      testimonial_text_en: '',
      rating: 5
    });
    setShowTestimonialForm(true);
  };

  const handleEditTestimonial = (testimonial: any) => {
    setEditingTestimonial(testimonial);
    setTestimonialForm({
      client_name: testimonial.client_name,
      client_name_uz: (testimonial as any).client_name_uz || testimonial.client_name || '',
      client_name_cy: (testimonial as any).client_name_cy || testimonial.client_name || '',
      client_name_ru: (testimonial as any).client_name_ru || testimonial.client_name || '',
      client_name_en: (testimonial as any).client_name_en || testimonial.client_name || '',
      client_position: testimonial.client_position,
      client_position_uz: (testimonial as any).client_position_uz || testimonial.client_position || '',
      client_position_cy: (testimonial as any).client_position_cy || testimonial.client_position || '',
      client_position_ru: (testimonial as any).client_position_ru || testimonial.client_position || '',
      client_position_en: (testimonial as any).client_position_en || testimonial.client_position || '',
      company_name: testimonial.company_name,
      company_name_uz: (testimonial as any).company_name_uz || testimonial.company_name || '',
      company_name_cy: (testimonial as any).company_name_cy || testimonial.company_name || '',
      company_name_ru: (testimonial as any).company_name_ru || testimonial.company_name || '',
      company_name_en: (testimonial as any).company_name_en || testimonial.company_name || '',
      testimonial_text: testimonial.testimonial_text,
      testimonial_text_uz: (testimonial as any).testimonial_text_uz || testimonial.testimonial_text || '',
      testimonial_text_cy: (testimonial as any).testimonial_text_cy || testimonial.testimonial_text || '',
      testimonial_text_ru: (testimonial as any).testimonial_text_ru || testimonial.testimonial_text || '',
      testimonial_text_en: (testimonial as any).testimonial_text_en || testimonial.testimonial_text || '',
      rating: testimonial.rating
    });
    setTestimonialAvatar(null);
    setShowTestimonialForm(true);
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (window.confirm('Haqiqatan ham bu shahidohni o\'chirmoqchimisiz?')) {
      try {
        await api.deleteTestimonial(id);
        setTestimonials(testimonials.filter(testimonial => testimonial.id !== id));
      } catch (err) {
        console.error('Error deleting testimonial:', err);
        setError('Shahidohni o\'chirishda xatolik yuz berdi');
      }
    }
  };

  const handleSaveTestimonial = async () => {
    try {
      if (editingTestimonial) {
        // Update existing testimonial with file upload
        if (testimonialAvatar) {
          // If there is a new avatar, use FormData
          const formData = new FormData();
          formData.append('client_name', testimonialForm.client_name);
          formData.append('client_name_uz', testimonialForm.client_name_uz);
          formData.append('client_name_cy', testimonialForm.client_name_cy);
          formData.append('client_name_ru', testimonialForm.client_name_ru);
          formData.append('client_name_en', testimonialForm.client_name_en);
          formData.append('client_position', testimonialForm.client_position);
          formData.append('client_position_uz', testimonialForm.client_position_uz);
          formData.append('client_position_cy', testimonialForm.client_position_cy);
          formData.append('client_position_ru', testimonialForm.client_position_ru);
          formData.append('client_position_en', testimonialForm.client_position_en);
          formData.append('company_name', testimonialForm.company_name);
          formData.append('company_name_uz', testimonialForm.company_name_uz);
          formData.append('company_name_cy', testimonialForm.company_name_cy);
          formData.append('company_name_ru', testimonialForm.company_name_ru);
          formData.append('company_name_en', testimonialForm.company_name_en);
          formData.append('testimonial_text', testimonialForm.testimonial_text);
          formData.append('testimonial_text_uz', testimonialForm.testimonial_text_uz);
          formData.append('testimonial_text_cy', testimonialForm.testimonial_text_cy);
          formData.append('testimonial_text_ru', testimonialForm.testimonial_text_ru);
          formData.append('testimonial_text_en', testimonialForm.testimonial_text_en);
          formData.append('rating', testimonialForm.rating.toString());
          formData.append('avatar', testimonialAvatar);
          
          const updatedTestimonial = await api.updateTestimonialWithFile(editingTestimonial.id, formData);
          setTestimonials(testimonials.map(t => t.id === editingTestimonial.id ? updatedTestimonial : t));
        } else {
          // No avatar change, update normally but map field names
          const testimonialData: any = {};
          if (testimonialForm.client_name !== undefined) testimonialData.client_name = testimonialForm.client_name;
          if (testimonialForm.client_name_uz !== undefined) testimonialData.client_name_uz = testimonialForm.client_name_uz;
          if (testimonialForm.client_name_cy !== undefined) testimonialData.client_name_cy = testimonialForm.client_name_cy;
          if (testimonialForm.client_name_ru !== undefined) testimonialData.client_name_ru = testimonialForm.client_name_ru;
          if (testimonialForm.client_name_en !== undefined) testimonialData.client_name_en = testimonialForm.client_name_en;
          if (testimonialForm.client_position !== undefined) testimonialData.client_position = testimonialForm.client_position;
          if (testimonialForm.client_position_uz !== undefined) testimonialData.client_position_uz = testimonialForm.client_position_uz;
          if (testimonialForm.client_position_cy !== undefined) testimonialData.client_position_cy = testimonialForm.client_position_cy;
          if (testimonialForm.client_position_ru !== undefined) testimonialData.client_position_ru = testimonialForm.client_position_ru;
          if (testimonialForm.client_position_en !== undefined) testimonialData.client_position_en = testimonialForm.client_position_en;
          if (testimonialForm.company_name !== undefined) testimonialData.company_name = testimonialForm.company_name;
          if (testimonialForm.company_name_uz !== undefined) testimonialData.company_name_uz = testimonialForm.company_name_uz;
          if (testimonialForm.company_name_cy !== undefined) testimonialData.company_name_cy = testimonialForm.company_name_cy;
          if (testimonialForm.company_name_ru !== undefined) testimonialData.company_name_ru = testimonialForm.company_name_ru;
          if (testimonialForm.company_name_en !== undefined) testimonialData.company_name_en = testimonialForm.company_name_en;
          if (testimonialForm.testimonial_text !== undefined) testimonialData.testimonial_text = testimonialForm.testimonial_text;
          if (testimonialForm.testimonial_text_uz !== undefined) testimonialData.testimonial_text_uz = testimonialForm.testimonial_text_uz;
          if (testimonialForm.testimonial_text_cy !== undefined) testimonialData.testimonial_text_cy = testimonialForm.testimonial_text_cy;
          if (testimonialForm.testimonial_text_ru !== undefined) testimonialData.testimonial_text_ru = testimonialForm.testimonial_text_ru;
          if (testimonialForm.testimonial_text_en !== undefined) testimonialData.testimonial_text_en = testimonialForm.testimonial_text_en;
          if (testimonialForm.rating !== undefined) testimonialData.rating = testimonialForm.rating;
          // Note: We don't send the avatar field if it hasn't changed
          
          const updatedTestimonial = await api.updateTestimonial(editingTestimonial.id, testimonialData);
          setTestimonials(testimonials.map(t => t.id === editingTestimonial.id ? updatedTestimonial : t));
        }
      } else {
        // Create new testimonial with file upload
        if (testimonialAvatar) {
          // If there is an avatar, use FormData
          const formData = new FormData();
          formData.append('client_name', testimonialForm.client_name);
          formData.append('client_name_uz', testimonialForm.client_name_uz);
          formData.append('client_name_cy', testimonialForm.client_name_cy);
          formData.append('client_name_ru', testimonialForm.client_name_ru);
          formData.append('client_name_en', testimonialForm.client_name_en);
          formData.append('client_position', testimonialForm.client_position);
          formData.append('client_position_uz', testimonialForm.client_position_uz);
          formData.append('client_position_cy', testimonialForm.client_position_cy);
          formData.append('client_position_ru', testimonialForm.client_position_ru);
          formData.append('client_position_en', testimonialForm.client_position_en);
          formData.append('company_name', testimonialForm.company_name);
          formData.append('company_name_uz', testimonialForm.company_name_uz);
          formData.append('company_name_cy', testimonialForm.company_name_cy);
          formData.append('company_name_ru', testimonialForm.company_name_ru);
          formData.append('company_name_en', testimonialForm.company_name_en);
          formData.append('testimonial_text', testimonialForm.testimonial_text);
          formData.append('testimonial_text_uz', testimonialForm.testimonial_text_uz);
          formData.append('testimonial_text_cy', testimonialForm.testimonial_text_cy);
          formData.append('testimonial_text_ru', testimonialForm.testimonial_text_ru);
          formData.append('testimonial_text_en', testimonialForm.testimonial_text_en);
          formData.append('rating', testimonialForm.rating.toString());
          formData.append('avatar', testimonialAvatar);
          
          const newTestimonial = await api.createTestimonialWithFile(formData);
          setTestimonials([...testimonials, newTestimonial]);
        } else {
          // No avatar, create normally
          const testimonialData: any = {};
          if (testimonialForm.client_name !== undefined) testimonialData.client_name = testimonialForm.client_name;
          if (testimonialForm.client_name_uz !== undefined) testimonialData.client_name_uz = testimonialForm.client_name_uz;
          if (testimonialForm.client_name_cy !== undefined) testimonialData.client_name_cy = testimonialForm.client_name_cy;
          if (testimonialForm.client_name_ru !== undefined) testimonialData.client_name_ru = testimonialForm.client_name_ru;
          if (testimonialForm.client_name_en !== undefined) testimonialData.client_name_en = testimonialForm.client_name_en;
          if (testimonialForm.client_position !== undefined) testimonialData.client_position = testimonialForm.client_position;
          if (testimonialForm.client_position_uz !== undefined) testimonialData.client_position_uz = testimonialForm.client_position_uz;
          if (testimonialForm.client_position_cy !== undefined) testimonialData.client_position_cy = testimonialForm.client_position_cy;
          if (testimonialForm.client_position_ru !== undefined) testimonialData.client_position_ru = testimonialForm.client_position_ru;
          if (testimonialForm.client_position_en !== undefined) testimonialData.client_position_en = testimonialForm.client_position_en;
          if (testimonialForm.company_name !== undefined) testimonialData.company_name = testimonialForm.company_name;
          if (testimonialForm.company_name_uz !== undefined) testimonialData.company_name_uz = testimonialForm.company_name_uz;
          if (testimonialForm.company_name_cy !== undefined) testimonialData.company_name_cy = testimonialForm.company_name_cy;
          if (testimonialForm.company_name_ru !== undefined) testimonialData.company_name_ru = testimonialForm.company_name_ru;
          if (testimonialForm.company_name_en !== undefined) testimonialData.company_name_en = testimonialForm.company_name_en;
          if (testimonialForm.testimonial_text !== undefined) testimonialData.testimonial_text = testimonialForm.testimonial_text;
          if (testimonialForm.testimonial_text_uz !== undefined) testimonialData.testimonial_text_uz = testimonialForm.testimonial_text_uz;
          if (testimonialForm.testimonial_text_cy !== undefined) testimonialData.testimonial_text_cy = testimonialForm.testimonial_text_cy;
          if (testimonialForm.testimonial_text_ru !== undefined) testimonialData.testimonial_text_ru = testimonialForm.testimonial_text_ru;
          if (testimonialForm.testimonial_text_en !== undefined) testimonialData.testimonial_text_en = testimonialForm.testimonial_text_en;
          if (testimonialForm.rating !== undefined) testimonialData.rating = testimonialForm.rating;
          
          const newTestimonial = await api.createTestimonial(testimonialData);
          setTestimonials([...testimonials, newTestimonial]);
        }
      }
      closeForms();
    } catch (err) {
      console.error('Error saving testimonial:', err);
      setError('Shahidohni saqlashda xatolik yuz berdi');
    }
  };

  // Appeal CRUD operations
  const handleAddAppeal = () => {
    setEditingAppeal(null);
    setAppealForm({
      full_name: '',
      full_name_uz: '',
      full_name_cy: '',
      full_name_ru: '',
      full_name_en: '',
      organization: '',
      organization_uz: '',
      organization_cy: '',
      organization_ru: '',
      organization_en: '',
      stir: '',
      phone: '',
      email: '',
      appeal_type: 'Taklif',
      subject: '',
      subject_uz: '',
      subject_cy: '',
      subject_ru: '',
      subject_en: '',
      message: '',
      message_uz: '',
      message_cy: '',
      message_ru: '',
      message_en: ''
    });
    setShowAppealForm(true);
  };

  const handleEditAppeal = (appeal: any) => {
    setEditingAppeal(appeal);
    setAppealForm({
      full_name: appeal.full_name,
      full_name_uz: (appeal as any).full_name_uz || appeal.full_name || '',
      full_name_cy: (appeal as any).full_name_cy || appeal.full_name || '',
      full_name_ru: (appeal as any).full_name_ru || appeal.full_name || '',
      full_name_en: (appeal as any).full_name_en || appeal.full_name || '',
      organization: appeal.organization,
      organization_uz: (appeal as any).organization_uz || appeal.organization || '',
      organization_cy: (appeal as any).organization_cy || appeal.organization || '',
      organization_ru: (appeal as any).organization_ru || appeal.organization || '',
      organization_en: (appeal as any).organization_en || appeal.organization || '',
      stir: appeal.stir,
      phone: appeal.phone,
      email: appeal.email,
      appeal_type: appeal.appeal_type,
      subject: appeal.subject,
      subject_uz: (appeal as any).subject_uz || appeal.subject || '',
      subject_cy: (appeal as any).subject_cy || appeal.subject || '',
      subject_ru: (appeal as any).subject_ru || appeal.subject || '',
      subject_en: (appeal as any).subject_en || appeal.subject || '',
      message: appeal.message,
      message_uz: (appeal as any).message_uz || appeal.message || '',
      message_cy: (appeal as any).message_cy || appeal.message || '',
      message_ru: (appeal as any).message_ru || appeal.message || '',
      message_en: (appeal as any).message_en || appeal.message || ''
    });
    setAppealFile(null);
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
        // Update existing appeal with file upload
        if (appealFile) {
          // If there is a new file, use FormData
          const formData = new FormData();
          formData.append('full_name', appealForm.full_name);
          formData.append('full_name_uz', appealForm.full_name_uz);
          formData.append('full_name_cy', appealForm.full_name_cy);
          formData.append('full_name_ru', appealForm.full_name_ru);
          formData.append('full_name_en', appealForm.full_name_en);
          formData.append('organization', appealForm.organization);
          formData.append('organization_uz', appealForm.organization_uz);
          formData.append('organization_cy', appealForm.organization_cy);
          formData.append('organization_ru', appealForm.organization_ru);
          formData.append('organization_en', appealForm.organization_en);
          formData.append('stir', appealForm.stir);
          formData.append('phone', appealForm.phone);
          formData.append('email', appealForm.email);
          formData.append('appeal_type', appealForm.appeal_type);
          formData.append('subject', appealForm.subject);
          formData.append('subject_uz', appealForm.subject_uz);
          formData.append('subject_cy', appealForm.subject_cy);
          formData.append('subject_ru', appealForm.subject_ru);
          formData.append('subject_en', appealForm.subject_en);
          formData.append('message', appealForm.message);
          formData.append('message_uz', appealForm.message_uz);
          formData.append('message_cy', appealForm.message_cy);
          formData.append('message_ru', appealForm.message_ru);
          formData.append('message_en', appealForm.message_en);
          formData.append('file', appealFile);
          
          const updatedAppeal = await api.updateAppealWithFile(editingAppeal.id, formData);
          setAppeals(appeals.map(a => a.id === editingAppeal.id ? updatedAppeal : a));
        } else {
          // No file change, update normally but map field names
          const appealData: any = {};
          if (appealForm.full_name !== undefined) appealData.full_name = appealForm.full_name;
          if (appealForm.full_name_uz !== undefined) appealData.full_name_uz = appealForm.full_name_uz;
          if (appealForm.full_name_cy !== undefined) appealData.full_name_cy = appealForm.full_name_cy;
          if (appealForm.full_name_ru !== undefined) appealData.full_name_ru = appealForm.full_name_ru;
          if (appealForm.full_name_en !== undefined) appealData.full_name_en = appealForm.full_name_en;
          if (appealForm.organization !== undefined) appealData.organization = appealForm.organization;
          if (appealForm.organization_uz !== undefined) appealData.organization_uz = appealForm.organization_uz;
          if (appealForm.organization_cy !== undefined) appealData.organization_cy = appealForm.organization_cy;
          if (appealForm.organization_ru !== undefined) appealData.organization_ru = appealForm.organization_ru;
          if (appealForm.organization_en !== undefined) appealData.organization_en = appealForm.organization_en;
          if (appealForm.stir !== undefined) appealData.stir = appealForm.stir;
          if (appealForm.phone !== undefined) appealData.phone = appealForm.phone;
          if (appealForm.email !== undefined) appealData.email = appealForm.email;
          if (appealForm.appeal_type !== undefined) appealData.appeal_type = appealForm.appeal_type;
          if (appealForm.subject !== undefined) appealData.subject = appealForm.subject;
          if (appealForm.subject_uz !== undefined) appealData.subject_uz = appealForm.subject_uz;
          if (appealForm.subject_cy !== undefined) appealData.subject_cy = appealForm.subject_cy;
          if (appealForm.subject_ru !== undefined) appealData.subject_ru = appealForm.subject_ru;
          if (appealForm.subject_en !== undefined) appealData.subject_en = appealForm.subject_en;
          if (appealForm.message !== undefined) appealData.message = appealForm.message;
          if (appealForm.message_uz !== undefined) appealData.message_uz = appealForm.message_uz;
          if (appealForm.message_cy !== undefined) appealData.message_cy = appealForm.message_cy;
          if (appealForm.message_ru !== undefined) appealData.message_ru = appealForm.message_ru;
          if (appealForm.message_en !== undefined) appealData.message_en = appealForm.message_en;
          // Note: We don't send the file field if it hasn't changed
          
          const updatedAppeal = await api.updateAppeal(editingAppeal.id, appealData);
          setAppeals(appeals.map(a => a.id === editingAppeal.id ? updatedAppeal : a));
        }
      } else {
        // Create new appeal with file upload
        if (appealFile) {
          // If there is a file, use FormData
          const formData = new FormData();
          formData.append('full_name', appealForm.full_name);
          formData.append('full_name_uz', appealForm.full_name_uz);
          formData.append('full_name_cy', appealForm.full_name_cy);
          formData.append('full_name_ru', appealForm.full_name_ru);
          formData.append('full_name_en', appealForm.full_name_en);
          formData.append('organization', appealForm.organization);
          formData.append('organization_uz', appealForm.organization_uz);
          formData.append('organization_cy', appealForm.organization_cy);
          formData.append('organization_ru', appealForm.organization_ru);
          formData.append('organization_en', appealForm.organization_en);
          formData.append('stir', appealForm.stir);
          formData.append('phone', appealForm.phone);
          formData.append('email', appealForm.email);
          formData.append('appeal_type', appealForm.appeal_type);
          formData.append('subject', appealForm.subject);
          formData.append('subject_uz', appealForm.subject_uz);
          formData.append('subject_cy', appealForm.subject_cy);
          formData.append('subject_ru', appealForm.subject_ru);
          formData.append('subject_en', appealForm.subject_en);
          formData.append('message', appealForm.message);
          formData.append('message_uz', appealForm.message_uz);
          formData.append('message_cy', appealForm.message_cy);
          formData.append('message_ru', appealForm.message_ru);
          formData.append('message_en', appealForm.message_en);
          formData.append('file', appealFile);
          
          const newAppeal = await api.createAppealWithFile(formData);
          setAppeals([...appeals, newAppeal]);
        } else {
          // No file, create normally
          const appealData: any = {};
          if (appealForm.full_name !== undefined) appealData.full_name = appealForm.full_name;
          if (appealForm.full_name_uz !== undefined) appealData.full_name_uz = appealForm.full_name_uz;
          if (appealForm.full_name_cy !== undefined) appealData.full_name_cy = appealForm.full_name_cy;
          if (appealForm.full_name_ru !== undefined) appealData.full_name_ru = appealForm.full_name_ru;
          if (appealForm.full_name_en !== undefined) appealData.full_name_en = appealForm.full_name_en;
          if (appealForm.organization !== undefined) appealData.organization = appealForm.organization;
          if (appealForm.organization_uz !== undefined) appealData.organization_uz = appealForm.organization_uz;
          if (appealForm.organization_cy !== undefined) appealData.organization_cy = appealForm.organization_cy;
          if (appealForm.organization_ru !== undefined) appealData.organization_ru = appealForm.organization_ru;
          if (appealForm.organization_en !== undefined) appealData.organization_en = appealForm.organization_en;
          if (appealForm.stir !== undefined) appealData.stir = appealForm.stir;
          if (appealForm.phone !== undefined) appealData.phone = appealForm.phone;
          if (appealForm.email !== undefined) appealData.email = appealForm.email;
          if (appealForm.appeal_type !== undefined) appealData.appeal_type = appealForm.appeal_type;
          if (appealForm.subject !== undefined) appealData.subject = appealForm.subject;
          if (appealForm.subject_uz !== undefined) appealData.subject_uz = appealForm.subject_uz;
          if (appealForm.subject_cy !== undefined) appealData.subject_cy = appealForm.subject_cy;
          if (appealForm.subject_ru !== undefined) appealData.subject_ru = appealForm.subject_ru;
          if (appealForm.subject_en !== undefined) appealData.subject_en = appealForm.subject_en;
          if (appealForm.message !== undefined) appealData.message = appealForm.message;
          if (appealForm.message_uz !== undefined) appealData.message_uz = appealForm.message_uz;
          if (appealForm.message_cy !== undefined) appealData.message_cy = appealForm.message_cy;
          if (appealForm.message_ru !== undefined) appealData.message_ru = appealForm.message_ru;
          if (appealForm.message_en !== undefined) appealData.message_en = appealForm.message_en;
          
          const newAppeal = await api.createAppeal(appealData);
          setAppeals([...appeals, newAppeal]);
        }
      }
      closeForms();
    } catch (err) {
      console.error('Error saving appeal:', err);
      setError('Murojaatni saqlashda xatolik yuz berdi');
    }
  };

  const closeForms = () => {
    setShowServiceForm(false);
    setShowNewsForm(false);
    setShowEducationForm(false);
    setShowUserForm(false);
    setShowPartnerForm(false);
    setShowTestimonialForm(false);
    setShowAppealForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-light-bg to-ultra-light-green p-4 md:p-8">
      {/* Admin Header */}
      <header className="glass-card rounded-2xl shadow-xl border border-gray-100 sticky top-4 z-10 mb-8">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-3xl font-heading font-bold text-dark-gray bg-gradient-to-r from-primary-green to-dark-green bg-clip-text text-transparent">
            {t("adminPanel.title")}
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 font-medium hidden sm:block">Admin Foydalanuvchi</span>
            <Button variant="outline" size="sm" onClick={() => {
              // Clear cache on logout
              localStorage.removeItem('admin_services');
              localStorage.removeItem('admin_news');
              localStorage.removeItem('admin_education');
              localStorage.removeItem('admin_users');
              localStorage.removeItem('admin_partners');
              localStorage.removeItem('admin_testimonials');
              localStorage.removeItem('admin_appeals');
              localStorage.removeItem('admin_chat');
              onLogout();
            }}>
              {t("adminPanel.logout")}
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="glass-card rounded-2xl p-2 shadow-lg border border-gray-100">
          <nav className="flex flex-wrap gap-2 overflow-x-auto py-2">
            {[
              { id: 'dashboard', label: t('adminPanel.tabs.dashboard') },
              { id: 'services', label: t('adminPanel.tabs.services') },
              { id: 'news', label: t('adminPanel.tabs.news') },
              { id: 'education', label: t('adminPanel.tabs.education') },
              { id: 'users', label: t('adminPanel.tabs.users') },
              { id: 'partners', label: t('adminPanel.tabs.partners') },
              { id: 'testimonials', label: t('adminPanel.tabs.testimonials') },
              { id: 'appeals', label: t('adminPanel.tabs.appeals') },
              { id: 'chat', label: t('adminPanel.tabs.chat') }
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
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-bold text-gray-900">{t("adminPanel.dashboard.title")}</h2>
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                  <div className="relative w-full md:w-64">
                    <input
                      type="text"
                      placeholder={t("adminPanel.dashboard.searchSite")}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <Button variant="outline" onClick={handleRefresh}>
                    {t("adminPanel.refresh")}
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {renderStatCard(t("adminPanel.dashboard.stats.services"), services.length, "🔧")}
                {renderStatCard(t("adminPanel.dashboard.stats.news"), newsArticles.length, "📰")}
                {renderStatCard(t("adminPanel.dashboard.stats.education"), educationResources.length, "📚")}
                {renderStatCard(t("adminPanel.dashboard.stats.users"), users.length, "👥")}
                {renderStatCard(t("adminPanel.dashboard.stats.partners"), partners.length, "🤝")}
                {renderStatCard(t("adminPanel.dashboard.stats.testimonials"), testimonials.length, "💬")}
                {renderStatCard(t("adminPanel.dashboard.stats.appeals"), appeals.length, "📩")}
                {renderStatCard(t("adminPanel.dashboard.stats.chatMessages"), chatMessages.length, "💬")}
              </div>
              
    
            </div>
          )}

          {/* Services Tab */}
          {!loading && activeTab === 'services' && renderDataTable(
            t('adminPanel.tables.services.title'),
            services,
            [
              { key: 'title', label: t('adminPanel.tables.services.columns.name') },
              { key: 'category', label: t('adminPanel.tables.services.columns.category') },
              { key: 'description', label: t('adminPanel.tables.services.columns.description') }
            ],
            handleEditService,
            handleDeleteService,
            handleAddService,
            ['title', 'category', 'description']
          )}

          {/* News Tab */}
          {!loading && activeTab === 'news' && renderDataTable(
            t('adminPanel.tables.news.title'),
            newsArticles,
            [
              { key: 'title', label: t('adminPanel.tables.news.columns.title') },
              { key: 'category', label: t('adminPanel.tables.news.columns.category') },
              { key: 'publishDate', label: t('adminPanel.tables.news.columns.publishDate') },
              { key: 'excerpt', label: t('adminPanel.tables.news.columns.excerpt') }
            ],
            handleEditNews,
            handleDeleteNews,
            handleAddNews,
            ['title', 'category', 'excerpt']
          )}

          {/* Education Resources Tab */}
          {!loading && activeTab === 'education' && renderDataTable(
            t('adminPanel.tables.education.title'),
            educationResources,
            [
              { key: 'title', label: t('adminPanel.tables.education.columns.name') },
              { key: 'description', label: t('adminPanel.tables.education.columns.description') }
            ],
            handleEditEducation,
            handleDeleteEducation,
            handleAddEducation,
            ['title', 'description']
          )}

          {/* Users Tab */}
          {!loading && activeTab === 'users' && renderDataTable(
            t('adminPanel.tables.users.title'),
            users,
            [
              { key: 'fullName', label: t('adminPanel.tables.users.columns.fullName') },
              { key: 'stir', label: t('adminPanel.tables.users.columns.stir') },
              { key: 'phone', label: t('adminPanel.tables.users.columns.phone') },
              { key: 'organizationName', label: t('adminPanel.tables.users.columns.organization') }
            ],
            handleEditUser,
            handleDeleteUser,
            handleAddUser,
            ['fullName', 'stir', 'phone', 'organizationName']
          )}

          {/* Partners Tab */}
          {!loading && activeTab === 'partners' && renderDataTable(
            t('adminPanel.tables.partners.title'),
            partners,
            [
              { key: 'name', label: t('adminPanel.tables.partners.columns.name') },
              { key: 'website_url', label: t('adminPanel.tables.partners.columns.website') },
              { key: 'description', label: t('adminPanel.tables.partners.columns.description') }
            ],
            handleEditPartner,
            handleDeletePartner,
            handleAddPartner,
            ['name', 'website_url', 'description']
          )}

          {/* Testimonials Tab */}
          {!loading && activeTab === 'testimonials' && renderDataTable(
            t('adminPanel.tables.testimonials.title'),
            testimonials,
            [
              { key: 'client_name', label: t('adminPanel.tables.testimonials.columns.clientName') },
              { key: 'company_name', label: t('adminPanel.tables.testimonials.columns.company') },
              { key: 'testimonial_text', label: t('adminPanel.tables.testimonials.columns.text') },
              { key: 'rating', label: t('adminPanel.tables.testimonials.columns.rating') }
            ],
            handleEditTestimonial,
            handleDeleteTestimonial,
            handleAddTestimonial,
            ['client_name', 'company_name', 'testimonial_text']
          )}

          {/* Appeals Tab */}
          {!loading && activeTab === 'appeals' && renderDataTable(
            t('adminPanel.tables.appeals.title'),
            appeals,
            [
              { key: 'full_name', label: t('adminPanel.tables.appeals.columns.name') },
              { key: 'subject', label: t('adminPanel.tables.appeals.columns.subject') },
              { key: 'appeal_type', label: t('adminPanel.tables.appeals.columns.type') },
              { key: 'message', label: t('adminPanel.tables.appeals.columns.message') }
            ],
            handleEditAppeal,
            handleDeleteAppeal,
            handleAddAppeal,
            ['full_name', 'subject', 'appeal_type', 'message']
          )}

          {/* Chat Messages Tab */}
          {!loading && activeTab === 'chat' && renderDataTable(
            t('adminPanel.tables.chat.title'),
            chatMessages,
            [
              { key: 'sender', label: t('adminPanel.tables.chat.columns.sender') },
              { key: 'text', label: t('adminPanel.tables.chat.columns.text') },
              { key: 'created_at', label: t('adminPanel.tables.chat.columns.date') }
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
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingUser ? t('adminPanel.forms.users.title') : t('adminPanel.forms.users.titleNew')}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveUser();
              }}>
                <div className="space-y-6">
                  {/* Default Language Fields */}
                  <div>
                    <label htmlFor="userFullName" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.users.fields.fullName')}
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
                      {t('adminPanel.forms.users.fields.stir')}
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
                      {t('adminPanel.forms.users.fields.phone')}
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
                      {t('adminPanel.forms.users.fields.organization')}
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
                  
                  {/* Multilingual Fields Section */}
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">{t('adminPanel.forms.multilingualFields')}</h4>
                    
                    {/* Uzbek (Latin) Fields */}
                    <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                      <h5 className="font-medium text-blue-800 mb-3">O'zbek tili (Lotin)</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="userFullNameUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.users.fields.fullName')}
                          </label>
                          <input
                            type="text"
                            id="userFullNameUz"
                            value={userForm.fullName_uz}
                            onChange={(e) => setUserForm({...userForm, fullName_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="userOrganizationNameUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.users.fields.organization')}
                          </label>
                          <input
                            type="text"
                            id="userOrganizationNameUz"
                            value={userForm.organizationName_uz}
                            onChange={(e) => setUserForm({...userForm, organizationName_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Uzbek (Cyrillic) Fields */}
                    <div className="mb-6 p-4 bg-green-50 rounded-xl">
                      <h5 className="font-medium text-green-800 mb-3">Ўзбек тили (Кирил)</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="userFullNameCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.users.fields.fullName')}
                          </label>
                          <input
                            type="text"
                            id="userFullNameCy"
                            value={userForm.fullName_cy}
                            onChange={(e) => setUserForm({...userForm, fullName_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="userOrganizationNameCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.users.fields.organization')}
                          </label>
                          <input
                            type="text"
                            id="userOrganizationNameCy"
                            value={userForm.organizationName_cy}
                            onChange={(e) => setUserForm({...userForm, organizationName_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Russian Fields */}
                    <div className="mb-6 p-4 bg-red-50 rounded-xl">
                      <h5 className="font-medium text-red-800 mb-3">Русский язык</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="userFullNameRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.users.fields.fullName')}
                          </label>
                          <input
                            type="text"
                            id="userFullNameRu"
                            value={userForm.fullName_ru}
                            onChange={(e) => setUserForm({...userForm, fullName_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="userOrganizationNameRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.users.fields.organization')}
                          </label>
                          <input
                            type="text"
                            id="userOrganizationNameRu"
                            value={userForm.organizationName_ru}
                            onChange={(e) => setUserForm({...userForm, organizationName_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* English Fields */}
                    <div className="mb-6 p-4 bg-yellow-50 rounded-xl">
                      <h5 className="font-medium text-yellow-800 mb-3">English</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="userFullNameEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.users.fields.fullName')}
                          </label>
                          <input
                            type="text"
                            id="userFullNameEn"
                            value={userForm.fullName_en}
                            onChange={(e) => setUserForm({...userForm, fullName_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="userOrganizationNameEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.users.fields.organization')}
                          </label>
                          <input
                            type="text"
                            id="userOrganizationNameEn"
                            value={userForm.organizationName_en}
                            onChange={(e) => setUserForm({...userForm, organizationName_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                {t('adminPanel.cancel')}
              </Button>
              <Button variant="primary" onClick={handleSaveUser}>
                {t('adminPanel.save')}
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
                {editingPartner ? t('adminPanel.forms.partners.title') : t('adminPanel.forms.partners.titleNew')}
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
                      {t('adminPanel.forms.partners.fields.name')}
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
                      {t('adminPanel.forms.partners.fields.website')}
                    </label>
                    <input
                      type="text"
                      id="partnerWebsiteUrl"
                      value={partnerForm.website_url}
                      onChange={(e) => setPartnerForm({...partnerForm, website_url: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                      
                  <div>
                    <label htmlFor="partnerDescription" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.partners.fields.description')}
                    </label>
                    <textarea
                      id="partnerDescription"
                      rows={4}
                      value={partnerForm.description}
                      onChange={(e) => setPartnerForm({...partnerForm, description: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="partnerLogo" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.partners.fields.logo')}
                    </label>
                    <input
                      type="file"
                      id="partnerLogo"
                      accept="image/*"
                      onChange={handlePartnerLogoChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                    {partnerLogo && (
                      <p className="mt-1 text-sm text-gray-500">{t('adminPanel.forms.partners.fields.selectedFile')}: {partnerLogo.name}</p>
                    )}
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                {t('adminPanel.cancel')}
              </Button>
              <Button variant="primary" onClick={handleSavePartner}>
                {t('adminPanel.save')}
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
                {editingTestimonial ? t('adminPanel.forms.testimonials.title') : t('adminPanel.forms.testimonials.titleNew')}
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
                      {t('adminPanel.forms.testimonials.fields.clientName')}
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
                      {t('adminPanel.forms.testimonials.fields.position')}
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
                    <label htmlFor="testimonialCompanyName" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.testimonials.fields.company')}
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
                      {t('adminPanel.forms.testimonials.fields.text')}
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
                      {t('adminPanel.forms.testimonials.fields.rating')}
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
                  
                  <div>
                    <label htmlFor="testimonialAvatar" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.testimonials.fields.avatar')}
                    </label>
                    <input
                      type="file"
                      id="testimonialAvatar"
                      accept="image/*"
                      onChange={handleTestimonialAvatarChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                    {testimonialAvatar && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {testimonialAvatar.name}</p>
                    )}
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                {t('adminPanel.cancel')}
              </Button>
              <Button variant="primary" onClick={handleSaveTestimonial}>
                {t('adminPanel.save')}
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Appeal Form Modal */}
      {showAppealForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingAppeal ? t('adminPanel.forms.appeals.title') : t('adminPanel.forms.appeals.titleNew')}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveAppeal();
              }}>
                <div className="space-y-6">
                  {/* Default Language Fields */}
                  <div>
                    <label htmlFor="appealFullName" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.appeals.fields.fullName')}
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
                      {t('adminPanel.forms.appeals.fields.organization')}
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
                      {t('adminPanel.forms.appeals.fields.stir')}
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
                      {t('adminPanel.forms.appeals.fields.phone')}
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
                      {t('adminPanel.forms.appeals.fields.email')}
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
                    <label htmlFor="appealType" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.appeals.fields.type')}
                    </label>
                    <select
                      id="appealType"
                      value={appealForm.appeal_type}
                      onChange={(e) => setAppealForm({...appealForm, appeal_type: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    >
                      <option value="Taklif">{t('adminPanel.forms.appeals.types.suggestion')}</option>
                      <option value="Ariza">{t('adminPanel.forms.appeals.types.application')}</option>
                      <option value="Shikoyat">{t('adminPanel.forms.appeals.types.complaint')}</option>
                    </select>
                  </div>
                      
                  <div>
                    <label htmlFor="appealSubject" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.appeals.fields.subject')}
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
                      {t('adminPanel.forms.appeals.fields.message')}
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
                  
                  <div>
                    <label htmlFor="appealFile" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.appeals.fields.file')}
                    </label>
                    <input
                      type="file"
                      id="appealFile"
                      onChange={handleAppealFileChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                    {appealFile && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {appealFile.name}</p>
                    )}
                  </div>
                  
                  {/* Multilingual Fields Section */}
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">{t('adminPanel.forms.multilingualFields')}</h4>
                    
                    {/* Uzbek (Latin) Fields */}
                    <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                      <h5 className="font-medium text-blue-800 mb-3">O'zbek tili (Lotin)</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="appealFullNameUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.fullName')}
                          </label>
                          <input
                            type="text"
                            id="appealFullNameUz"
                            value={appealForm.full_name_uz}
                            onChange={(e) => setAppealForm({...appealForm, full_name_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealOrganizationUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.organization')}
                          </label>
                          <input
                            type="text"
                            id="appealOrganizationUz"
                            value={appealForm.organization_uz}
                            onChange={(e) => setAppealForm({...appealForm, organization_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealSubjectUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.subject')}
                          </label>
                          <input
                            type="text"
                            id="appealSubjectUz"
                            value={appealForm.subject_uz}
                            onChange={(e) => setAppealForm({...appealForm, subject_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealMessageUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.message')}
                          </label>
                          <textarea
                            id="appealMessageUz"
                            rows={3}
                            value={appealForm.message_uz}
                            onChange={(e) => setAppealForm({...appealForm, message_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Uzbek (Cyrillic) Fields */}
                    <div className="mb-6 p-4 bg-green-50 rounded-xl">
                      <h5 className="font-medium text-green-800 mb-3">Ўзбек тили (Кирил)</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="appealFullNameCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.fullName')}
                          </label>
                          <input
                            type="text"
                            id="appealFullNameCy"
                            value={appealForm.full_name_cy}
                            onChange={(e) => setAppealForm({...appealForm, full_name_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealOrganizationCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.organization')}
                          </label>
                          <input
                            type="text"
                            id="appealOrganizationCy"
                            value={appealForm.organization_cy}
                            onChange={(e) => setAppealForm({...appealForm, organization_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealSubjectCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.subject')}
                          </label>
                          <input
                            type="text"
                            id="appealSubjectCy"
                            value={appealForm.subject_cy}
                            onChange={(e) => setAppealForm({...appealForm, subject_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealMessageCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.message')}
                          </label>
                          <textarea
                            id="appealMessageCy"
                            rows={3}
                            value={appealForm.message_cy}
                            onChange={(e) => setAppealForm({...appealForm, message_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Russian Fields */}
                    <div className="mb-6 p-4 bg-red-50 rounded-xl">
                      <h5 className="font-medium text-red-800 mb-3">Русский язык</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="appealFullNameRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.fullName')}
                          </label>
                          <input
                            type="text"
                            id="appealFullNameRu"
                            value={appealForm.full_name_ru}
                            onChange={(e) => setAppealForm({...appealForm, full_name_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealOrganizationRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.organization')}
                          </label>
                          <input
                            type="text"
                            id="appealOrganizationRu"
                            value={appealForm.organization_ru}
                            onChange={(e) => setAppealForm({...appealForm, organization_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealSubjectRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.subject')}
                          </label>
                          <input
                            type="text"
                            id="appealSubjectRu"
                            value={appealForm.subject_ru}
                            onChange={(e) => setAppealForm({...appealForm, subject_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealMessageRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.message')}
                          </label>
                          <textarea
                            id="appealMessageRu"
                            rows={3}
                            value={appealForm.message_ru}
                            onChange={(e) => setAppealForm({...appealForm, message_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* English Fields */}
                    <div className="mb-6 p-4 bg-yellow-50 rounded-xl">
                      <h5 className="font-medium text-yellow-800 mb-3">English</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="appealFullNameEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.fullName')}
                          </label>
                          <input
                            type="text"
                            id="appealFullNameEn"
                            value={appealForm.full_name_en}
                            onChange={(e) => setAppealForm({...appealForm, full_name_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealOrganizationEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.organization')}
                          </label>
                          <input
                            type="text"
                            id="appealOrganizationEn"
                            value={appealForm.organization_en}
                            onChange={(e) => setAppealForm({...appealForm, organization_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealSubjectEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.subject')}
                          </label>
                          <input
                            type="text"
                            id="appealSubjectEn"
                            value={appealForm.subject_en}
                            onChange={(e) => setAppealForm({...appealForm, subject_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="appealMessageEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.appeals.fields.message')}
                          </label>
                          <textarea
                            id="appealMessageEn"
                            rows={3}
                            value={appealForm.message_en}
                            onChange={(e) => setAppealForm({...appealForm, message_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                {t('adminPanel.cancel')}
              </Button>
              <Button variant="primary" onClick={handleSaveAppeal}>
                {t('adminPanel.save')}
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Service Form Modal */}
      {showServiceForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingService ? t('adminPanel.forms.services.title') : t('adminPanel.forms.services.titleNew')}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveService();
              }}>
                <div className="space-y-6">
                  {/* Default Language Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="serviceTitle" className="block text-sm font-medium text-gray-700 mb-1">
                        {t('adminPanel.forms.services.fields.title')}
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
                      <label htmlFor="serviceCategory" className="block text-sm font-medium text-gray-700 mb-1">
                        {t('adminPanel.forms.services.fields.category')}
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
                  </div>
                  
                  <div>
                    <label htmlFor="serviceDescription" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.services.fields.description')}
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
                    <label htmlFor="detailedInfoContent" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.services.fields.detailedInfo')}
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
                      {t('adminPanel.forms.services.fields.consultationAvailable')}
                    </label>
                  </div>
                  
                  <div>
                    <label htmlFor="toolComponent" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.services.fields.toolComponent')}
                    </label>
                    <input
                      type="text"
                      id="toolComponent"
                      value={serviceForm.toolComponent}
                      onChange={(e) => setServiceForm({...serviceForm, toolComponent: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                  
                  {/* Multilingual Fields Section */}
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">{t('adminPanel.forms.multilingualFields')}</h4>
                    
                    {/* Uzbek (Latin) Fields */}
                    <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                      <h5 className="font-medium text-blue-800 mb-3">O'zbek tili (Lotin)</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="serviceTitleUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.services.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="serviceTitleUz"
                            value={serviceForm.title_uz}
                            onChange={(e) => setServiceForm({...serviceForm, title_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="serviceDescriptionUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.services.fields.description')}
                          </label>
                          <textarea
                            id="serviceDescriptionUz"
                            rows={2}
                            value={serviceForm.description_uz}
                            onChange={(e) => setServiceForm({...serviceForm, description_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="detailedInfoContentUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.services.fields.detailedInfo')}
                          </label>
                          <textarea
                            id="detailedInfoContentUz"
                            rows={3}
                            value={serviceForm.detailedInfoContent_uz}
                            onChange={(e) => setServiceForm({...serviceForm, detailedInfoContent_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Uzbek (Cyrillic) Fields */}
                    <div className="mb-6 p-4 bg-green-50 rounded-xl">
                      <h5 className="font-medium text-green-800 mb-3">Ўзбек тили (Кирил)</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="serviceTitleCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.services.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="serviceTitleCy"
                            value={serviceForm.title_cy}
                            onChange={(e) => setServiceForm({...serviceForm, title_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="serviceDescriptionCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.services.fields.description')}
                          </label>
                          <textarea
                            id="serviceDescriptionCy"
                            rows={2}
                            value={serviceForm.description_cy}
                            onChange={(e) => setServiceForm({...serviceForm, description_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="detailedInfoContentCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.services.fields.detailedInfo')}
                          </label>
                          <textarea
                            id="detailedInfoContentCy"
                            rows={3}
                            value={serviceForm.detailedInfoContent_cy}
                            onChange={(e) => setServiceForm({...serviceForm, detailedInfoContent_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Russian Fields */}
                    <div className="mb-6 p-4 bg-red-50 rounded-xl">
                      <h5 className="font-medium text-red-800 mb-3">Русский язык</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="serviceTitleRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.services.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="serviceTitleRu"
                            value={serviceForm.title_ru}
                            onChange={(e) => setServiceForm({...serviceForm, title_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="serviceDescriptionRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.services.fields.description')}
                          </label>
                          <textarea
                            id="serviceDescriptionRu"
                            rows={2}
                            value={serviceForm.description_ru}
                            onChange={(e) => setServiceForm({...serviceForm, description_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="detailedInfoContentRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.services.fields.detailedInfo')}
                          </label>
                          <textarea
                            id="detailedInfoContentRu"
                            rows={3}
                            value={serviceForm.detailedInfoContent_ru}
                            onChange={(e) => setServiceForm({...serviceForm, detailedInfoContent_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* English Fields */}
                    <div className="mb-6 p-4 bg-yellow-50 rounded-xl">
                      <h5 className="font-medium text-yellow-800 mb-3">English</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="serviceTitleEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.services.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="serviceTitleEn"
                            value={serviceForm.title_en}
                            onChange={(e) => setServiceForm({...serviceForm, title_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="serviceDescriptionEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.services.fields.description')}
                          </label>
                          <textarea
                            id="serviceDescriptionEn"
                            rows={2}
                            value={serviceForm.description_en}
                            onChange={(e) => setServiceForm({...serviceForm, description_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="detailedInfoContentEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.services.fields.detailedInfo')}
                          </label>
                          <textarea
                            id="detailedInfoContentEn"
                            rows={3}
                            value={serviceForm.detailedInfoContent_en}
                            onChange={(e) => setServiceForm({...serviceForm, detailedInfoContent_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                {t('adminPanel.cancel')}
              </Button>
              <Button variant="primary" onClick={handleSaveService}>
                {t('adminPanel.save')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* News Form Modal */}
      {showNewsForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingNews ? t('adminPanel.forms.news.title') : t('adminPanel.forms.news.titleNew')}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveNews();
              }}>
                <div className="space-y-6">
                  {/* Default Language Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="newsTitle" className="block text-sm font-medium text-gray-700 mb-1">
                        {t('adminPanel.forms.news.fields.title')}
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
                        {t('adminPanel.forms.news.fields.category')}
                      </label>
                      <input
                        type="text"
                        id="newsCategory"
                        value={newsForm.category}
                        onChange={(e) => setNewsForm({...newsForm, category: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="publishDate" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.news.fields.publishDate')}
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
                    <label htmlFor="newsExcerpt" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.news.fields.excerpt')}
                    </label>
                    <textarea
                      id="newsExcerpt"
                      rows={3}
                      value={newsForm.excerpt}
                      onChange={(e) => setNewsForm({...newsForm, excerpt: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="newsImage" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.news.fields.images')}
                    </label>
                    <input
                      type="file"
                      id="newsImage"
                      accept="image/*"
                      onChange={handleNewsImageChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                      multiple
                    />
                    {currentImage && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {currentImage.name}</p>
                    )}
                    
                    {/* Preview of selected images */}
                    {newsImages.length > 0 && (
                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">{t('adminPanel.forms.news.fields.selectedImages')}</h4>
                        <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
                          {newsImages.map((image, index) => (
                            <div key={index} className="relative group">
                              <img 
                                src={URL.createObjectURL(image)} 
                                alt={`Preview ${index}`}
                                className="w-full h-20 object-cover rounded border"
                              />
                              <button
                                type="button"
                                onClick={() => removeNewsImage(index)}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Multilingual Fields Section */}
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">{t('adminPanel.forms.multilingualFields')}</h4>
                    
                    {/* Uzbek (Latin) Fields */}
                    <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                      <h5 className="font-medium text-blue-800 mb-3">O'zbek tili (Lotin)</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="newsTitleUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.news.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="newsTitleUz"
                            value={newsForm.title_uz}
                            onChange={(e) => setNewsForm({...newsForm, title_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="newsExcerptUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.news.fields.excerpt')}
                          </label>
                          <textarea
                            id="newsExcerptUz"
                            rows={2}
                            value={newsForm.excerpt_uz}
                            onChange={(e) => setNewsForm({...newsForm, excerpt_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Uzbek (Cyrillic) Fields */}
                    <div className="mb-6 p-4 bg-green-50 rounded-xl">
                      <h5 className="font-medium text-green-800 mb-3">Ўзбек тили (Кирил)</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="newsTitleCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.news.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="newsTitleCy"
                            value={newsForm.title_cy}
                            onChange={(e) => setNewsForm({...newsForm, title_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="newsExcerptCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.news.fields.excerpt')}
                          </label>
                          <textarea
                            id="newsExcerptCy"
                            rows={2}
                            value={newsForm.excerpt_cy}
                            onChange={(e) => setNewsForm({...newsForm, excerpt_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Russian Fields */}
                    <div className="mb-6 p-4 bg-red-50 rounded-xl">
                      <h5 className="font-medium text-red-800 mb-3">Русский язык</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="newsTitleRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.news.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="newsTitleRu"
                            value={newsForm.title_ru}
                            onChange={(e) => setNewsForm({...newsForm, title_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="newsExcerptRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.news.fields.excerpt')}
                          </label>
                          <textarea
                            id="newsExcerptRu"
                            rows={2}
                            value={newsForm.excerpt_ru}
                            onChange={(e) => setNewsForm({...newsForm, excerpt_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* English Fields */}
                    <div className="mb-6 p-4 bg-yellow-50 rounded-xl">
                      <h5 className="font-medium text-yellow-800 mb-3">English</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="newsTitleEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.news.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="newsTitleEn"
                            value={newsForm.title_en}
                            onChange={(e) => setNewsForm({...newsForm, title_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="newsExcerptEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.news.fields.excerpt')}
                          </label>
                          <textarea
                            id="newsExcerptEn"
                            rows={2}
                            value={newsForm.excerpt_en}
                            onChange={(e) => setNewsForm({...newsForm, excerpt_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                {t('adminPanel.cancel')}
              </Button>
              <Button variant="primary" onClick={handleSaveNews}>
                {t('adminPanel.save')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Education Form Modal */}
      {showEducationForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200/50">
              <h3 className="text-xl font-bold text-gray-900">
                {editingEducation ? t('adminPanel.forms.education.title') : t('adminPanel.forms.education.titleNew')}
              </h3>
            </div>
            <div className="px-6 py-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                handleSaveEducation();
              }}>
                <div className="space-y-6">
                  {/* Default Language Fields */}
                  <div>
                    <label htmlFor="educationTitle" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('adminPanel.forms.education.fields.title')}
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
                      {t('adminPanel.forms.education.fields.description')}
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
                  
                  {/* Multilingual Fields Section */}
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">{t('adminPanel.forms.multilingualFields')}</h4>
                    
                    {/* Uzbek (Latin) Fields */}
                    <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                      <h5 className="font-medium text-blue-800 mb-3">O'zbek tili (Lotin)</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="educationTitleUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.education.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="educationTitleUz"
                            value={educationForm.title_uz}
                            onChange={(e) => setEducationForm({...educationForm, title_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="educationDescriptionUz" className="block text-sm font-medium text-blue-700 mb-1">
                            {t('adminPanel.forms.education.fields.description')}
                          </label>
                          <textarea
                            id="educationDescriptionUz"
                            rows={3}
                            value={educationForm.description_uz}
                            onChange={(e) => setEducationForm({...educationForm, description_uz: e.target.value})}
                            className="w-full px-4 py-2 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Uzbek (Cyrillic) Fields */}
                    <div className="mb-6 p-4 bg-green-50 rounded-xl">
                      <h5 className="font-medium text-green-800 mb-3">Ўзбек тили (Кирил)</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="educationTitleCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.education.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="educationTitleCy"
                            value={educationForm.title_cy}
                            onChange={(e) => setEducationForm({...educationForm, title_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="educationDescriptionCy" className="block text-sm font-medium text-green-700 mb-1">
                            {t('adminPanel.forms.education.fields.description')}
                          </label>
                          <textarea
                            id="educationDescriptionCy"
                            rows={3}
                            value={educationForm.description_cy}
                            onChange={(e) => setEducationForm({...educationForm, description_cy: e.target.value})}
                            className="w-full px-4 py-2 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Russian Fields */}
                    <div className="mb-6 p-4 bg-red-50 rounded-xl">
                      <h5 className="font-medium text-red-800 mb-3">Русский язык</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="educationTitleRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.education.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="educationTitleRu"
                            value={educationForm.title_ru}
                            onChange={(e) => setEducationForm({...educationForm, title_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="educationDescriptionRu" className="block text-sm font-medium text-red-700 mb-1">
                            {t('adminPanel.forms.education.fields.description')}
                          </label>
                          <textarea
                            id="educationDescriptionRu"
                            rows={3}
                            value={educationForm.description_ru}
                            onChange={(e) => setEducationForm({...educationForm, description_ru: e.target.value})}
                            className="w-full px-4 py-2 border border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* English Fields */}
                    <div className="mb-6 p-4 bg-yellow-50 rounded-xl">
                      <h5 className="font-medium text-yellow-800 mb-3">English</h5>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="educationTitleEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.education.fields.title')}
                          </label>
                          <input
                            type="text"
                            id="educationTitleEn"
                            value={educationForm.title_en}
                            onChange={(e) => setEducationForm({...educationForm, title_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="educationDescriptionEn" className="block text-sm font-medium text-yellow-700 mb-1">
                            {t('adminPanel.forms.education.fields.description')}
                          </label>
                          <textarea
                            id="educationDescriptionEn"
                            rows={3}
                            value={educationForm.description_en}
                            onChange={(e) => setEducationForm({...educationForm, description_en: e.target.value})}
                            className="w-full px-4 py-2 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="px-6 py-4 border-t border-gray-200/50 bg-gray-50/30 flex justify-end space-x-3 rounded-b-2xl">
              <Button variant="outline" onClick={closeForms}>
                {t('adminPanel.cancel')}
              </Button>
              <Button variant="primary" onClick={handleSaveEducation}>
                {t('adminPanel.save')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>

  );
}

export default AdminPanel;