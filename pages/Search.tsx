import React from 'react';
import { INVENTORY } from '../constants';
import { ItemCard, Notification } from '../components/UI';
import { Item } from '../types';

interface SearchPageProps {
  query: string;
  onAddToCart: (item: Item) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({ query, onAddToCart }) => {
  const [showNotification, setShowNotification] = React.useState(false);

  const filtered = INVENTORY.filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase()) ||
    (item.location && item.location.toLowerCase().includes(query.toLowerCase()))
  );

  if (filtered.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 bg-gray-50">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg w-full text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">No matches found for "{query}"</h2>
            <p className="text-gray-600 mb-8 text-lg">We couldn't find exactly what you're looking for, but don't worry!</p>
            <div className="bg-primary-50 p-6 rounded-lg mb-8">
              <h3 className="font-bold text-primary-800 text-xl mb-2">Let us assist you immediately!</h3>
              <p className="text-primary-600 mb-0">Our team can source specific items or venues just for you.</p>
            </div>
            <form className="space-y-4 text-left" onSubmit={(e) => { e.preventDefault(); setShowNotification(true); }}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input type="text" placeholder="e.g. Chanda" className="w-full border border-gray-300 p-3 rounded-md focus:ring-primary-500 focus:border-primary-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input type="tel" placeholder="097..." className="w-full border border-gray-300 p-3 rounded-md focus:ring-primary-500 focus:border-primary-500" required />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">What do you need?</label>
                   <textarea placeholder="Tell us about your event..." className="w-full border border-gray-300 p-3 rounded-md focus:ring-primary-500 focus:border-primary-500" rows={4} required></textarea>
                </div>
                <button type="submit" className="w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition-colors shadow-lg">
                  Request Assistance
                </button>
            </form>
            {showNotification && (
              <Notification 
                message="Request sent! We will contact you shortly." 
                type="success" 
                onClose={() => setShowNotification(false)} 
              />
            )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-display font-bold mb-2">Search Results</h2>
      <p className="text-gray-500 mb-8">Found {filtered.length} matches for "{query}"</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(item => (
          <ItemCard key={item.id} item={item} onAdd={onAddToCart} />
        ))}
      </div>
    </div>
  );
};