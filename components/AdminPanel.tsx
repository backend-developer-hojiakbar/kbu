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
    excerpt: ''
  });
  
  // Add image property for file upload
  const [newsImage, setNewsImage] = useState<File | null>(null);
  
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
    description: ''
  });
  
  // Add logo property for file upload
  const [partnerLogo, setPartnerLogo] = useState<File | null>(null);
  
  // Testimonial form states
  const [showTestimonialForm, setShowTestimonialForm] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<any | null>(null);
  const [testimonialForm, setTestimonialForm] = useState<any>({
    client_name: '',
    client_position: '',
    company_name: '',
    testimonial_text: '',
    rating: 5
  });
  
  // Add avatar property for file upload
  const [testimonialAvatar, setTestimonialAvatar] = useState<File | null>(null);
  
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
    message: ''
  });
  
  // Add file property for file upload
  const [appealFile, setAppealFile] = useState<File | null>(null);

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
        // Map frontend field names to backend field names
        const serviceData: any = {};
        if (serviceForm.title !== undefined) serviceData.title = serviceForm.title;
        if (serviceForm.description !== undefined) serviceData.description = serviceForm.description;
        if (serviceForm.category !== undefined) serviceData.category = serviceForm.category;
        if (serviceForm.detailedInfoContent !== undefined) serviceData.detailed_info_content = serviceForm.detailedInfoContent;
        if (serviceForm.consultationAvailable !== undefined) serviceData.consultation_available = serviceForm.consultationAvailable;
        if (serviceForm.toolComponent !== undefined) serviceData.tool_component = serviceForm.toolComponent;
        
        const updatedService = await api.updateService(editingService.id, serviceData);
        setServices(services.map(s => s.id === editingService.id ? updatedService : s));
      } else {
        // Create new service
        // Map frontend field names to backend field names
        const serviceData: any = {};
        if (serviceForm.title !== undefined) serviceData.title = serviceForm.title;
        if (serviceForm.description !== undefined) serviceData.description = serviceForm.description;
        if (serviceForm.category !== undefined) serviceData.category = serviceForm.category;
        if (serviceForm.detailedInfoContent !== undefined) serviceData.detailed_info_content = serviceForm.detailedInfoContent;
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
      category: '',
      publishDate: new Date().toISOString().split('T')[0],
      imageUrl: '',
      excerpt: ''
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
      excerpt: news.excerpt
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
        // Update existing news with file upload
        if (newsImage) {
          // If there's a new image, use FormData
          const formData = new FormData();
          formData.append('title', newsForm.title);
          formData.append('category', newsForm.category);
          formData.append('publish_date', newsForm.publishDate);
          formData.append('excerpt', newsForm.excerpt);
          if (newsImage) {
            formData.append('image', newsImage);
          }
          
          const updatedNews = await api.updateNewsWithFile(editingNews.id, formData);
          setNewsArticles(newsArticles.map(n => n.id === editingNews.id ? updatedNews : n));
        } else {
          // No image change, update normally but map field names
          const newsData: any = {};
          if (newsForm.title !== undefined) newsData.title = newsForm.title;
          if (newsForm.category !== undefined) newsData.category = newsForm.category;
          if (newsForm.publishDate !== undefined) newsData.publish_date = newsForm.publishDate;
          if (newsForm.excerpt !== undefined) newsData.excerpt = newsForm.excerpt;
          // Note: We don't send the image field if it hasn't changed
          
          const updatedNews = await api.updateNews(editingNews.id, newsData);
          setNewsArticles(newsArticles.map(n => n.id === editingNews.id ? updatedNews : n));
        }
      } else {
        // Create new news with file upload
        if (newsImage) {
          // If there's an image, use FormData
          const formData = new FormData();
          formData.append('title', newsForm.title);
          formData.append('category', newsForm.category);
          formData.append('publish_date', newsForm.publishDate);
          formData.append('excerpt', newsForm.excerpt);
          if (newsImage) {
            formData.append('image', newsImage);
          }
          
          const newNews = await api.createNewsWithFile(formData);
          setNewsArticles([...newsArticles, newNews]);
        } else {
          // No image, create normally
          const newsData: any = {};
          if (newsForm.title !== undefined) newsData.title = newsForm.title;
          if (newsForm.category !== undefined) newsData.category = newsForm.category;
          if (newsForm.publishDate !== undefined) newsData.publish_date = newsForm.publishDate;
          if (newsForm.excerpt !== undefined) newsData.excerpt = newsForm.excerpt;
          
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
        const newEducation = await api.createEducationResource(educationForm);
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
        // Map frontend field names to backend field names
        const userData: any = {};
        if (userForm.fullName !== undefined) userData.full_name = userForm.fullName;
        if (userForm.stir !== undefined) userData.stir = userForm.stir;
        if (userForm.phone !== undefined) userData.phone = userForm.phone;
        if (userForm.organizationName !== undefined) userData.organization_name = userForm.organizationName;
        
        const updatedUser = await api.updateUser(editingUser.id, userData);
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
      description: ''
    });
    setShowPartnerForm(true);
  };

  const handleEditPartner = (partner: any) => {
    console.log('Editing partner:', partner);
    console.log('All partners:', partners);
    setEditingPartner(partner);
    setPartnerForm({
      name: partner.name,
      website_url: partner.website_url || '',
      description: partner.description || ''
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
      console.log('Saving partner:', { editingPartner, partnerForm, partnerLogo });
      
      if (editingPartner) {
        // Check if we have a valid ID
        if (!editingPartner.id || editingPartner.id.trim() === '') {
          console.error('Invalid partner ID:', editingPartner.id);
          // Try to find the partner in the list by other properties
          const partnerIndex = partners.findIndex(p => 
            p.name === editingPartner.name && 
            p.website_url === editingPartner.website_url && 
            p.description === editingPartner.description
          );
          
          if (partnerIndex === -1) {
            throw new Error('Could not find partner to update');
          }
          
          console.log('Found partner at index:', partnerIndex);
          console.log('Partner at index:', partners[partnerIndex]);
          
          // Use the ID from the partners list
          const actualPartnerId = partners[partnerIndex].id;
          
          // If the actual partner also has an empty ID, we need to handle this specially
          if (!actualPartnerId || actualPartnerId.trim() === '') {
            console.warn('Partner has empty ID in database, will try to update without ID in URL');
            // In this case, we'll try to update using the index-based approach
            // This is a temporary workaround for partners with empty IDs in the database
            
            // For now, let's show an error message to the user
            throw new Error('Bu hamkor uchun ID mavjud emas. Iltimos, hamkorni o\'chirib tashlab, qayta yarating.');
          }
          
          console.log('Updating existing partner with ID:', actualPartnerId);
          
          // Update existing partner with logo upload
          if (partnerLogo) {
            // If there's a new logo, use FormData
            const formData = new FormData();
            formData.append('name', partnerForm.name);
            formData.append('website_url', partnerForm.website_url || '');
            formData.append('description', partnerForm.description || '');
            if (partnerLogo) {
              formData.append('logo', partnerLogo);
            }
            
            const updatedPartner = await api.updatePartnerWithFile(actualPartnerId, formData);
            setPartners(partners.map((p, index) => index === partnerIndex ? updatedPartner : p));
          } else {
            // No logo change, update normally
            const updatedPartner = await api.updatePartner(actualPartnerId, partnerForm);
            setPartners(partners.map((p, index) => index === partnerIndex ? updatedPartner : p));
          }
        } else {
          console.log('Updating existing partner with ID:', editingPartner.id);
          
          // Update existing partner with logo upload
          if (partnerLogo) {
            // If there's a new logo, use FormData
            const formData = new FormData();
            formData.append('name', partnerForm.name);
            formData.append('website_url', partnerForm.website_url || '');
            formData.append('description', partnerForm.description || '');
            if (partnerLogo) {
              formData.append('logo', partnerLogo);
            }
            
            const updatedPartner = await api.updatePartnerWithFile(editingPartner.id, formData);
            setPartners(partners.map(p => p.id === editingPartner.id ? updatedPartner : p));
          } else {
            // No logo change, update normally
            const updatedPartner = await api.updatePartner(editingPartner.id, partnerForm);
            setPartners(partners.map(p => p.id === editingPartner.id ? updatedPartner : p));
          }
        }
      } else {
        console.log('Creating new partner');
        
        // Create new partner with logo upload
        if (partnerLogo) {
          // If there's a logo, use FormData
          const formData = new FormData();
          formData.append('name', partnerForm.name);
          formData.append('website_url', partnerForm.website_url || '');
          formData.append('description', partnerForm.description || '');
          if (partnerLogo) {
            formData.append('logo', partnerLogo);
          }
          
          const newPartner = await api.createPartnerWithFile(formData);
          setPartners([...partners, newPartner]);
        } else {
          // No logo, create normally
          const newPartner = await api.createPartner(partnerForm);
          setPartners([...partners, newPartner]);
        }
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
      rating: 5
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
      rating: testimonial.rating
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
        // Update existing testimonial with avatar upload
        if (testimonialAvatar) {
          // If there's a new avatar, use FormData
          const formData = new FormData();
          formData.append('client_name', testimonialForm.client_name);
          formData.append('client_position', testimonialForm.client_position || '');
          formData.append('company_name', testimonialForm.company_name || '');
          formData.append('testimonial_text', testimonialForm.testimonial_text);
          formData.append('rating', testimonialForm.rating.toString());
          if (testimonialAvatar) {
            formData.append('avatar', testimonialAvatar);
          }
          
          const updatedTestimonial = await api.updateTestimonialWithFile(editingTestimonial.id, formData);
          setTestimonials(testimonials.map(t => t.id === editingTestimonial.id ? updatedTestimonial : t));
        } else {
          // No avatar change, update normally
          const updatedTestimonial = await api.updateTestimonial(editingTestimonial.id, testimonialForm);
          setTestimonials(testimonials.map(t => t.id === editingTestimonial.id ? updatedTestimonial : t));
        }
      } else {
        // Create new testimonial with avatar upload
        if (testimonialAvatar) {
          // If there's an avatar, use FormData
          const formData = new FormData();
          formData.append('client_name', testimonialForm.client_name);
          formData.append('client_position', testimonialForm.client_position || '');
          formData.append('company_name', testimonialForm.company_name || '');
          formData.append('testimonial_text', testimonialForm.testimonial_text);
          formData.append('rating', testimonialForm.rating.toString());
          if (testimonialAvatar) {
            formData.append('avatar', testimonialAvatar);
          }
          
          const newTestimonial = await api.createTestimonialWithFile(formData);
          setTestimonials([...testimonials, newTestimonial]);
        } else {
          // No avatar, create normally
          const newTestimonial = await api.createTestimonial(testimonialForm);
          setTestimonials([...testimonials, newTestimonial]);
        }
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
      message: ''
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
      message: appeal.message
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
        // Update existing appeal with file upload
        if (appealFile) {
          // If there's a new file, use FormData
          const formData = new FormData();
          formData.append('full_name', appealForm.full_name);
          formData.append('organization', appealForm.organization || '');
          formData.append('stir', appealForm.stir || '');
          formData.append('phone', appealForm.phone);
          formData.append('email', appealForm.email || '');
          formData.append('appeal_type', appealForm.appeal_type);
          formData.append('subject', appealForm.subject);
          formData.append('message', appealForm.message);
          if (appealFile) {
            formData.append('file', appealFile);
          }
          
          const updatedAppeal = await api.updateAppealWithFile(editingAppeal.id, formData);
          setAppeals(appeals.map(a => a.id === editingAppeal.id ? updatedAppeal : a));
        } else {
          // No file change, update normally
          const updatedAppeal = await api.updateAppeal(editingAppeal.id, appealForm);
          setAppeals(appeals.map(a => a.id === editingAppeal.id ? updatedAppeal : a));
        }
      } else {
        // Create new appeal with file upload
        if (appealFile) {
          // If there's a file, use FormData
          const formData = new FormData();
          formData.append('full_name', appealForm.full_name);
          formData.append('organization', appealForm.organization || '');
          formData.append('stir', appealForm.stir || '');
          formData.append('phone', appealForm.phone);
          formData.append('email', appealForm.email || '');
          formData.append('appeal_type', appealForm.appeal_type);
          formData.append('subject', appealForm.subject);
          formData.append('message', appealForm.message);
          if (appealFile) {
            formData.append('file', appealFile);
          }
          
          const newAppeal = await api.createAppealWithFile(formData);
          setAppeals([...appeals, newAppeal]);
        } else {
          // No file, create normally
          const newAppeal = await api.createAppeal(appealForm);
          setAppeals([...appeals, newAppeal]);
        }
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
      setNewsImage(file);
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
    // Reset file states
    setNewsImage(null);
    setPartnerLogo(null);
    setTestimonialAvatar(null);
    setAppealFile(null);
    // Reset form states
    setServiceForm({
      title: '',
      description: '',
      category: ServiceCategory.START,
      detailedInfoContent: '',
      consultationAvailable: false,
      toolComponent: ''
    });
    setNewsForm({
      title: '',
      category: '',
      publishDate: new Date().toISOString().split('T')[0],
      imageUrl: '',
      excerpt: ''
    });
    setEducationForm({
      title: '',
      description: ''
    });
    setUserForm({
      fullName: '',
      stir: '',
      phone: '',
      organizationName: ''
    });
    setPartnerForm({
      name: '',
      website_url: '',
      description: ''
    });
    setTestimonialForm({
      client_name: '',
      client_position: '',
      company_name: '',
      testimonial_text: '',
      rating: 5
    });
    setAppealForm({
      full_name: '',
      organization: '',
      stir: '',
      phone: '',
      email: '',
      appeal_type: 'Taklif',
      subject: '',
      message: ''
    });
  };

  // Refresh data
  const handleRefresh = () => {
    // Clear cache and fetch fresh data
    localStorage.removeItem('admin_services');
    localStorage.removeItem('admin_news');
    localStorage.removeItem('admin_education');
    localStorage.removeItem('admin_users');
    localStorage.removeItem('admin_partners');
    localStorage.removeItem('admin_testimonials');
    localStorage.removeItem('admin_appeals');
    localStorage.removeItem('admin_chat');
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

  // Search state for each table
  const [searchTerm, setSearchTerm] = useState('');
  
  // Render data table with modern styling
  const renderDataTable = (title: string, data: any[], columns: { key: string; label: string }[], onEdit: (item: any) => void, onDelete: (id: string) => void, onAdd?: () => void, searchFields?: string[]) => {
    // Filter data based on search term
    const filteredData = searchTerm && searchFields
      ? data.filter(item => 
          searchFields.some(field => 
            item[field] && item[field].toString().toLowerCase().includes(searchTerm.toLowerCase())
          )
        )
      : data;
    
    return (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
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
              {filteredData.map((item, index) => (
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
}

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
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-bold text-gray-900">Boshqaruv paneli</h2>
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                  <div className="relative w-full md:w-64">
                    <input
                      type="text"
                      placeholder="Saytda qidirish..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-green focus:border-primary-green transition-all"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <Button variant="outline" onClick={handleRefresh}>
                    Yangilash
                  </Button>
                </div>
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
            handleAddService,
            ['title', 'category', 'description']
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
            handleAddNews,
            ['title', 'category', 'excerpt']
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
            handleAddEducation,
            ['title', 'description']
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
            handleAddUser,
            ['fullName', 'stir', 'phone', 'organizationName']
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
            handleAddPartner,
            ['name', 'website_url', 'description']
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
            handleAddTestimonial,
            ['client_name', 'company_name', 'testimonial_text']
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
            handleAddAppeal,
            ['full_name', 'subject', 'appeal_type', 'message']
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
                    />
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
                    {partnerLogo && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {partnerLogo.name}</p>
                    )}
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
                    {testimonialAvatar && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {testimonialAvatar.name}</p>
                    )}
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
                    {appealFile && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {appealFile.name}</p>
                    )}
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
                    {newsImage && (
                      <p className="mt-1 text-sm text-gray-500">Tanlangan fayl: {newsImage.name}</p>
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