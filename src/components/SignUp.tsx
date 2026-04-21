import { useState } from 'react';
import { User } from '../App';
import falconLogo from "../imports/FALCON_PACK_-logo_(1)-1.png";

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreedToTerms) {
      alert('يجب الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };
    
    setTimeout(() => {
      onSignUp(newUser);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full bg-gradient-to-br from-gray-950 via-black to-gray-900 rounded-3xl shadow-[0_0_60px_rgba(239,68,68,0.5),0_0_100px_rgba(251,146,60,0.3)] p-8 border-4 border-red-600/40 relative overflow-hidden">
        {/* Background danger pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_48%,#dc2626_49%,#dc2626_51%,transparent_52%)] bg-[length:20px_20px]"></div>
        </div>

        <button
          onClick={onBack}
          className="mb-4 text-orange-400 hover:text-red-500 flex items-center gap-2 font-bold relative z-10 transition-all hover:scale-105"
        >
          <span className="text-xl">→</span>
          رجوع
        </button>

        <div className="text-center mb-8 relative z-10">
          <div className="flex justify-center mb-4">
            <div className="w-24 h-24 bg-gradient-to-br from-red-600 via-orange-600 to-red-700 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(239,68,68,0.8),0_0_80px_rgba(251,146,60,0.5)] border-4 border-red-500 animate-pulse">
            </div>
          </div>
          <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-600 mb-3 drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]">
            ⚠️ إنشاء حساب جديد ⚠️
          </h2>
          <p className="text-orange-400 font-bold text-lg drop-shadow-[0_0_10px_rgba(251,146,60,0.3)]">
            انضم إلى FALCON PACK - خدمات الغاز الطارئة
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div>
            <label className="block text-sm text-orange-400 mb-2 font-bold uppercase tracking-wider">
              🔥 الاسم الكامل
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="أحمد محمد"
              className="w-full bg-gray-950 text-orange-100 rounded-xl py-4 px-6 border-3 border-red-600/50 focus:border-red-500 focus:outline-none focus:shadow-[0_0_20px_rgba(239,68,68,0.5)] transition-all font-bold placeholder:text-gray-600"
            />
          </div>

          <div>
            <label className="block text-sm text-orange-400 mb-2 font-bold uppercase tracking-wider">
              🔥 البريد الإلكتروني
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="example@falconpack.site"
              className="w-full bg-gray-950 text-orange-100 rounded-xl py-4 px-6 border-3 border-red-600/50 focus:border-red-500 focus:outline-none focus:shadow-[0_0_20px_rgba(239,68,68,0.5)] transition-all font-bold placeholder:text-gray-600"
            />
          </div>

          <div>
            <label className="block text-sm text-orange-400 mb-2 font-bold uppercase tracking-wider">
              🔥 كلمة المرور
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-gray-950 text-orange-100 rounded-xl py-4 px-6 border-3 border-red-600/50 focus:border-red-500 focus:outline-none focus:shadow-[0_0_20px_rgba(239,68,68,0.5)] transition-all font-bold placeholder:text-gray-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400 hover:text-red-500 transition-colors text-xl"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            <p className="text-xs text-red-400 mt-2 font-bold">⚠️ يجب أن تكون 6 أحرف على الأقل</p>
          </div>

          <div>
            <label className="block text-sm text-orange-400 mb-2 font-bold uppercase tracking-wider">
              🔥 تأكيد كلمة المرور
            </label>
            <input
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="••••••••"
              className="w-full bg-gray-950 text-orange-100 rounded-xl py-4 px-6 border-3 border-red-600/50 focus:border-red-500 focus:outline-none focus:shadow-[0_0_20px_rgba(239,68,68,0.5)] transition-all font-bold placeholder:text-gray-600"
            />
          </div>

          {/* Checkbox للموافقة على الشروط */}
          <div className="bg-gradient-to-br from-red-950/80 to-orange-950/60 border-4 border-red-600/60 rounded-xl p-5 shadow-[0_0_30px_rgba(239,68,68,0.3)] relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.1),transparent_70%)] pointer-events-none"></div>
            <label className="flex items-start gap-3 cursor-pointer relative z-10">
              <input
                type="checkbox"
                required
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-1 w-6 h-6 text-red-600 border-red-500 rounded focus:ring-red-500 focus:ring-4 bg-gray-950"
              />
              <span className="text-sm text-orange-200 flex-1 font-bold leading-relaxed">
                ⚠️ أوافق على{' '}
                <button 
                  type="button"
                  onClick={onTerms}
                  className="text-red-400 hover:text-red-300 underline font-black decoration-2 hover:scale-105 inline-block transition-all"
                >
                  شروط الاستخدام
                </button>
                {' '}و{' '}
                <button 
                  type="button"
                  onClick={onPrivacy}
                  className="text-red-400 hover:text-red-300 underline font-black decoration-2 hover:scale-105 inline-block transition-all"
                >
                  سياسة الخصوصية
                </button>
                {' '}الخاصة بـ FALCON PACK ⚠️ *
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={!agreedToTerms}
            className={`w-full rounded-xl py-5 transition-all font-black text-xl uppercase tracking-wider border-4 ${
              agreedToTerms 
                ? 'bg-gradient-to-r from-red-700 via-orange-600 to-red-700 hover:from-red-600 hover:via-orange-500 hover:to-red-600 text-white shadow-[0_0_40px_rgba(239,68,68,0.6),0_0_80px_rgba(251,146,60,0.4)] hover:shadow-[0_0_60px_rgba(239,68,68,0.8),0_0_100px_rgba(251,146,60,0.6)] border-red-500 hover:scale-[1.02]' 
                : 'bg-gray-800 text-gray-600 cursor-not-allowed border-gray-700 opacity-50'
            }`}
          >
            {agreedToTerms ? '⚠️ إنشاء الحساب ⚠️' : '🔒 إنشاء الحساب'}
          </button>
        </form>

        <div className="mt-6 text-center relative z-10">
          <p className="text-xs text-red-400/80 font-bold border-2 border-red-600/30 rounded-lg p-3 bg-red-950/30">
            ⚠️ بإنشاء حساب، أنت تقر بأن عمرك 18 عاماً أو أكثر
          </p>
        </div>
      </div>
    </div>
  );
}