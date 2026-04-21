import { useState } from 'react';
import { Order } from '../App';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-600 text-white border-2 border-green-400 shadow-[0_0_10px_rgba(34,197,94,0.8)]';
      case 'in-progress':
        return 'bg-orange-600 text-white border-2 border-orange-400 shadow-[0_0_10px_rgba(234,88,12,0.8)]';
      case 'pending':
        return 'bg-yellow-500 text-black border-2 border-yellow-300 shadow-[0_0_10px_rgba(250,204,21,0.8)] animate-pulse';
      case 'cancelled':
        return 'bg-red-600 text-white border-2 border-red-400 shadow-[0_0_10px_rgba(220,38,38,0.8)]';
      default:
        return 'bg-gray-600 text-white border-2 border-gray-400';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return '✅ مكتمل';
      case 'in-progress':
        return '⚡ جاري التنفيذ';
      case 'pending':
        return '⏱️ قيد الانتظار';
      case 'cancelled':
        return '❌ ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'leak-detection':
        return 'كشف التسريبات';
      case 'leak-repair':
        return 'إصلاح التسريبات';
      case 'network-maintenance':
        return 'صيانة الشبكة';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'leak-detection':
        return '🔍';
      case 'leak-repair':
        return '🔧';
      case 'network-maintenance':
        return '🛠️';
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Filter orders based on active filter
  const filteredOrders = sortedOrders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="p-4 pb-24 min-h-screen bg-gradient-to-b from-gray-950 via-red-950/20 to-black" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-red-400 mb-1 font-black tracking-wide text-xl flex items-center gap-2">
          <span className="text-2xl">📋</span>
          طلباتي
        </h2>
        <p className="text-red-300 font-semibold">تاريخ جميع طلبات إصلاح تسريبات الغاز</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-5 py-2.5 rounded-lg text-sm whitespace-nowrap transition-all font-bold border-3 ${
            activeFilter === 'all' 
              ? 'bg-red-700 text-yellow-300 shadow-[0_0_15px_rgba(220,38,38,0.8)] border-red-500 scale-105' 
              : 'bg-red-950/50 text-red-300 border-red-800 hover:bg-red-900/50 hover:text-red-200'
          }`}
        >
          🔥 الكل ({orders.length})
        </button>
        <button 
          onClick={() => setActiveFilter('in-progress')}
          className={`px-5 py-2.5 rounded-lg text-sm whitespace-nowrap transition-all font-bold border-3 ${
            activeFilter === 'in-progress' 
              ? 'bg-orange-700 text-yellow-300 shadow-[0_0_15px_rgba(234,88,12,0.8)] border-orange-500 scale-105' 
              : 'bg-orange-950/50 text-orange-300 border-orange-800 hover:bg-orange-900/50 hover:text-orange-200'
          }`}
        >
          ⚡ جاري التنفيذ ({orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length})
        </button>
        <button 
          onClick={() => setActiveFilter('completed')}
          className={`px-5 py-2.5 rounded-lg text-sm whitespace-nowrap transition-all font-bold border-3 ${
            activeFilter === 'completed' 
              ? 'bg-green-700 text-white shadow-[0_0_15px_rgba(34,197,94,0.8)] border-green-500 scale-105' 
              : 'bg-green-950/50 text-green-300 border-green-800 hover:bg-green-900/50 hover:text-green-200'
          }`}
        >
          ✅ مكتملة ({orders.filter(o => o.status === 'completed').length})
        </button>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-12 bg-gradient-to-br from-red-950/50 to-orange-950/50 rounded-xl border-4 border-red-800 backdrop-blur-sm">
          <span className="text-6xl block mb-4 animate-pulse drop-shadow-[0_0_15px_rgba(220,38,38,1)]">⚠️</span>
          <p className="text-red-300 mb-2 font-bold">لا توجد طلبات</p>
          <p className="text-sm text-red-400 font-semibold">ابدأ بطلب خدمة إصلاح تسريب الغاز</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => (
            <div key={order.id} className="bg-gradient-to-r from-red-950/80 to-orange-950/80 rounded-xl p-4 shadow-[0_0_20px_rgba(220,38,38,0.5)] border-3 border-red-600 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(220,38,38,0.8)] transition-all hover:scale-[1.02]">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">{getServiceIcon(order.serviceType)}</span>
                  <div>
                    <p className="text-white mb-1 font-bold tracking-wide">{getServiceName(order.serviceType)}</p>
                    <p className="text-sm text-red-300 font-semibold">{order.date} - {order.time}</p>
                  </div>
                </div>
                <span className={`text-xs px-3 py-1.5 rounded-full font-bold ${getStatusColor(order.status)}`}>
                  {getStatusText(order.status)}
                </span>
              </div>
              
              <div className="mb-3 pb-3 border-b-2 border-red-800/50">
                <p className="text-sm text-red-200 mb-1 font-medium">📍 {order.address}</p>
                {order.details && (
                  <p className="text-sm text-red-300/80 mt-1 font-semibold">💬 {order.details}</p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <p className="text-yellow-300 font-black text-lg drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">{order.price} ريال</p>
                {order.status === 'completed' && (
                  <button 
                    onClick={() => onReorder(order)}
                    className="text-sm text-white bg-red-700 hover:bg-red-600 px-4 py-2 rounded-lg transition-all font-bold border-2 border-red-500 hover:shadow-[0_0_15px_rgba(220,38,38,0.8)] hover:scale-105"
                  >
                    🔄 إعادة الطلب
                  </button>
                )}
                {(order.status === 'pending' || order.status === 'in-progress') && (
                  <button className="text-sm text-white bg-orange-700 hover:bg-orange-600 px-4 py-2 rounded-lg transition-all font-bold border-2 border-orange-500 hover:shadow-[0_0_15px_rgba(234,88,12,0.8)] hover:scale-105">
                    📍 تتبع الطلب
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Card */}
      {orders.length > 0 && (
        <div className="mt-6 bg-gradient-to-br from-red-700 via-red-600 to-orange-600 rounded-xl p-5 text-white shadow-[0_0_30px_rgba(220,38,38,1)] border-4 border-yellow-400 relative overflow-hidden">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(0,0,0,0.1),rgba(0,0,0,0.1)_10px,transparent_10px,transparent_20px)]"></div>
          <div className="flex items-center justify-between mb-2 relative z-10">
            <span className="text-sm font-bold">📊 إجمالي الطلبات</span>
            <span className="text-yellow-300 font-black text-lg drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">{orders.length}</span>
          </div>
          <div className="flex items-center justify-between relative z-10">
            <span className="text-sm font-bold">💰 إجمالي الإنفاق</span>
            <span className="text-yellow-300 font-black text-lg drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">
              {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)} ريال
            </span>
          </div>
        </div>
      )}
    </div>
  );
}