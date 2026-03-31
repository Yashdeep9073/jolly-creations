import React, { useState } from 'react';
import { ArrowRight, Star, Sparkles, MessageCircle, Search, Cake, GraduationCap } from 'lucide-react';
import { INVENTORY, TESTIMONIALS, EVENT_CATEGORIES } from '../constants';
import { ItemCard, Notification } from '../components/UI';
import { Item } from '../types';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onAddToCart: (item: Item) => void;
  onSearch: (query: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onAddToCart, onSearch }) => {
  const [searchInput, setSearchInput] = useState('');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput);
    }
  };

  // Specific Equipment Selection
  const featuredEquipment = INVENTORY.filter(i => 
    i.id === 'e1' || // Tiffany Chairs
    i.id === 'e3' || // Chaffing Dishes
    i.id === 'e4'    // Jumping Castle
  );

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative bg-primary-900 text-white overflow-hidden min-h-[85vh] flex flex-col justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-primary-900/90"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full mb-10 border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.3)] animate-pulse">
            <Sparkles size={18} className="text-secondary-400" />
            <span className="text-base font-semibold text-white tracking-wide">Welcome to our Jolly world</span>
          </div>
          
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-display font-black mb-6 leading-tight"
            style={{ textShadow: '0 0 30px rgba(139, 92, 246, 0.8), 0 0 60px rgba(236, 72, 153, 0.6)' }}
          >
            JOLLY <br/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-400 via-white to-secondary-400">CREATIONS</span>
          </h1>
          
          <p className="max-w-2xl text-xl md:text-2xl text-gray-100 mb-12 drop-shadow-md font-light">
            Premium events, magical memories, and exclusive experiences tailored just for you.
          </p>
          
          {/* Search Bar */}
          <div className="w-full max-w-2xl bg-white/95 backdrop-blur-sm rounded-full p-2 flex items-center shadow-[0_10px_40px_rgba(0,0,0,0.3)] transform hover:scale-105 transition-all duration-300">
             <div className="pl-6 pr-2 text-primary-500">
               <Search size={24} />
             </div>
             <form onSubmit={handleSearchSubmit} className="flex-grow flex">
                <input 
                  type="text" 
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search venues, equipment, or services..." 
                  className="flex-grow bg-transparent border-none focus:ring-0 text-gray-800 placeholder-gray-400 px-2 py-4 text-lg"
                />
                <button type="submit" className="bg-primary-600 text-white rounded-full px-8 py-3 font-bold hover:bg-primary-700 transition-colors shadow-lg flex items-center">
                  Search
                </button>
             </form>
          </div>
        </div>
      </section>

      {/* Event Types Selection - Visual Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center uppercase tracking-wider">Find What You Need For Your Event</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {EVENT_CATEGORIES.map((cat) => (
              <button 
                key={cat.name}
                onClick={() => onSearch(cat.name)}
                className="group relative flex flex-col items-center rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="w-full h-24 sm:h-32 bg-gray-200 relative">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>
                </div>
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-2 text-center">
                  <span className="text-white text-xs sm:text-sm font-bold shadow-sm">{cat.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Venues */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="bg-primary-100 text-primary-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Exclusive</span>
            </div>
            <h2 className="text-4xl font-display font-bold text-gray-900">Premium Venues</h2>
            <p className="text-gray-500 mt-2 text-lg">Hand-picked locations for your most special moments</p>
          </div>
          <button onClick={() => onNavigate('venues')} className="group text-primary-600 font-bold hover:text-primary-700 flex items-center bg-primary-50 px-6 py-3 rounded-full transition-colors">
            Explore All Venues <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform"/>
          </button>
        </div>
        
        {/* Displaying a wider selection of premium venues */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INVENTORY.filter(i => i.category === 'VENUE').slice(0, 12).map(item => (
            <ItemCard key={item.id} item={item} onAdd={onAddToCart} />
          ))}
        </div>
      </section>

      {/* Equipment Spotlight */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-24 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Essential Hires</h2>
            <p className="text-gray-300 text-xl">The must-haves for every successful event</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {featuredEquipment.map(item => (
               <div key={item.id} className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-secondary-500/50 transition-colors group">
                  <div className="h-56 mb-6 rounded-xl overflow-hidden relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                  <p className="text-gray-400 mb-6">{item.description}</p>
                  <button 
                    onClick={() => onAddToCart(item)}
                    className="w-full py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-secondary-400 transition-colors"
                  >
                    Hire Now
                  </button>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Bakery & Mastery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">Experience More with Jolly</h2>
          <p className="text-gray-500 mt-2">Beyond events, we offer sweetness and skill</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Bakery Banner */}
          <div className="relative h-[450px] rounded-3xl overflow-hidden group cursor-pointer shadow-2xl" onClick={() => onSearch('Bakery')}>
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
             <div className="absolute bottom-0 left-0 p-10 w-full">
                <div className="bg-secondary-500 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-white shadow-lg transform group-hover:rotate-12 transition-transform">
                  <Cake size={32} />
                </div>
                <h3 className="text-4xl font-display font-bold text-white mb-3">Jolly Bakery</h3>
                <p className="text-gray-200 mb-8 max-w-md text-lg">Custom cakes, delightful pastries, and sweet treats crafted for your most precious celebrations.</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); setNotification({ message: "Bakery ordering system coming soon! Please contact us at 0977857155.", type: 'info' }); }}
                  className="bg-white text-gray-900 px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-secondary-400 hover:text-white transition-all duration-300 shadow-xl transform group-hover:-translate-y-1"
                >
                  Place Order
                </button>
             </div>
          </div>

          {/* Mastery Banner */}
          <div className="relative h-[450px] rounded-3xl overflow-hidden group cursor-pointer shadow-2xl" onClick={() => onSearch('Workshop')}>
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/20 to-transparent"></div>
             <div className="absolute bottom-0 left-0 p-10 w-full">
                <div className="bg-primary-500 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-white shadow-lg transform group-hover:rotate-12 transition-transform">
                  < GraduationCap size={32} />
                </div>
                <h3 className="text-4xl font-display font-bold text-white mb-3">Jolly Mastery</h3>
                <p className="text-gray-200 mb-8 max-w-md text-lg">Join our exclusive workshops and learn the art of professional event planning, decor, and management.</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); setNotification({ message: "Mastery classes enrollment opening soon! Please contact us at 0977857155.", type: 'info' }); }}
                  className="bg-white text-gray-900 px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-primary-500 hover:text-white transition-all duration-300 shadow-xl transform group-hover:-translate-y-1"
                >
                  Join Class
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary-50 py-20 rounded-t-[3rem] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-center text-gray-900 mb-12">What Families Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative hover:shadow-md transition-shadow">
                 <div className="text-secondary-400 mb-4 flex">
                   {[1,2,3,4,5].map(s => <Star key={s} size={18} fill="currentColor" />)}
                 </div>
                 <p className="text-gray-600 italic mb-6 leading-relaxed">"{t.text}"</p>
                 <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold mr-3">
                      {t.author[0]}
                    </div>
                    <div className="font-bold text-gray-900">{t.author}</div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {notification && (
        <Notification 
          message={notification.message} 
          type={notification.type} 
          onClose={() => setNotification(null)} 
        />
      )}
    </div>
  );
};
