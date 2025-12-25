import { Service, ServiceCategory, NewsArticle, EducationResource, User, ChatMessage } from '../types';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Helper function to get current language
const getCurrentLanguage = (): string => {
  if (typeof window !== 'undefined') {
    // Check for language change event first
    const event = new CustomEvent('languageChanged');
    // Get language from localStorage
    const storedLang = localStorage.getItem('language');
    if (storedLang) {
      return storedLang;
    }
  }
  return 'uz'; // default language
};

// Helper function to handle API requests
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const currentLanguage = getCurrentLanguage();
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      'Accept-Language': currentLanguage,
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, defaultOptions);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    // For DELETE requests or responses with no content, return void
    if (options.method === 'DELETE' || response.status === 204) {
      return;
    }
    
    // For other requests, try to parse JSON
    try {
      return await response.json();
    } catch (jsonError) {
      // If JSON parsing fails, return empty object
      return {};
    }
  } catch (error) {
    console.error(`API request failed for ${url}:`, error);
    throw error;
  }
};

// Service API functions
export const fetchServices = async (): Promise<Service[]> => {
  return await apiRequest('/services/');
};

export const fetchServiceById = async (id: string): Promise<Service> => {
  return await apiRequest(`/services/${id}/`);
};

export const createService = async (serviceData: Omit<Service, 'id'> & { id: string }): Promise<Service> => {
  return await apiRequest('/services/', {
    method: 'POST',
    body: JSON.stringify(serviceData),
  });
};

export const updateService = async (id: string, serviceData: Partial<Service>): Promise<Service> => {
  return await apiRequest(`/services/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(serviceData),
  });
};

export const deleteService = async (id: string): Promise<void> => {
  await apiRequest(`/services/${id}/`, {
    method: 'DELETE',
  });
};

export const fetchFeaturedServices = async (): Promise<Service[]> => {
  return await apiRequest('/services/featured/');
};

export const searchServices = async (query: string): Promise<Service[]> => {
  return await apiRequest(`/services/search/?q=${encodeURIComponent(query)}`);
};

export const fetchServicesByCategory = async (category: ServiceCategory): Promise<Service[]> => {
  return await apiRequest(`/services/category/${encodeURIComponent(category)}/`);
};

// News API functions
export const fetchNews = async (): Promise<NewsArticle[]> => {
  return await apiRequest('/news/');
};

// New function for creating news with file upload
export const createNewsWithFile = async (formData: FormData): Promise<NewsArticle> => {
  return await apiRequest('/news/', {
    method: 'POST',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

// New function for updating news with file upload
export const updateNewsWithFile = async (id: string, formData: FormData): Promise<NewsArticle> => {
  return await apiRequest(`/news/${id}/`, {
    method: 'PUT',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

export const fetchNewsById = async (id: string): Promise<NewsArticle> => {
  return await apiRequest(`/news/${id}/`);
};

export const createNews = async (newsData: Omit<NewsArticle, 'id'> & { id: string }): Promise<NewsArticle> => {
  return await apiRequest('/news/', {
    method: 'POST',
    body: JSON.stringify(newsData),
  });
};

export const updateNews = async (id: string, newsData: Partial<NewsArticle>): Promise<NewsArticle> => {
  return await apiRequest(`/news/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(newsData),
  });
};

export const deleteNews = async (id: string): Promise<void> => {
  await apiRequest(`/news/${id}/`, {
    method: 'DELETE',
  });
};

// Education API functions
export const fetchEducationResources = async (): Promise<EducationResource[]> => {
  return await apiRequest('/education/');
};

export const fetchEducationResourceById = async (id: string): Promise<EducationResource> => {
  return await apiRequest(`/education/${id}/`);
};

export const createEducationResource = async (educationData: Omit<EducationResource, 'id'> & { id: string }): Promise<EducationResource> => {
  return await apiRequest('/education/', {
    method: 'POST',
    body: JSON.stringify(educationData),
  });
};

export const updateEducationResource = async (id: string, educationData: Partial<EducationResource>): Promise<EducationResource> => {
  return await apiRequest(`/education/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(educationData),
  });
};

export const deleteEducationResource = async (id: string): Promise<void> => {
  await apiRequest(`/education/${id}/`, {
    method: 'DELETE',
  });
};

// User API functions
export const registerUser = async (userData: Omit<User, 'id'>): Promise<User> => {
  return await apiRequest('/register/', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
};

export const updateUser = async (id: string, userData: Partial<User>): Promise<User> => {
  return await apiRequest(`/users/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  });
};

export const deleteUser = async (id: string): Promise<void> => {
  await apiRequest(`/users/${id}/`, {
    method: 'DELETE',
  });
};

export const fetchUsers = async (): Promise<User[]> => {
  return await apiRequest('/users/');
};

export const fetchUserById = async (id: string): Promise<User> => {
  return await apiRequest(`/users/${id}/`);
};

// Chat Message API functions
export const fetchChatMessages = async (): Promise<ChatMessage[]> => {
  return await apiRequest('/chat-messages/');
};

export const createChatMessage = async (messageData: Omit<ChatMessage, 'id'>): Promise<ChatMessage> => {
  return await apiRequest('/chat-messages/', {
    method: 'POST',
    body: JSON.stringify(messageData),
  });
};

// Appeal API functions
export const fetchAppeals = async (): Promise<any[]> => {
  return await apiRequest('/appeals/');
};

