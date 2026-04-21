import { User, Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');

  return (
    <div className="p-4 pb-24 bg-gradient-to-b from-gray-950 via-red-950/20 to-black min-h-screen" dir="rtl">
      {/* Header */}
      

      {/* Active Orders */}
      {pendingOrders.length > 0 && (
        <div className="mb-6">
          <h3 className="text-red-400 mb-3 font-bold tracking-wide flex items-center gap-2">
            <span className="text-lg">⚡</span>
            الطلبات الحالية
          </h3>
          <div className="space-y-3">
            {pendingOrders.map(order => (
              <div key={order.id} className="bg-gradient-to-r from-red-950/80 to-orange-950/80 rounded-xl p-4 shadow-[0_0_20px_rgba(220,38,38,0.5)] border-r-4 border-yellow-400 hover:shadow-[0_0_30px_rgba(220,38,38,0.8)] transition-all hover:scale-[1.02] backdrop-blur-sm border-2 border-red-600/50">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
                      {order.serviceType === 'leak-detection' ? '🔍' : order.serviceType === 'leak-repair' ? '🔧' : '🛠️'}
                    </span>
                    <div>
                      <p className="text-white font-bold tracking-wide">
                        {order.serviceType === 'leak-detection' ? 'كشف التسريبات' : order.serviceType === 'leak-repair' ? 'إصلاح التسريبات' : 'صيانة الشبكة'}
                      </p>
                      <p className="text-sm text-red-300 font-semibold">{order.date} - {order.time}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1.5 rounded-full font-bold border-2 ${
                    order.status === 'in-progress' 
                      ? 'bg-orange-600 text-white border-orange-400 shadow-[0_0_10px_rgba(234,88,12,0.8)]' 
                      : 'bg-yellow-500 text-black border-yellow-300 shadow-[0_0_10px_rgba(250,204,21,0.8)] animate-pulse'
                  }`}>
                    {order.status === 'in-progress' ? '⚡ جاري التنفيذ' : '⏱️ قيد الانتظار'}
                  </span>
                </div>
                <p className="text-sm text-red-200 mb-2 font-medium">📍 {order.address}</p>
                <div className="flex items-center justify-between pt-2 border-t-2 border-red-800/50">
                  <p className="text-yellow-300 font-black text-lg drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">{order.price} ريال</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Services Grid */}
      <div className="mb-6">
        <h3 className="text-red-400 mb-3 font-bold tracking-wide flex items-center gap-2">
          <span className="text-lg">⚠️</span>
          خدماتنا الطارئة
        </h3>
        <div className="grid grid-cols-1 gap-3">
          <button
            onClick={onSelectService}
            className="relative bg-gradient-to-br from-red-700 via-red-600 to-red-800 text-white rounded-xl p-6 shadow-[0_0_25px_rgba(220,38,38,0.8)] hover:shadow-[0_0_40px_rgba(220,38,38,1)] transition-all active:scale-95 border-4 border-red-500 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.1)_10px,rgba(0,0,0,0.1)_20px)] opacity-30"></div>
            <div className="flex items-center gap-4 relative z-10">
              <span className="text-5xl drop-shadow-[0_0_15px_rgba(255,255,255,1)] group-hover:scale-125 transition-transform">🔍</span>
              <div className="text-right">
                <p className="text-xl font-black mb-1 tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">كشف التسريبات</p>
                <p className="text-sm text-red-100 font-semibold">فحص شامل للغاز بأحدث الأجهزة ⚡</p>
              </div>
            </div>
          </button>
          
          <button
            onClick={onSelectService}
            className="relative bg-gradient-to-br from-orange-700 via-orange-600 to-red-700 text-white rounded-xl p-6 shadow-[0_0_25px_rgba(234,88,12,0.8)] hover:shadow-[0_0_40px_rgba(234,88,12,1)] transition-all active:scale-95 border-4 border-orange-500 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.1)_10px,rgba(0,0,0,0.1)_20px)] opacity-30"></div>
            <div className="flex items-center gap-4 relative z-10">
              <span className="text-5xl drop-shadow-[0_0_15px_rgba(255,255,255,1)] group-hover:scale-125 transition-transform">🔧</span>
              <div className="text-right">
                <p className="text-xl font-black mb-1 tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">إصلاح التسريبات</p>
                <p className="text-sm text-orange-100 font-semibold">إصلاح سريع وآمن لجميع التسريبات 🚨</p>
              </div>
            </div>
          </button>
          
          <button
            onClick={onSelectService}
            className="relative bg-gradient-to-br from-slate-800 via-slate-700 to-red-900 text-yellow-300 rounded-xl p-6 shadow-[0_0_25px_rgba(71,85,105,0.8)] hover:shadow-[0_0_40px_rgba(220,38,38,0.8)] transition-all active:scale-95 border-4 border-yellow-400 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.1)_10px,rgba(0,0,0,0.1)_20px)] opacity-30"></div>
            <div className="flex items-center gap-4 relative z-10">
              <span className="text-5xl drop-shadow-[0_0_15px_rgba(250,204,21,1)] group-hover:scale-125 transition-transform">🛠️</span>
              <div className="text-right">
                <p className="text-xl font-black mb-1 tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">صيانة الشبكة</p>
                <p className="text-sm text-yellow-200 font-semibold">صيانة دورية وشاملة لشبكة الغاز 🔥</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Emergency Warning */}
      <div className="mb-6">
        <div className="relative bg-gradient-to-br from-red-700 via-red-600 to-orange-600 rounded-xl p-5 text-white shadow-[0_0_30px_rgba(220,38,38,1)] border-4 border-yellow-400 overflow-hidden animate-pulse">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(0,0,0,0.1),rgba(0,0,0,0.1)_10px,transparent_10px,transparent_20px)]"></div>
          <div className="flex items-center gap-3 mb-3 relative z-10">
            <span className="text-4xl drop-shadow-[0_0_15px_rgba(255,255,255,1)]">🚨</span>
            <div>
              <p className="font-black text-xl tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">⚠️ تحذير هام - السلامة أولاً ⚠️</p>
              <p className="text-sm text-yellow-200 font-bold mt-1">في حالة شم رائحة الغاز:</p>
            </div>
          </div>
          <ul className="text-sm text-white mr-12 space-y-2 relative z-10 font-bold">
            <li className="flex items-center gap-2">
              <span className="text-yellow-300">❌</span>
              لا تستخدم الكهرباء أو النار
            </li>
            <li className="flex items-center gap-2">
              <span className="text-yellow-300">🪟</span>
              افتح النوافذ فوراً
            </li>
            <li className="flex items-center gap-2 bg-black/30 p-2 rounded-lg border-2 border-yellow-400">
              <span className="text-yellow-300">📞</span>
              اتصل بنا على: <span className="font-black text-yellow-300 text-lg drop-shadow-[0_0_5px_rgba(250,204,21,1)]">+966 555 123 456</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Features */}
      <div className="mb-6">
        <h3 className="text-red-400 mb-3 font-bold tracking-wide flex items-center gap-2">
          <span className="text-lg">🏆</span>
          لماذا نحن؟
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-red-950/80 to-red-900/80 rounded-xl p-4 border-3 border-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)] backdrop-blur-sm">
            <span className="text-3xl block mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">⚡</span>
            <p className="text-sm font-bold text-white">استجابة فورية</p>
            <p className="text-xs text-red-300 font-semibold">نصلك خلال 15 دقيقة</p>
          </div>
          <div className="bg-gradient-to-br from-orange-950/80 to-orange-900/80 rounded-xl p-4 border-3 border-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.5)] backdrop-blur-sm">
            <span className="text-3xl block mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">🛡️</span>
            <p className="text-sm font-bold text-white">معتمدون رسمياً</p>
            <p className="text-xs text-orange-300 font-semibold">فريق مرخص ومدرب</p>
          </div>
          <div className="bg-gradient-to-br from-green-950/80 to-green-900/80 rounded-xl p-4 border-3 border-green-600 shadow-[0_0_15px_rgba(34,197,94,0.5)] backdrop-blur-sm">
            <span className="text-3xl block mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">🕐</span>
            <p className="text-sm font-bold text-white">خدمة 24/7</p>
            <p className="text-xs text-green-300 font-semibold">على مدار الساعة</p>
          </div>
          <div className="bg-gradient-to-br from-blue-950/80 to-blue-900/80 rounded-xl p-4 border-3 border-blue-600 shadow-[0_0_15px_rgba(59,130,246,0.5)] backdrop-blur-sm">
            <span className="text-3xl block mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">✅</span>
            <p className="text-sm font-bold text-white">ضمان الجودة</p>
            <p className="text-xs text-blue-300 font-semibold">ضمان على جميع الأعمال</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mb-6">
        <h3 className="text-red-400 mb-3 font-bold tracking-wide flex items-center gap-2">
          <span className="text-lg">📊</span>
          إحصائياتك
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-red-950/80 to-red-900/80 rounded-xl p-4 text-center shadow-[0_0_15px_rgba(220,38,38,0.5)] border-3 border-red-600 backdrop-blur-sm">
            <p className="text-3xl text-yellow-300 mb-1 font-black drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">{orders.length}</p>
            <p className="text-xs text-red-300 font-bold">إجمالي الطلبات</p>
          </div>
          <div className="bg-gradient-to-br from-green-950/80 to-green-900/80 rounded-xl p-4 text-center shadow-[0_0_15px_rgba(34,197,94,0.5)] border-3 border-green-600 backdrop-blur-sm">
            <p className="text-3xl text-yellow-300 mb-1 font-black drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">{orders.filter(o => o.status === 'completed').length}</p>
            <p className="text-xs text-green-300 font-bold">طلبات مكتملة</p>
          </div>
          <div className="bg-gradient-to-br from-orange-950/80 to-orange-900/80 rounded-xl p-4 text-center shadow-[0_0_15px_rgba(234,88,12,0.5)] border-3 border-orange-600 backdrop-blur-sm">
            <p className="text-3xl text-yellow-300 mb-1 font-black drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">
              {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
            </p>
            <p className="text-xs text-orange-300 font-bold">ريال تم إنفاقه</p>
          </div>
        </div>
      </div>
    </div>
  );
}