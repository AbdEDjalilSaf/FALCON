import { useState } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [selectedKeyType, setSelectedKeyType] = useState<'basic' | 'premium' | 'deluxe'>('premium');
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    price: serviceType === 'leak-detection' ? 180 : serviceType === 'leak-repair' ? 300 : 450
  });

  const serviceName = 
    serviceType === 'leak-detection' ? 'كشف التسريبات' : 
    serviceType === 'leak-repair' ? 'إصلاح التسريبات' : 
    'صيانة شبكة الغاز';

  const serviceIcon = 
    serviceType === 'leak-detection' ? '🔍' : 
    serviceType === 'leak-repair' ? '🔧' : 
    '🛠️';

  const handleKeyTypeChange = (type: 'basic' | 'premium' | 'deluxe') => {
    setSelectedKeyType(type);
    let prices;
    if (serviceType === 'leak-detection') {
      prices = { basic: 150, premium: 180, deluxe: 250 };
    } else if (serviceType === 'leak-repair') {
      prices = { basic: 250, premium: 300, deluxe: 400 };
    } else {
      prices = { basic: 400, premium: 450, deluxe: 600 };
    }
    setFormData({ ...formData, price: prices[type] });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      serviceType,
      ...formData
    });
  };

  return (
    <div className="p-4 pb-24 min-h-screen bg-gradient-to-b from-gray-950 via-red-950/20 to-black" dir="rtl">
      <div className="mb-6 mt-2">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl drop-shadow-[0_0_15px_rgba(255,255,255,1)]">{serviceIcon}</span>
          <h2 className="text-red-400 font-black tracking-wide text-xl">{serviceName}</h2>
        </div>
        <p className="text-red-300 font-semibold">⚠️ املأ البيانات لإتمام الطلب</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Date */}
        <div className="bg-gradient-to-br from-red-950/80 to-orange-950/80 rounded-xl p-4 shadow-[0_0_15px_rgba(220,38,38,0.5)] border-3 border-red-600 backdrop-blur-sm">
          <label className="block text-sm text-red-300 mb-2 font-bold">📅 تاريخ الخدمة</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full bg-black/50 text-white rounded-lg px-4 py-3 border-2 border-red-600 focus:border-yellow-400 focus:outline-none focus:shadow-[0_0_15px_rgba(250,204,21,0.6)] transition-all"
          />
        </div>

        {/* Time */}
        <div className="bg-gradient-to-br from-red-950/80 to-orange-950/80 rounded-xl p-4 shadow-[0_0_15px_rgba(220,38,38,0.5)] border-3 border-red-600 backdrop-blur-sm">
          <label className="block text-sm text-red-300 mb-2 font-bold">⏰ الوقت المفضل</label>
          <select
            required
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full bg-black/50 text-white rounded-lg px-4 py-3 border-2 border-red-600 focus:border-yellow-400 focus:outline-none focus:shadow-[0_0_15px_rgba(250,204,21,0.6)] transition-all"
          >
            <option value="" className="bg-black">اختر الوقت</option>
            <option value="08:00" className="bg-black">8:00 صباحاً</option>
            <option value="10:00" className="bg-black">10:00 صباحاً</option>
            <option value="12:00" className="bg-black">12:00 ظهراً</option>
            <option value="14:00" className="bg-black">2:00 مساءً</option>
            <option value="16:00" className="bg-black">4:00 مساءً</option>
            <option value="18:00" className="bg-black">6:00 مساءً</option>
          </select>
        </div>

        {/* Address */}
        <div className="bg-gradient-to-br from-red-950/80 to-orange-950/80 rounded-xl p-4 shadow-[0_0_15px_rgba(220,38,38,0.5)] border-3 border-red-600 backdrop-blur-sm">
          <label className="block text-sm text-red-300 mb-2 font-bold">📍 العنوان</label>
          <input
            type="text"
            required
            placeholder="أدخل عنوانك بالتفصيل"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full bg-black/50 text-white rounded-lg px-4 py-3 border-2 border-red-600 focus:border-yellow-400 focus:outline-none focus:shadow-[0_0_15px_rgba(250,204,21,0.6)] transition-all placeholder:text-gray-500"
          />
          <button
            type="button"
            className="mt-2 text-sm text-yellow-400 hover:text-yellow-300 flex items-center gap-1 hidden font-bold"
          >
            <span>📍</span>
            استخدام موقعي الحالي
          </button>
        </div>

        {/* Details */}
        <div className="bg-gradient-to-br from-red-950/80 to-orange-950/80 rounded-xl p-4 shadow-[0_0_15px_rgba(220,38,38,0.5)] border-3 border-red-600 backdrop-blur-sm">
          <label className="block text-sm text-red-300 mb-2 font-bold">📝 تفاصيل إضافية (اختياري)</label>
          <textarea
            rows={3}
            placeholder={serviceType === 'leak-detection' ? 'مثال: موقع التسرب، نوع الغاز' : serviceType === 'leak-repair' ? 'مثال: نوع التسرب، طبيعة التسرب' : 'مثال: نوع الغاز، مستوى الصيانة'}
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            className="w-full bg-black/50 text-white rounded-lg px-4 py-3 border-2 border-red-600 focus:border-yellow-400 focus:outline-none focus:shadow-[0_0_15px_rgba(250,204,21,0.6)] transition-all resize-none placeholder:text-gray-500"
          />
        </div>

        {/* Service Options */}
        {serviceType === 'leak-detection' && (
          <div className="bg-gradient-to-br from-red-950/80 to-orange-950/80 rounded-xl p-4 shadow-[0_0_15px_rgba(220,38,38,0.5)] border-3 border-red-600 backdrop-blur-sm">
            <label className="block text-sm text-red-300 mb-3 font-bold">✨ نوع الخدمة</label>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-3 bg-black/50 rounded-lg cursor-pointer hover:bg-black/70 border-2 border-red-700 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="keyType" 
                    checked={selectedKeyType === 'basic'}
                    onChange={() => handleKeyTypeChange('basic')}
                    className="text-red-600" 
                  />
                  <span className="text-sm text-white font-semibold">كشف أساسي</span>
                </div>
                <span className="text-sm text-yellow-300 font-bold">150 ريال</span>
              </label>
              <label className="flex items-center justify-between p-3 bg-black/50 rounded-lg cursor-pointer hover:bg-black/70 border-2 border-red-700 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="keyType" 
                    checked={selectedKeyType === 'premium'}
                    onChange={() => handleKeyTypeChange('premium')}
                    className="text-red-600" 
                  />
                  <span className="text-sm text-white font-semibold">كشف شامل</span>
                </div>
                <span className="text-sm text-yellow-300 font-bold">180 ريال</span>
              </label>
              <label className="flex items-center justify-between p-3 bg-black/50 rounded-lg cursor-pointer hover:bg-black/70 border-2 border-red-700 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="keyType" 
                    checked={selectedKeyType === 'deluxe'}
                    onChange={() => handleKeyTypeChange('deluxe')}
                    className="text-red-600" 
                  />
                  <span className="text-sm text-white font-semibold">كشف متقدم</span>
                </div>
                <span className="text-sm text-yellow-300 font-bold">250 ريال</span>
              </label>
            </div>
          </div>
        )}

        {serviceType === 'leak-repair' && (
          <div className="bg-gradient-to-br from-red-950/80 to-orange-950/80 rounded-xl p-4 shadow-[0_0_15px_rgba(220,38,38,0.5)] border-3 border-red-600 backdrop-blur-sm">
            <label className="block text-sm text-red-300 mb-3 font-bold">✨ نوع الخدمة</label>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-3 bg-black/50 rounded-lg cursor-pointer hover:bg-black/70 border-2 border-red-700 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="keyType" 
                    checked={selectedKeyType === 'basic'}
                    onChange={() => handleKeyTypeChange('basic')}
                    className="text-red-600" 
                  />
                  <span className="text-sm text-white font-semibold">إصلاح أساسي</span>
                </div>
                <span className="text-sm text-yellow-300 font-bold">250 ريال</span>
              </label>
              <label className="flex items-center justify-between p-3 bg-black/50 rounded-lg cursor-pointer hover:bg-black/70 border-2 border-red-700 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="keyType" 
                    checked={selectedKeyType === 'premium'}
                    onChange={() => handleKeyTypeChange('premium')}
                    className="text-red-600" 
                  />
                  <span className="text-sm text-white font-semibold">إصلاح شامل</span>
                </div>
                <span className="text-sm text-yellow-300 font-bold">300 ريال</span>
              </label>
              <label className="flex items-center justify-between p-3 bg-black/50 rounded-lg cursor-pointer hover:bg-black/70 border-2 border-red-700 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="keyType" 
                    checked={selectedKeyType === 'deluxe'}
                    onChange={() => handleKeyTypeChange('deluxe')}
                    className="text-red-600" 
                  />
                  <span className="text-sm text-white font-semibold">إصلاح متقدم</span>
                </div>
                <span className="text-sm text-yellow-300 font-bold">400 ريال</span>
              </label>
            </div>
          </div>
        )}

        {serviceType === 'network-maintenance' && (
          <div className="bg-gradient-to-br from-red-950/80 to-orange-950/80 rounded-xl p-4 shadow-[0_0_15px_rgba(220,38,38,0.5)] border-3 border-red-600 backdrop-blur-sm">
            <label className="block text-sm text-red-300 mb-3 font-bold">✨ نوع الخدمة</label>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-3 bg-black/50 rounded-lg cursor-pointer hover:bg-black/70 border-2 border-red-700 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="keyType" 
                    checked={selectedKeyType === 'basic'}
                    onChange={() => handleKeyTypeChange('basic')}
                    className="text-red-600" 
                  />
                  <span className="text-sm text-white font-semibold">صيانة دورية</span>
                </div>
                <span className="text-sm text-yellow-300 font-bold">400 ريال</span>
              </label>
              <label className="flex items-center justify-between p-3 bg-black/50 rounded-lg cursor-pointer hover:bg-black/70 border-2 border-red-700 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="keyType" 
                    checked={selectedKeyType === 'premium'}
                    onChange={() => handleKeyTypeChange('premium')}
                    className="text-red-600" 
                  />
                  <span className="text-sm text-white font-semibold">صيانة شاملة</span>
                </div>
                <span className="text-sm text-yellow-300 font-bold">450 ريال</span>
              </label>
              <label className="flex items-center justify-between p-3 bg-black/50 rounded-lg cursor-pointer hover:bg-black/70 border-2 border-red-700 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="keyType" 
                    checked={selectedKeyType === 'deluxe'}
                    onChange={() => handleKeyTypeChange('deluxe')}
                    className="text-red-600" 
                  />
                  <span className="text-sm text-white font-semibold">صيانة متقدمة + استبدال</span>
                </div>
                <span className="text-sm text-yellow-300 font-bold">600 ريال</span>
              </label>
            </div>
          </div>
        )}

        {/* Price Summary */}
        <div className="bg-gradient-to-br from-red-700 via-red-600 to-orange-600 rounded-xl p-5 border-4 border-yellow-400 shadow-[0_0_30px_rgba(220,38,38,1)] relative overflow-hidden">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(0,0,0,0.1),rgba(0,0,0,0.1)_10px,transparent_10px,transparent_20px)]"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-bold">💵 السعر الأساسي</span>
              <span className="text-yellow-300 font-black">{formData.price} ريال</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-bold">📊 ضريبة القيمة المضافة</span>
              <span className="text-yellow-300 font-black">{(formData.price * 0.15).toFixed(2)} ريال</span>
            </div>
            <div className="border-t-2 border-yellow-400 pt-2 mt-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-black text-lg">💰 المجموع</span>
                <span className="text-yellow-300 font-black text-2xl drop-shadow-[0_0_10px_rgba(250,204,21,1)]">{(formData.price * 1.15).toFixed(2)} ريال</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-gradient-to-br from-red-950/80 to-orange-950/80 rounded-xl p-4 shadow-[0_0_15px_rgba(220,38,38,0.5)] border-3 border-red-600 backdrop-blur-sm">
          <label className="block text-sm text-red-300 mb-3 font-bold">💳 طريقة الدفع</label>
          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 bg-black/50 rounded-lg cursor-pointer border-2 border-red-700">
              <input type="radio" name="payment" defaultChecked className="text-red-600" />
              <span className="text-sm text-white font-semibold">نقداً عند الاستلام</span>
              <span className="mr-auto text-2xl">💵</span>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white rounded-xl py-4 transition-all font-bold border-3 border-gray-600 hover:shadow-[0_0_15px_rgba(75,85,99,0.8)]"
          >
            ❌ إلغاء
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-red-700 via-red-600 to-orange-600 hover:from-red-600 hover:via-red-500 hover:to-orange-500 text-white rounded-xl py-4 shadow-[0_0_25px_rgba(220,38,38,0.8)] hover:shadow-[0_0_40px_rgba(220,38,38,1)] transition-all font-black border-3 border-red-500 hover:scale-[1.02]"
          >
            ⚡ تأكيد الطلب ⚡
          </button>
        </div>
      </form>
    </div>
  );
}