export const createAppeal = async (appealData: any): Promise<any> => {
  // For file uploads, we need to use FormData
  const formData = new FormData();
  
  // Add all fields to formData
  Object.keys(appealData).forEach(key => {
    if (key !== 'file') {
      formData.append(key, appealData[key]);
    }
  });
  
  // Add file if it exists
  if (appealData.file) {
    formData.append('file', appealData.file);
  }
  
  // Generate a unique ID for the appeal
  const now = new Date();
  const id = `APL-${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}-${Math.floor(Math.random() * 10000)}`;
  formData.append('id', id);
  
  return await apiRequest('/appeals/', {
    method: 'POST',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

export const updateAppeal = async (id: string, appealData: any): Promise<any> => {
  // For file uploads, we need to use FormData
  const formData = new FormData();
  
  // Add all fields to formData
  Object.keys(appealData).forEach(key => {
    if (key !== 'file') {
      formData.append(key, appealData[key]);
    }
  });
  
  // Add file if it exists
  if (appealData.file) {
    formData.append('file', appealData.file);
  }
  
  return await apiRequest(`/appeals/${id}/`, {
    method: 'PUT',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

export const deleteAppeal = async (id: string): Promise<void> => {
  await apiRequest(`/appeals/${id}/`, {
    method: 'DELETE',
  });
};

// Partner API functions
export const fetchPartners = async (): Promise<any[]> => {
  const partners = await apiRequest('/partners/');
  console.log('Fetched partners from API:', partners);
  return partners;
};

export const createPartner = async (partnerData: any): Promise<any> => {
  // For file uploads, we need to use FormData
  const formData = new FormData();
  
  // Add all fields to formData
  Object.keys(partnerData).forEach(key => {
    if (key !== 'logo') {
      formData.append(key, partnerData[key]);
    }
  });
  
  // Add logo if it exists
  if (partnerData.logo) {
    formData.append('logo', partnerData.logo);
  }
  
  // Generate a unique ID for the partner
  const now = new Date();
  const id = `PRT-${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}-${Math.floor(Math.random() * 10000)}`;
  formData.append('id', id);
  
  return await apiRequest('/partners/', {
    method: 'POST',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

export const updatePartner = async (id: string, partnerData: any): Promise<any> => {
  // For file uploads, we need to use FormData
  const formData = new FormData();
  
  // Add all fields to formData
  Object.keys(partnerData).forEach(key => {
    if (key !== 'logo') {
      formData.append(key, partnerData[key]);
    }
  });
  
  // Add logo if it exists
  if (partnerData.logo) {
    formData.append('logo', partnerData.logo);
  }
  
  return await apiRequest(`/partners/${id}/`, {
    method: 'PUT',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

export const deletePartner = async (id: string): Promise<void> => {
  await apiRequest(`/partners/${id}/`, {
    method: 'DELETE',
  });
};

// Testimonial API functions
export const fetchTestimonials = async (): Promise<any[]> => {
  return await apiRequest('/testimonials/');
};

export const createTestimonial = async (testimonialData: any): Promise<any> => {
  // For file uploads, we need to use FormData
  const formData = new FormData();
  
  // Add all fields to formData
  Object.keys(testimonialData).forEach(key => {
    if (key !== 'avatar') {
      formData.append(key, testimonialData[key]);
    }
  });
  
  // Add avatar if it exists
  if (testimonialData.avatar) {
    formData.append('avatar', testimonialData.avatar);
  }
  
  // Generate a unique ID for the testimonial
  const now = new Date();
  const id = `TST-${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}-${Math.floor(Math.random() * 10000)}`;
  formData.append('id', id);
  
  return await apiRequest('/testimonials/', {
    method: 'POST',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

export const updateTestimonial = async (id: string, testimonialData: any): Promise<any> => {
  // For file uploads, we need to use FormData
  const formData = new FormData();
  
  // Add all fields to formData
  Object.keys(testimonialData).forEach(key => {
    if (key !== 'avatar') {
      formData.append(key, testimonialData[key]);
    }
  });
  
  // Add avatar if it exists
  if (testimonialData.avatar) {
    formData.append('avatar', testimonialData.avatar);
  }
  
  return await apiRequest(`/testimonials/${id}/`, {
    method: 'PUT',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

export const deleteTestimonial = async (id: string): Promise<void> => {
  await apiRequest(`/testimonials/${id}/`, {
    method: 'DELETE',
  });
};

// New function for creating partner with file upload
export const createPartnerWithFile = async (formData: FormData): Promise<any> => {
  const result = await apiRequest('/partners/', {
    method: 'POST',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
  console.log('Created partner with file:', result);
  return result;
};

// New function for updating partner with file upload
export const updatePartnerWithFile = async (id: string, formData: FormData): Promise<any> => {
  console.log(`Updating partner ${id} with file`);
  const result = await apiRequest(`/partners/${id}/`, {
    method: 'PUT',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
  console.log('Updated partner with file:', result);
  return result;
};

// New function for creating testimonial with file upload
export const createTestimonialWithFile = async (formData: FormData): Promise<any> => {
  return await apiRequest('/testimonials/', {
    method: 'POST',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

// New function for updating testimonial with file upload
export const updateTestimonialWithFile = async (id: string, formData: FormData): Promise<any> => {
  return await apiRequest(`/testimonials/${id}/`, {
    method: 'PUT',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

// New function for creating appeal with file upload
export const createAppealWithFile = async (formData: FormData): Promise<any> => {
  return await apiRequest('/appeals/', {
    method: 'POST',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};

// New function for updating appeal with file upload
export const updateAppealWithFile = async (id: string, formData: FormData): Promise<any> => {
  return await apiRequest(`/appeals/${id}/`, {
    method: 'PUT',
    body: formData,
    headers: {
      // Remove Content-Type header to let browser set it with boundary for FormData
    } as any,
  });
};