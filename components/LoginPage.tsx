import React, { useState } from 'react';
import { Page } from '../types';
import Button from './common/Button';
import { useTranslation } from '../utils/translation'; // Added import

interface LoginPageProps {
  navigateTo: (page: Page) => void;
  onLoginSuccess: (isAdmin: boolean) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ navigateTo, onLoginSuccess }) => {
  const { t } = useTranslation(); // Added translation hook
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!username || !password) {
      setError(t("loginPage.errors.missingCredentials"));
      return;
    }

    try {
      // For demonstration, we'll simulate authentication
      // In a real application, you would make an API call here
      
      // Check if credentials match admin credentials
      if (username === 'admin' && password === 'admin123') {
        // Successful admin login
        console.log('Admin user detected, navigating to custom admin panel');
        onLoginSuccess(true);
      } else if (username && password) {
        // Successful regular user login
        console.log('Regular user login, navigating to home page');
        onLoginSuccess(false);
      } else {
        setError(t("loginPage.errors.invalidCredentials"));
      }
    } catch (err) {
      setError(t("loginPage.errors.loginFailed"));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-green to-emerald-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="bg-primary-green p-6 text-center">
          <h1 className="text-2xl font-bold text-white">{t("loginPage.title")}</h1>
          <p className="text-green-100 mt-2">{t("loginPage.subtitle")}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          <div className="mb-4">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
              {t("loginPage.form.username.label")}
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-green focus:border-primary-green outline-none transition"
              placeholder={t("loginPage.form.username.placeholder")}
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              {t("loginPage.form.password.label")}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-green focus:border-primary-green outline-none transition"
              placeholder={t("loginPage.form.password.placeholder")}
            />
          </div>
          
          <Button
            type="submit"
            variant="primary"
            className="w-full py-3"
          >
            {t("loginPage.form.submit")}
          </Button>
          
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => navigateTo(Page.Home)}
              className="text-sm text-primary-green hover:underline"
            >
              {t("loginPage.backToHome")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;