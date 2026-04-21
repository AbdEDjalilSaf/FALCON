import { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { DangerBanner } from './components/DangerBanner';

export type ServiceType = 'leak-detection' | 'leak-repair' | 'network-maintenance';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'leak-detection',
    date: '2024-11-25',
    time: '10:00',
    address: 'شارع الملك فهد، الرياض',
    status: 'completed',
    price: 200,
    details: 'كشف تسريب غاز في المطبخ مع الإصلاح الفوري'
  },
  {
    id: '2',
    serviceType: 'leak-repair',
    date: '2024-11-20',
    time: '14:00',
    address: 'شارع العليا، الرياض',
    status: 'completed',
    price: 350,
    details: 'إصلاح تسريب في أنبوب الغاز الرئيسي'
  },
  {
    id: '3',
    serviceType: 'network-maintenance',
    date: '2024-11-27',
    time: '16:00',
    address: 'حي النرجس، الرياض',
    status: 'in-progress',
    price: 450,
    details: 'صيانة دورية لشبكة الغاز بالكامل'
  },
  {
    id: '4',
    serviceType: 'leak-detection',
    date: '2024-11-22',
    time: '09:00',
    address: 'شارع التخصصي، الرياض',
    status: 'completed',
    price: 180,
    details: 'فحص شامل للتسريبات مع التقرير الفني'
  },
  {
    id: '5',
    serviceType: 'leak-repair',
    date: '2024-11-26',
    time: '15:30',
    address: 'حي الملقا، الرياض',
    status: 'in-progress',
    price: 280,
    details: 'إصلاح تسريب طفيف في صمام الغاز'
  },
  {
    id: '6',
    serviceType: 'network-maintenance',
    date: '2024-11-18',
    time: '08:00',
    address: 'شارع الأمير سلطان، الرياض',
    status: 'completed',
    price: 500,
    details: 'صيانة شاملة للشبكة مع استبدال القطع التالفة'
  },
  {
    id: '7',
    serviceType: 'leak-detection',
    date: '2024-11-15',
    time: '11:00',
    address: 'حي الياسمين، الرياض',
    status: 'completed',
    price: 150,
    details: 'كشف تسريب في وحدة التسخين'
  },
  {
    id: '8',
    serviceType: 'leak-repair',
    date: '2024-11-28',
    time: '13:00',
    address: 'شارع الملك عبدالله، الرياض',
    status: 'pending',
    price: 320,
    details: 'إصلاح عاجل لتسريب غاز في الحديقة'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@falconpack.site';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-black" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-red-950 via-red-900 to-orange-900 border-b-4 border-red-600 sticky top-0 z-10 shadow-[0_0_20px_rgba(220,38,38,0.8)]">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full border-3 border-yellow-400 ring-2 ring-red-600 shadow-[0_0_10px_rgba(250,204,21,0.6)]"
              />
            )}
            <span className="text-white font-bold tracking-wide">{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-yellow-300 font-bold hover:text-yellow-200 transition-all hover:scale-110 flex items-center gap-1"
              >
                <span className="text-lg">⚠️</span>
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-red-950 via-red-900 to-orange-900 border-t-4 border-red-600 max-w-md mx-auto shadow-[0_-4px_20px_rgba(220,38,38,0.8)]">
        <div className="flex justify-around py-2 bg-black">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              currentScreen === 'home' 
                ? 'text-yellow-300 bg-red-800/80 shadow-[0_0_15px_rgba(250,204,21,0.6)] scale-110 border-2 border-yellow-400' 
                : 'text-gray-200 hover:text-yellow-200 hover:scale-105'
            }`}
          >
            <span className="text-xl">🏠</span>
            <span className="text-xs font-bold tracking-wider">الرئيسية</span>
          </button>
          <button
            onClick={() => setCurrentScreen('service')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'text-yellow-300 bg-red-800/80 shadow-[0_0_15px_rgba(250,204,21,0.6)] scale-110 border-2 border-yellow-400' 
                : 'text-gray-200 hover:text-yellow-200 hover:scale-105'
            }`}
          >
            <span className="text-xl">⚠️</span>
            <span className="text-xs font-bold tracking-wider">طلب إصلاح</span>
          </button>
          <button
            onClick={() => setCurrentScreen('history')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              currentScreen === 'history' 
                ? 'text-yellow-300 bg-red-800/80 shadow-[0_0_15px_rgba(250,204,21,0.6)] scale-110 border-2 border-yellow-400' 
                : 'text-gray-200 hover:text-yellow-200 hover:scale-105'
            }`}
          >
            <span className="text-xl">📋</span>
            <span className="text-xs font-bold tracking-wider">طلباتي</span>
          </button>
          <button
            onClick={() => setCurrentScreen('profile')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              currentScreen === 'profile' 
                ? 'text-yellow-300 bg-red-800/80 shadow-[0_0_15px_rgba(250,204,21,0.6)] scale-110 border-2 border-yellow-400' 
                : 'text-gray-200 hover:text-yellow-200 hover:scale-105'
            }`}
          >
            <span className="text-xl">👤</span>
            <span className="text-xs font-bold tracking-wider">حسابي</span>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}