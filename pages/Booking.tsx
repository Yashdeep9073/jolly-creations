import React, { useState, useEffect } from 'react';
import { CartItem, Booking } from '../types';
import { DELIVERY_FEE, CURRENCY } from '../constants';
import { Alert, Modal, Notification } from '../components/UI';
import { Trash2, Calendar, MapPin, CreditCard, Lock, Signature } from 'lucide-react';

interface BookingPageProps {
  cart: CartItem[];
  onUpdateCart: (id: string, qty: number) => void;
  onRemoveFromCart: (id: string) => void;
  onCheckout: (bookingData: Partial<Booking>) => void;
  isLoggedIn: boolean;
}

export const BookingPage: React.FC<BookingPageProps> = ({ cart, onUpdateCart, onRemoveFromCart, onCheckout, isLoggedIn }) => {
  const [step, setStep] = useState(1);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [deliveryType, setDeliveryType] = useState<'DELIVERY' | 'PICKUP'>('DELIVERY');
  const [address, setAddress] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [signature, setSignature] = useState('');
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryCost = deliveryType === 'DELIVERY' ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryCost;

  if (cart.length === 0 && step === 1) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any items yet.</p>
        <a href="#equipment" className="inline-block bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700">Browse Equipment</a>
      </div>
    );
  }

  const handleNext = () => {
    if (step === 2) {
      if (!isLoggedIn) {
        setNotification({ message: "Please login to complete your booking.", type: 'error' });
        return;
      }
      if (!eventDate) {
        setNotification({ message: "Please select an event date.", type: 'error' });
        return;
      }
      if (deliveryType === 'DELIVERY' && !address) {
        setNotification({ message: "Please enter a delivery address.", type: 'error' });
        return;
      }
    }
    setStep(s => s + 1);
  };

  const handleSubmit = () => {
    if (!termsAccepted || !signature) {
      setNotification({ message: "Please accept terms and sign the agreement.", type: 'error' });
      return;
    }
    if (!paymentMethod) {
       setNotification({ message: "Please select a payment method.", type: 'error' });
       return;
    }
    onCheckout({
      isDelivery: deliveryType === 'DELIVERY',
      deliveryAddress: address,
      eventDate: eventDate,
      totalAmount: total,
      paymentMethod: paymentMethod as any
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm font-medium text-gray-500 border-b pb-4">
          <span className={step >= 1 ? 'text-primary-600' : ''}>1. Review Cart</span>
          <span className={step >= 2 ? 'text-primary-600' : ''}>2. Logistics</span>
          <span className={step >= 3 ? 'text-primary-600' : ''}>3. Payment & Legal</span>
        </div>
      </div>

      {step === 1 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold mb-6">Review Items</h2>
          <div className="space-y-6">
            {cart.map(item => (
              <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                <div className="flex items-center space-x-4 w-full sm:w-auto">
                   <img src={item.image} alt={item.name} className="w-16 h-16 rounded object-cover bg-gray-100" />
                   <div>
                     <h4 className="font-bold text-gray-800">{item.name}</h4>
                     <p className="text-sm text-gray-500">{CURRENCY} {item.price} x {item.quantity}</p>
                   </div>
                </div>
                <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                   <div className="flex items-center border rounded">
                     <button onClick={() => onUpdateCart(item.id, Math.max(1, item.quantity - 1))} className="px-3 py-1 hover:bg-gray-100">-</button>
                     <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                     <button onClick={() => onUpdateCart(item.id, item.quantity + 1)} className="px-3 py-1 hover:bg-gray-100">+</button>
                   </div>
                   <button onClick={() => onRemoveFromCart(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded">
                     <Trash2 size={18} />
                   </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-end">
             <div className="text-right">
               <div className="text-gray-500 mb-1">Subtotal</div>
               <div className="text-2xl font-bold text-primary-600">{CURRENCY} {subtotal.toLocaleString()}</div>
               <button onClick={handleNext} className="mt-4 bg-primary-600 text-white px-8 py-3 rounded-md hover:bg-primary-700 font-medium">
                 Next Step
               </button>
             </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-8">
          <h2 className="text-xl font-bold">Delivery & Logistics</h2>
          
          {/* Event Date Selection */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">When is the event?</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 text-gray-400" size={20} />
              <input 
                type="date" 
                className="w-full border border-gray-300 rounded-md py-3 pl-10 pr-3 focus:ring-primary-500 focus:border-primary-500"
                min={new Date().toISOString().split('T')[0]}
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </div>
            <p className="text-xs text-gray-500">Inventory will be reserved for this date.</p>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">Delivery Method</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <button 
                 onClick={() => setDeliveryType('DELIVERY')}
                 className={`p-4 border rounded-lg flex items-center justify-center space-x-2 ${deliveryType === 'DELIVERY' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 hover:border-gray-300'}`}
               >
                 <MapPin size={20} />
                 <span>Delivery (+ {CURRENCY} {DELIVERY_FEE})</span>
               </button>
               <button 
                 onClick={() => setDeliveryType('PICKUP')}
                 className={`p-4 border rounded-lg flex items-center justify-center space-x-2 ${deliveryType === 'PICKUP' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 hover:border-gray-300'}`}
               >
                 <Calendar size={20} />
                 <span>Customer Pickup</span>
               </button>
            </div>
          </div>

          {deliveryType === 'DELIVERY' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Address</label>
              <textarea 
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-primary-500 focus:border-primary-500" 
                rows={3} 
                placeholder="Enter full delivery address in Lusaka..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          )}
          
          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
             <button onClick={() => setStep(1)} className="text-gray-500 hover:text-gray-800">Back</button>
             <button onClick={handleNext} className="bg-primary-600 text-white px-8 py-3 rounded-md hover:bg-primary-700 font-medium">
               Continue to Payment
             </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-8">
          <h2 className="text-xl font-bold">Payment & Confirmation</h2>

          <div className="bg-gray-50 p-4 rounded-lg flex justify-between items-center">
             <span className="font-medium text-gray-700">Total Amount Payable</span>
             <span className="text-2xl font-bold text-primary-600">{CURRENCY} {total.toLocaleString()}</span>
          </div>

          <div className="space-y-4">
             <h3 className="font-medium text-gray-900">Select Payment Method</h3>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
               {['Mobile Money (Airtel/MTN)', 'Card Payment', 'Bank Transfer', 'Pay on Delivery'].map(method => (
                 <button 
                   key={method}
                   onClick={() => setPaymentMethod(method)}
                   className={`p-3 border rounded text-sm font-medium ${paymentMethod === method ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-600'}`}
                 >
                   {method}
                 </button>
               ))}
             </div>
          </div>

          <div className="border-t border-gray-100 pt-6 space-y-4">
            <h3 className="font-medium text-gray-900 flex items-center">
              <Lock size={16} className="mr-2 text-green-500" /> Legal & Indemnity
            </h3>
            
            <div className="bg-gray-50 p-4 rounded text-xs text-gray-600 h-32 overflow-y-auto border border-gray-200">
              <p className="font-bold mb-2">TERMS AND CONDITIONS</p>
              <p className="mb-2">1. All equipment remains property of JOLLY CREATIONS.</p>
              <p className="mb-2">2. The hirer is responsible for any damage or loss during the hire period.</p>
              <p className="mb-2">3. Jumping castles require adult supervision at all times.</p>
              <p className="mb-2">4. Cancellations made less than 24 hours before the event are non-refundable.</p>
              <p>By signing below, you agree to indemnify JOLLY CREATIONS against any injury claims arising from equipment misuse.</p>
              <p className="text-gray-500 mt-2">Timestamp: {new Date().toLocaleString()}</p>
            </div>

            <div className="flex items-start space-x-3">
              <input 
                type="checkbox" 
                id="terms" 
                className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
              />
              <label htmlFor="terms" className="text-sm text-gray-600">I have read and agree to the Terms & Conditions and Indemnity Policy.</label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Digital Signature (Type Full Name)</label>
              <div className="relative">
                <Signature className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="e.g. John Doe"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center pt-4">
             <button onClick={() => setStep(2)} className="text-gray-500 hover:text-gray-800">Back</button>
             <button onClick={handleSubmit} className="bg-green-600 text-white px-8 py-3 rounded-md hover:bg-green-700 font-medium shadow-lg shadow-green-200">
               Confirm Booking
             </button>
          </div>
        </div>
      )}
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
