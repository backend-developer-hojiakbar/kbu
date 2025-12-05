import React, { useState } from 'react';
import { Page } from '../types';
import Button from './common/Button';

interface LoginPageProps {
  navigateTo: (page: Page) => void;
  onLoginSuccess: (isAdmin: boolean) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ navigateTo, onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!username || !password) {
      setError('Iltimos, foydalanuvchi nomi va parolni kiriting');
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
        setError('Noto\'g\'ri foydalanuvchi nomi yoki parol');
      }
    } catch (err) {
      setError('Kirishda xatolik yuz berdi. Iltimos, keyinroq qayta urinib ko\'ring.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-green to-emerald-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="bg-primary-green p-6 text-center">
          <h1 className="text-2xl font-bold text-white">Tizimga kirish</h1>
          <p className="text-green-100 mt-2">KBU HUB platformasiga kirish</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          <div className="mb-4">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
              Foydalanuvchi nomi
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-green focus:border-primary-green outline-none transition"
              placeholder="Foydalanuvchi nomi"
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Parol
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-green focus:border-primary-green outline-none transition"
              placeholder="Parol"
            />
          </div>
          
          <Button
            type="submit"
            variant="primary"
            className="w-full py-3"
          >
            Kirish
          </Button>
          
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => navigateTo(Page.Home)}
              className="text-sm text-primary-green hover:underline"
            >
              Bosh sahifaga qaytish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;