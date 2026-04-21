import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'leak-detection' as ServiceType,
      name: 'كشف التسريبات',
      icon: '🔍',
      description: 'فحص شامل للكشف عن تسريبات الغاز',
      price: 'من 150 ريال',
      color: 'from-red-700 via-red-600 to-red-800',
      borderColor: 'border-red-500',
      textColor: 'text-white',
      features: ['أجهزة حديثة', 'فحص شامل', 'تقرير فني', 'دقة عالية']
    },
    {
      id: 'leak-repair' as ServiceType,
      name: 'إصلاح التسريبات',
      icon: '🔧',
      description: 'إصلاح سريع وآمن لجميع أنواع التسريبات',
      price: 'من 250 ريال',
      color: 'from-orange-700 via-orange-600 to-red-700',
      borderColor: 'border-orange-500',
      textColor: 'text-white',
      features: ['إصلاح فوري', 'قطع أصلية', 'فني متخصص', 'ضمان شامل']
    },
    {
      id: 'network-maintenance' as ServiceType,
      name: 'صيانة شبكة الغاز',
      icon: '🛠️',
      description: 'صيانة دورية وشاملة لشبكة الغاز المنزلية',
      price: 'من 400 ريال',
      color: 'from-slate-800 via-slate-700 to-red-900',
      borderColor: 'border-yellow-400',
      textColor: 'text-yellow-300',
      features: ['صيانة شاملة', 'فحص كامل', 'استبدال القطع', 'ضمان سنة']
    }
  ];

  return (
    <div className="p-4 pb-24 min-h-screen bg-gradient-to-b from-gray-950 via-red-950/20 to-black" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-red-400 mb-1 font-black tracking-wide text-xl flex items-center gap-2">
          <span className="text-2xl">⚠️</span>
          اختر نوع الخدمة
        </h2>
        <p className="text-red-300 font-semibold">🚨 حدد الخدمة التي تحتاجها لإصلاح تسريب الغاز</p>
      </div>

      <div className="space-y-4">
        {services.map(service => (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className={`bg-gradient-to-br from-red-950/80 to-orange-950/80 rounded-xl overflow-hidden shadow-[0_0_25px_rgba(220,38,38,0.6)] hover:shadow-[0_0_40px_rgba(220,38,38,1)] transition-all cursor-pointer active:scale-95 border-4 ${service.borderColor} backdrop-blur-sm group`}
          >
            <div className={`bg-gradient-to-r ${service.color} p-6 ${service.textColor} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.1)_10px,rgba(0,0,0,0.1)_20px)] opacity-30"></div>
              <div className="flex items-center justify-between mb-3 relative z-10">
                <div className="flex items-center gap-3">
                  <span className="text-5xl drop-shadow-[0_0_15px_rgba(255,255,255,1)] group-hover:scale-125 transition-transform">{service.icon}</span>
                  <div>
                    <h3 className="font-black mb-1 tracking-wide text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">{service.name}</h3>
                    <p className="text-sm opacity-90 font-semibold">{service.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between relative z-10">
                <p className="opacity-90 font-black text-lg drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">{service.price}</p>
                <button className="bg-black/40 hover:bg-black/60 border-2 border-yellow-400 px-5 py-2.5 rounded-lg text-sm transition-all font-black tracking-wider shadow-[0_0_10px_rgba(250,204,21,0.6)] hover:scale-105">
                  ⚡ اطلب الآن ⚡
                </button>
              </div>
            </div>
            
            <div className="p-4 bg-black/40 relative">
              <p className="text-sm text-red-300 mb-3 font-bold flex items-center gap-2">
                <span>✨</span>
                المميزات:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-white font-semibold">
                    <span className="text-yellow-400 text-lg">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-gradient-to-br from-red-700 via-red-600 to-orange-600 rounded-xl p-5 border-4 border-yellow-400 shadow-[0_0_30px_rgba(220,38,38,1)] relative overflow-hidden animate-pulse">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(0,0,0,0.1),rgba(0,0,0,0.1)_10px,transparent_10px,transparent_20px)]"></div>
        <div className="flex items-start gap-3 relative z-10">
          <span className="text-3xl drop-shadow-[0_0_15px_rgba(255,255,255,1)]">🚨</span>
          <div>
            <p className="text-sm text-white mb-1 font-black tracking-wide">⚠️ تحذير مهم - خطر تسريب الغاز ⚠️</p>
            <p className="text-xs text-yellow-200 font-bold">
              في حالة اكتشاف تسريب غاز، اتصل بنا فوراً على <span className="text-yellow-300 font-black">+966 555 123 456</span> ولا تستخدم أي أجهزة كهربائية. نحن متاحون 24/7 لحالات الطوارئ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}