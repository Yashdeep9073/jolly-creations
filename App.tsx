import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { BookingPage } from './pages/Booking';
import { SearchPage } from './pages/Search';
import { ItemCard, Modal, Alert } from './components/UI';
import { INVENTORY, MOCK_USERS, MOCK_BOOKINGS } from './constants';
import { Item, User, CartItem, Booking } from './types';
import { UserPlus, LogIn, User as UserIcon } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  
  // --- "Backend" State ---
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [inventory, setInventory] = useState<Item[]>(INVENTORY);
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS);
  
  // --- Session State ---
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // --- UI State ---
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [authEmail, setAuthEmail] = useState(''); 
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  
  const [notification, setNotification] = useState<{type: 'success' | 'error' | 'info', message: string} | null>(null);

  // --- Search Handler ---
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage('search');
    window.scrollTo(0, 0);
  };

  // --- Auth Handlers ---
  const handleLogin = () => {
    const foundUser = users.find(u => u.email === authEmail);
    if (foundUser) {
      setCurrentUser(foundUser);
      setShowLoginModal(false);
      setNotification({ type: 'success', message: `Welcome back, ${foundUser.name}!` });
      if (currentPage === 'login') setCurrentPage('home');
    } else {
      setNotification({ type: 'error', message: 'User not found. Try admin@jkc.zm' });
    }
  };

  const handleRegister = () => {
    if (!authEmail || !authName || !authPhone) {
      setNotification({ type: 'error', message: 'Please fill in all fields.' });
      return;
    }
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: authName,
      email: authEmail,
      phone: authPhone,
      role: 'CUSTOMER'
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setShowRegisterModal(false);
    setNotification({ type: 'success', message: 'Account created successfully!' });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('home');
    setCart([]);
    setNotification({ type: 'info', message: 'You have been logged out.' });
  };

  // --- Cart Handlers ---
  const addToCart = (item: Item) => {
    // Check stock
    const currentItemState = inventory.find(i => i.id === item.id);
    const cartItem = cart.find(c => c.id === item.id);
    const currentQtyInCart = cartItem ? cartItem.quantity : 0;

    if (currentItemState?.stock !== undefined && (currentQtyInCart + 1) > currentItemState.stock) {
      setNotification({ type: 'error', message: `Sorry, only ${currentItemState.stock} left in stock.` });
      return;
    }

    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, startDate: '', endDate: '' }];
    });
    setNotification({ type: 'success', message: `Added ${item.name} to cart` });
  };

  const updateCartQuantity = (id: string, qty: number) => {
    // Check stock limit
    const item = inventory.find(i => i.id === id);
    if (item?.stock !== undefined && qty > item.stock) {
       setNotification({ type: 'error', message: `Max stock available is ${item.stock}` });
       return;
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const handleCheckout = (bookingData: Partial<Booking>) => {
    if (!currentUser) return;

    // 1. Create Booking
    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      userId: currentUser.id,
      userName: currentUser.name,
      items: cart,
      totalAmount: bookingData.totalAmount || 0,
      status: 'CONFIRMED', // Auto-confirm for demo
      dateCreated: new Date().toISOString().split('T')[0],
      eventDate: bookingData.eventDate || new Date().toISOString().split('T')[0],
      isDelivery: bookingData.isDelivery || false,
      deliveryAddress: bookingData.deliveryAddress,
      paymentMethod: bookingData.paymentMethod || 'CASH',
      paymentStatus: 'PAID'
    };

    setBookings(prev => [newBooking, ...prev]);

    // 2. Update Inventory (Deduct Stock)
    setInventory(prevInv => prevInv.map(invItem => {
      const cartItem = cart.find(c => c.id === invItem.id);
      if (cartItem && invItem.stock !== undefined) {
        return { ...invItem, stock: invItem.stock - cartItem.quantity };
      }
      return invItem;
    }));

    // 3. Clear Cart & Redirect
    setTimeout(() => {
      setCart([]);
      setNotification({ type: 'success', message: 'Payment Successful! Receipt generated.' });
      setCurrentPage('dashboard');
    }, 1500);
  };

  // --- Navigation & Routing ---
  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} onAddToCart={addToCart} onSearch={handleSearch} />;
      case 'search':
        return <SearchPage query={searchQuery} onAddToCart={addToCart} />;
      case 'dashboard':
        return currentUser ? <Dashboard user={currentUser} bookings={bookings} /> : <div className="p-10 text-center">Please login to view dashboard</div>;
      case 'venues':
        return (
          <div className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-display font-bold mb-8">Our Venues</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inventory.filter(i => i.category === 'VENUE').map(item => (
                <ItemCard key={item.id} item={item} onAdd={addToCart} />
              ))}
            </div>
          </div>
        );
      case 'equipment':
        return (
           <div className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-display font-bold mb-8">Equipment Hire</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {inventory.filter(i => i.category === 'EQUIPMENT' || i.category === 'PACKAGE' || i.category === 'SERVICE').map(item => (
                <ItemCard key={item.id} item={item} onAdd={addToCart} />
              ))}
            </div>
          </div>
        );
      case 'cart':
      case 'booking':
        return (
          <BookingPage 
            cart={cart} 
            onUpdateCart={updateCartQuantity} 
            onRemoveFromCart={removeFromCart} 
            onCheckout={handleCheckout}
            isLoggedIn={!!currentUser}
          />
        );
      case 'login':
        return (
          <div className="min-h-[60vh] flex items-center justify-center">
             <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
               <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
               <input 
                 className="w-full border p-3 rounded mb-4" 
                 placeholder="Email"
                 value={authEmail}
                 onChange={(e) => setAuthEmail(e.target.value)}
               />
               <button onClick={handleLogin} className="w-full bg-primary-600 text-white p-3 rounded font-bold mb-4">
                 Sign In
               </button>
               <button onClick={() => setCurrentPage('register')} className="w-full text-primary-600 text-sm font-medium">
                 Create an Account
               </button>
               <p className="text-sm text-center text-gray-500 mt-4">Demo: Use 'admin@jkc.zm'</p>
             </div>
          </div>
        );
      case 'register':
        return (
          <div className="min-h-[60vh] flex items-center justify-center">
             <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
               <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>
               <div className="space-y-4">
                 <input 
                   className="w-full border p-3 rounded" 
                   placeholder="Full Name"
                   value={authName}
                   onChange={(e) => setAuthName(e.target.value)}
                 />
                 <input 
                   className="w-full border p-3 rounded" 
                   placeholder="Email Address"
                   value={authEmail}
                   onChange={(e) => setAuthEmail(e.target.value)}
                 />
                 <input 
                   className="w-full border p-3 rounded" 
                   placeholder="Phone Number"
                   value={authPhone}
                   onChange={(e) => setAuthPhone(e.target.value)}
                 />
                 <input 
                   type="password"
                   className="w-full border p-3 rounded" 
                   placeholder="Password"
                   value={authPassword}
                   onChange={(e) => setAuthPassword(e.target.value)}
                 />
                 <button onClick={handleRegister} className="w-full bg-primary-600 text-white p-3 rounded font-bold">
                   Register
                 </button>
                 <button onClick={() => setCurrentPage('login')} className="w-full text-gray-500 text-sm">
                   Already have an account? Login
                 </button>
               </div>
             </div>
          </div>
        );
      default:
        return <HomePage onNavigate={setCurrentPage} onAddToCart={addToCart} onSearch={handleSearch} />;
    }
  };

  // Auto-hide notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <Layout 
      user={currentUser} 
      onLogout={handleLogout} 
      onRegister={() => { setCurrentPage('register'); setShowRegisterModal(true); }}
      cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
      onNavigate={setCurrentPage}
    >
      {/* Global Notification Toast */}
      {notification && (
        <div className="fixed top-20 right-4 z-50 w-80 animate-fade-in-down">
          <Alert type={notification.type} message={notification.message} />
        </div>
      )}

      {renderPage()}

      {/* Login Modal */}
      <Modal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} title="Login">
         <div className="space-y-4">
            <input 
               className="w-full border p-3 rounded" 
               placeholder="Email"
               value={authEmail}
               onChange={(e) => setAuthEmail(e.target.value)}
            />
            <button onClick={handleLogin} className="w-full bg-primary-600 text-white p-3 rounded font-bold">
               Sign In
            </button>
         </div>
      </Modal>

      {/* Register Modal (if triggered via header) */}
      <Modal isOpen={showRegisterModal} onClose={() => setShowRegisterModal(false)} title="Create Account">
         <div className="space-y-4">
           <input 
             className="w-full border p-3 rounded" 
             placeholder="Full Name"
             value={authName}
             onChange={(e) => setAuthName(e.target.value)}
           />
           <input 
             className="w-full border p-3 rounded" 
             placeholder="Email"
             value={authEmail}
             onChange={(e) => setAuthEmail(e.target.value)}
           />
           <input 
             className="w-full border p-3 rounded" 
             placeholder="Phone"
             value={authPhone}
             onChange={(e) => setAuthPhone(e.target.value)}
           />
            <button onClick={handleRegister} className="w-full bg-primary-600 text-white p-3 rounded font-bold">
               Register
            </button>
         </div>
      </Modal>
    </Layout>
  );
};

export default App;