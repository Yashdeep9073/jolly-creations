import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { Menu, X, ShoppingBag, User as UserIcon, LogOut, ShieldCheck, Phone, MessageCircle, Share2, Home } from 'lucide-react';
import { APP_NAME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
  onRegister: () => void;
  cartCount: number;
  onNavigate: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, onRegister, cartCount, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (!localStorage.getItem('pwaPromptDismissed')) {
        setShowInstallPrompt(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        console.log('User accepted the install prompt');
      }
      setDeferredPrompt(null);
      setShowInstallPrompt(false);
    }
  };

  const handleDismissPrompt = () => {
    setShowInstallPrompt(false);
    localStorage.setItem('pwaPromptDismissed', 'true');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'JOLLY CREATIONS',
          text: 'Premium Event Management & Equipment Hire Zambia',
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing', error);
      }
    } else {
      alert('Sharing is not supported on this browser.');
    }
  };

  const NavLink = ({ page, label }: { page: string; label: string }) => (
    <button
      onClick={() => {
        onNavigate(page);
        setIsMenuOpen(false);
      }}
      className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 w-full text-left"
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-display font-bold text-primary-600 tracking-tighter">JOLLY</span>
                <span className="hidden md:block ml-2 text-sm font-bold text-gray-800 uppercase tracking-widest">{APP_NAME}</span>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-4">
              <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-primary-600 px-3 py-2 font-medium">Home</button>
              <button onClick={() => onNavigate('venues')} className="text-gray-600 hover:text-primary-600 px-3 py-2 font-medium">Venues</button>
              <button onClick={() => onNavigate('equipment')} className="text-gray-600 hover:text-primary-600 px-3 py-2 font-medium">Hire</button>
              <button onClick={() => onNavigate('about')} className="text-gray-600 hover:text-primary-600 px-3 py-2 font-medium">About</button>
              
              <div className="flex items-center border-l pl-4 space-x-4">
                <button 
                  onClick={() => onNavigate('cart')}
                  className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <ShoppingBag size={24} />
                  {cartCount > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                      {cartCount}
                    </span>
                  )}
                </button>

                {user ? (
                  <div className="relative group">
                    <button className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                      <UserIcon size={20} />
                      <span className="font-medium">{user.name.split(' ')[0]}</span>
                    </button>
                    <div className="absolute right-0 w-48 mt-2 origin-top-right bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity invisible group-hover:visible pointer-events-none group-hover:pointer-events-auto">
                      <div className="py-1">
                        <button onClick={() => onNavigate('dashboard')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">Dashboard</button>
                        <button onClick={onLogout} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left flex items-center"><LogOut size={14} className="mr-2"/> Logout</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => onNavigate('login')}
                      className="text-gray-600 hover:text-primary-600 font-medium px-3 py-2"
                    >
                      Login
                    </button>
                    <button 
                      onClick={onRegister}
                      className="bg-primary-600 text-white px-4 py-2 rounded-full font-medium hover:bg-primary-700 transition-colors"
                    >
                      Register
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <NavLink page="home" label="Home" />
              <NavLink page="venues" label="Venues" />
              <NavLink page="equipment" label="Equipment Hire" />
              <NavLink page="about" label="About Us" />
              <div className="border-t border-gray-100 my-2 pt-2">
                 <button onClick={() => { onNavigate('cart'); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-gray-700 font-medium">
                    My Cart ({cartCount})
                 </button>
                 {user ? (
                   <>
                    <button onClick={() => { onNavigate('dashboard'); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-gray-700 font-medium">Dashboard</button>
                    <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-red-600 font-medium">Logout</button>
                   </>
                 ) : (
                   <div className="space-y-2">
                      <button onClick={() => { onNavigate('login'); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-gray-600 font-medium">Login</button>
                      <button onClick={() => { onRegister(); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-primary-600 font-bold">Register</button>
                   </div>
                 )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pb-20 md:pb-0">
        {children}
      </main>

      {/* PWA Install Prompt */}
      {showInstallPrompt && (
        <div className="fixed bottom-24 left-4 right-4 md:bottom-8 md:left-auto md:right-8 md:w-96 bg-white rounded-2xl shadow-2xl p-6 border border-primary-100 z-50 animate-bounce">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-gray-900 text-lg">Install JOLLY CREATIONS on your phone for full access</h3>
            <button onClick={handleDismissPrompt} className="text-gray-400 hover:text-gray-600">
              <X size={20} />
            </button>
          </div>
          <p className="text-sm text-gray-600 mb-6">Get faster loading, offline access, and a better booking experience.</p>
          <div className="flex space-x-3">
            <button 
              onClick={handleInstallClick}
              className="flex-1 bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors"
            >
              Install App
            </button>
            <button 
              onClick={handleDismissPrompt}
              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
            >
              Not Now
            </button>
          </div>
        </div>
      )}

      {/* Mobile Fixed Bottom Menu */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-5px_20px_rgba(0,0,0,0.1)] z-50 pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
          <a href="tel:0977857155" className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-primary-600 transition-colors active:bg-gray-50 rounded-lg">
            <Phone size={22} className="mb-1" />
            <span className="text-[10px] font-medium">Call</span>
          </a>
          <a href="https://wa.me/260977857155" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full text-green-600 hover:text-green-700 transition-colors active:bg-green-50 rounded-lg">
            <MessageCircle size={22} className="mb-1" />
            <span className="text-[10px] font-medium">WhatsApp</span>
          </a>
          <button onClick={handleShare} className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-primary-600 transition-colors active:bg-gray-50 rounded-lg">
            <Share2 size={22} className="mb-1" />
            <span className="text-[10px] font-medium">Share</span>
          </button>
          <button onClick={() => onNavigate('home')} className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-primary-600 transition-colors active:bg-gray-50 rounded-lg">
            <Home size={22} className="mb-1" />
            <span className="text-[10px] font-medium">Home</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-24 md:pb-8 border-t-4 border-secondary-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <h3 className="text-2xl font-display font-bold mb-4 text-white tracking-tighter">JOLLY CREATIONS</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Zambia's premier event management and equipment hire platform. 
                Setting international standards in quality, security, and magical experiences.
              </p>
              <div className="flex flex-wrap gap-3">
                {/* Certification Badges */}
                <div className="bg-white/10 px-2 py-1 rounded border border-white/20 text-[10px] font-bold text-gray-300 flex items-center">
                  <ShieldCheck size={12} className="mr-1 text-green-400" /> ISO 9001
                </div>
                <div className="bg-white/10 px-2 py-1 rounded border border-white/20 text-[10px] font-bold text-gray-300 flex items-center">
                  <ShieldCheck size={12} className="mr-1 text-blue-400" /> ISO 27001
                </div>
                <div className="bg-white/10 px-2 py-1 rounded border border-white/20 text-[10px] font-bold text-gray-300 flex items-center">
                  <ShieldCheck size={12} className="mr-1 text-yellow-400" /> SSL SECURE
                </div>
                <div className="bg-white/10 px-2 py-1 rounded border border-white/20 text-[10px] font-bold text-gray-300 flex items-center">
                  <ShieldCheck size={12} className="mr-1 text-emerald-400" /> PCI DSS
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-6 text-secondary-400">Quick Links</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><button onClick={() => onNavigate('venues')} className="hover:text-white transition-colors">Premium Venues</button></li>
                <li><button onClick={() => onNavigate('equipment')} className="hover:text-white transition-colors">Equipment Hire</button></li>
                <li><button onClick={() => onNavigate('search')} className="hover:text-white transition-colors">Search Events</button></li>
                <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About Our Story</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-6 text-secondary-400">Legal & Compliance</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><button onClick={() => onNavigate('legal')} className="hover:text-white transition-colors">Terms & Conditions</button></li>
                <li><button onClick={() => onNavigate('legal')} className="hover:text-white transition-colors">Privacy Policy</button></li>
                <li><button onClick={() => onNavigate('legal')} className="hover:text-white transition-colors">Refund & Cancellation</button></li>
                <li><button onClick={() => onNavigate('legal')} className="hover:text-white transition-colors">Indemnity Form</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-6 text-secondary-400">Contact Us</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-start">
                  <span className="mr-2">📍</span>
                  <span>Lusaka, Zambia (Multi-Town Service)</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-2">📧</span>
                  <a href="mailto:info@jollycreations.zm" className="hover:text-white">info@jollycreations.zm</a>
                </li>
                <li className="flex items-center">
                  <span className="mr-2">📞</span>
                  <a href="tel:0977857155" className="hover:text-white font-bold text-lg text-white">0977857155</a>
                </li>
              </ul>
              <div className="mt-6 p-3 bg-white/5 rounded-lg border border-white/10 flex items-center space-x-3">
                <div className="bg-green-500/20 p-2 rounded-full">
                  <ShieldCheck size={20} className="text-green-400" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Online Protection</p>
                  <p className="text-xs text-white font-semibold">SSL Encrypted & Secure</p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs">
            <p>&copy; {new Date().getFullYear()} JOLLY CREATIONS. All rights reserved. International Standard Compliant.</p>
            <div className="flex space-x-6">
              <span className="hover:text-gray-300 cursor-pointer">Accessibility</span>
              <span className="hover:text-gray-300 cursor-pointer">Sitemap</span>
              <span className="hover:text-gray-300 cursor-pointer">Cookie Policy</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};