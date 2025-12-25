import React, { useState, useEffect, useCallback } from 'react';
import Card from './common/Card';
import { SearchIcon } from '../constants';
import * as api from '../services/api';
import { useTranslation } from '../utils/translation'; // Added import

const NewsPage: React.FC = () => {
  const { t } = useTranslation(); // Added translation hook
  const [searchQuery, setSearchQuery] = useState('');
  const [newsArticles, setNewsArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Image carousel state
  const [selectedArticle, setSelectedArticle] = useState<any | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const newsData = await api.fetchNews();
        setNewsArticles(newsData);
        setError(null);
      } catch (err) {
        console.error('Error fetching news:', err);
        setError(t("newsPage.errors.loadingFailed"));
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const filteredNews = newsArticles.filter(article => 
      searchQuery.trim() === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Carousel functions
  const openCarousel = useCallback((article: any, index: number = 0) => {
    setSelectedArticle(article);
    setCurrentImageIndex(index);
  }, []);
  
  const closeCarousel = useCallback(() => {
    setSelectedArticle(null);
    setCurrentImageIndex(0);
  }, []);
  
  const nextImage = useCallback(() => {
    if (selectedArticle && selectedArticle.imageUrls) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedArticle.imageUrls.length);
    }
  }, [selectedArticle]);
  
  const prevImage = useCallback(() => {
    if (selectedArticle && selectedArticle.imageUrls) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedArticle.imageUrls.length) % selectedArticle.imageUrls.length);
    }
  }, [selectedArticle]);
  
  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedArticle) {
        if (e.key === 'Escape') {
          closeCarousel();
        } else if (e.key === 'ArrowRight') {
          nextImage();
        } else if (e.key === 'ArrowLeft') {
          prevImage();
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle, closeCarousel, nextImage, prevImage]);

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark-gray mb-4">
              <span className="text-primary-green">{t("newsPage.title.highlight")}</span> {t("newsPage.title.rest")}
            </h2>
            <p className="text-xl text-medium-gray mb-12">
            {t("newsPage.description")}
            </p>
        </div>

        <div className="mb-12 relative max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
            <SearchIcon className="w-6 h-6 text-gray-400" />
          </div>
          <input
            type="search"
            placeholder={t("newsPage.search.placeholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-16 pr-6 py-4 bg-white text-dark-gray border-2 border-gray-200 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-green text-xl placeholder-gray-500 transition-colors"
            aria-label={t("newsPage.search.label")}
          />
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-green"></div>
          </div>
        ) : error ? (
          <Card className="text-center py-20 text-medium-gray">
            <h3 className="text-2xl font-bold font-heading text-dark-gray mb-2">{t("newsPage.errors.title")}</h3>
            <p>{error}</p>
          </Card>
        ) : filteredNews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((article, index) => (
              <Card key={`${article.id}-${index}`} className="p-0 flex flex-col overflow-hidden">
                <div 
                  className="w-full h-60 overflow-hidden relative cursor-pointer"
                  onClick={() => openCarousel(article)}
                >
                  {article.imageUrls && article.imageUrls.length > 0 ? (
                    <img src={`http://127.0.0.1:8000${article.imageUrls[0]}`} alt={article.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-500">{t("newsPage.noImage")}</span>
                    </div>
                  )}
                  {article.imageUrls && article.imageUrls.length > 1 && (
                    <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                      +{article.imageUrls.length - 1}
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-sm text-primary-green font-semibold mb-2">{article.category}</p>
                  <h3 className="text-xl font-heading font-bold text-dark-gray mb-3 flex-grow">{article.title}</h3>
                  <p className="text-medium-gray text-base mb-4">{article.excerpt}</p>
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-400 font-medium">{article.publishDate}</span>
                    <a href="#" className="font-semibold text-primary-green hover:underline">{t("newsPage.readMore")} &rarr;</a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-20 text-medium-gray">
            <h3 className="text-2xl font-bold font-heading text-dark-gray mb-2">{t("newsPage.noResults.title")}</h3>
            <p>{t("newsPage.noResults.description")}</p>
          </Card>
        )}
      </div>
      
      {/* Image Carousel Modal */}
      {selectedArticle && selectedArticle.imageUrls && selectedArticle.imageUrls.length > 0 && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center p-4"
          onClick={closeCarousel}
        >
          <div 
            className="relative max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Main image */}
            <img 
              src={`http://127.0.0.1:8000${selectedArticle.imageUrls[currentImageIndex]}`}
              alt={`${selectedArticle.title} - Image ${currentImageIndex + 1}`}
              className="max-h-[80vh] max-w-full object-contain"
            />
            
            {/* Navigation arrows */}
            {selectedArticle.imageUrls.length > 1 && (
              <>
                <button 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button 
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
            
            {/* Image counter */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
              {currentImageIndex + 1} / {selectedArticle.imageUrls.length}
            </div>
            
            {/* Close button */}
            <button 
              className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              onClick={closeCarousel}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsPage;