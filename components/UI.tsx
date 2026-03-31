import React from 'react';
import { Item, BookingStatus } from '../types';
import { CURRENCY } from '../constants';
import { ShoppingCart, Calendar, MapPin, AlertCircle, Check, Loader2, Package, X } from 'lucide-react';

// --- Card Component ---
interface ItemCardProps {
  item: Item;
  onAdd: (item: Item) => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, onAdd }) => {
  const isOutOfStock = item.stock !== undefined && item.stock <= 0;

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full ${isOutOfStock ? 'opacity-75' : ''}`}>
      <div className="relative h-48 w-full bg-gray-200">
        <img src={item.image} alt={item.name} className={`w-full h-full object-cover ${isOutOfStock ? 'grayscale' : ''}`} />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-primary-700">
          {item.category}
        </div>
        {isOutOfStock && (
           <div className="absolute inset-0 flex items-center justify-center bg-black/30">
             <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">OUT OF STOCK</span>
           </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2">{item.description}</p>
        
        {item.features && (
          <div className="mb-4 flex flex-wrap gap-1">
            {item.features.slice(0, 3).map((f, i) => (
              <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{f}</span>
            ))}
          </div>
        )}

        {item.location && (
          <div className="flex items-center text-xs text-gray-500 mb-4">
            <MapPin size={14} className="mr-1" />
            {item.location}
          </div>
        )}
        
        {item.stock !== undefined && (
          <div className={`flex items-center text-xs mb-4 font-medium ${item.stock < 5 ? 'text-red-600' : 'text-green-600'}`}>
             <Package size={14} className="mr-1" />
             {item.stock} available
          </div>
        )}

        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400 block">Starting at</span>
            <span className="text-lg font-bold text-primary-600">{CURRENCY} {item.price.toLocaleString()}</span>
          </div>
          <button 
            onClick={() => !isOutOfStock && onAdd(item)}
            disabled={isOutOfStock}
            className={`p-2 rounded-full transition-colors ${isOutOfStock ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-primary-50 text-primary-700 hover:bg-primary-100'}`}
            title="Add to Cart"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Status Badge ---
export const StatusBadge: React.FC<{ status: BookingStatus }> = ({ status }) => {
  const styles = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    CONFIRMED: 'bg-green-100 text-green-800',
    COMPLETED: 'bg-blue-100 text-blue-800',
    CANCELLED: 'bg-red-100 text-red-800'
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
      {status}
    </span>
  );
};

// --- Modal ---
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <span className="text-2xl">&times;</span>
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

// --- Alert ---
export const Alert: React.FC<{ type: 'success' | 'error' | 'info'; message: string }> = ({ type, message }) => {
  const styles = {
    success: 'bg-green-50 text-green-700 border-green-200',
    error: 'bg-red-50 text-red-700 border-red-200',
    info: 'bg-blue-50 text-blue-700 border-blue-200'
  };
  const icons = {
    success: <Check size={16} />,
    error: <AlertCircle size={16} />,
    info: <Loader2 size={16} />
  };

  return (
    <div className={`p-4 rounded-lg border flex items-start space-x-3 mb-4 ${styles[type]}`}>
      <div className="mt-0.5">{icons[type]}</div>
      <div className="text-sm">{message}</div>
    </div>
  );
};

// --- Notification ---
export const Notification: React.FC<{ message: string; type?: 'success' | 'error' | 'info'; onClose: () => void }> = ({ message, type = 'info', onClose }) => {
  const bgColors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-primary-600'
  };

  return (
    <div className="fixed bottom-4 right-4 z-[100] bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden flex items-center">
      <div className={`w-2 self-stretch ${bgColors[type]}`}></div>
      <div className="p-4 flex items-center space-x-4">
        <div className="font-bold text-gray-800">{message}</div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
          <X size={18} />
        </button>
      </div>
    </div>
  );
};
