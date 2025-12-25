import React from 'react';

export enum Page {
  Home = 'Bosh sahifa',
  Services = 'Xizmatlar',
  News = 'Yangiliklar',
  Education = 'Ta\'lim',
  BiznesYordamchi = 'Biznes Yordamchi',
  Appeals = "Murojaatlar",
  Membership = "A'zo bo'lish",
  About = 'Biz haqimizda',
  Assistant = 'AI Yordamchi',
  StartupMentor = 'Startap Mentor',
  Login = 'Kirish',
  Admin = 'Administrator',
}

export enum ServiceCategory {
  START = "Biznesni boshlash",
  FINANCE = "Moliyaviy xizmatlar",
  LEGAL = "Huquqiy yordam",
  MARKETING = "Marketing va sotuv",
  OPERATIONS = "Operatsion faoliyat",
  EDUCATION = "Ta'lim va Rivojlanish",
  GOVERNMENT = "Davlat xizmatlari",
}

export interface Integration {
  name: string;
  url: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  title_uz?: string;
  title_cy?: string;
  title_ru?: string;
  title_en?: string;
  description: string;
  description_uz?: string;
  description_cy?: string;
  description_ru?: string;
  description_en?: string;
  icon?: React.ComponentType<{ className?: string }>; // Make icon optional
  category: ServiceCategory;
  detailedInfoContent?: string;
  detailedInfoContent_uz?: string;
  detailedInfoContent_cy?: string;
  detailedInfoContent_ru?: string;
  detailedInfoContent_en?: string;
  consultationAvailable?: boolean;
  integrations?: Integration[];
  faqs?: FAQ[];
  toolComponent?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  title_uz?: string;
  title_cy?: string;
  title_ru?: string;
  title_en?: string;
  category: string;
  publishDate: string;
  imageUrls: string[];
  excerpt: string;
  excerpt_uz?: string;
  excerpt_cy?: string;
  excerpt_ru?: string;
  excerpt_en?: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

export interface EducationResource {
  id: string;
  title: string;
  title_uz?: string;
  title_cy?: string;
  title_ru?: string;
  title_en?: string;
  description: string;
  description_uz?: string;
  description_cy?: string;
  description_ru?: string;
  description_en?: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface User {
  id: string;
  fullName: string;
  stir: string;
  phone: string;
  organizationName: string;
}