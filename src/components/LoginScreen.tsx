import { useState } from 'react';
import { User } from '../App';
import falconLogo from "../imports/FALCON_PACK_-logo_(1)-1.png";

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@falconpack.site';
  const DEMO_PASSWORD = '123456';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // التحقق من الحساب التجريبي فقط
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const demoUser: User = {
        name: 'عبدالله محمد',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      
      // محاكاة تأخير API
      setTimeout(() => {
        onLogin(demoUser);
      }, 500);
    } else {
      setError('بيانات الدخول غير صحيحة. الرجاء استخدام إنشاء حساب جديد.');
    }
  };

  return (
    <div className="min-h-screen bg-black bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950 via-black to-black flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full bg-gradient-to-br from-red-950/90 to-orange-950/90 rounded-2xl shadow-[0_0_40px_rgba(220,38,38,0.8)] p-8 border-4 border-red-600 backdrop-blur-sm">
        <div className="text-center mb-8 relative z-10">
          <div className="flex justify-center mb-6">
            <div className="w-28 h-28 bg-gradient-to-br from-red-600 via-orange-600 to-red-700 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(239,68,68,0.9),0_0_100px_rgba(251,146,60,0.6),inset_0_0_30px_rgba(255,255,255,0.3)] border-[6px] border-red-500 animate-pulse relative overflow-hidden">
            </div>
          </div>
          <h1 className="text-3xl font-black text-transparent bg-gradient-to-r from-red-500 via-orange-500 to-red-600 bg-clip-text mb-2 tracking-widest drop-shadow-[0_0_20px_rgba(220,38,38,0.8)]">FALCON PACK</h1>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Error Message */}
          {error && (
            <div className="bg-red-900/80 border-3 border-red-500 rounded-xl p-4 shadow-[0_0_15px_rgba(220,38,38,0.6)]">
              <p className="text-sm text-red-200 font-bold">⚠️ {error}</p>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm text-red-300 mb-2 font-bold">📧 البريد الإلكتروني</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full bg-black/50 text-white rounded-xl py-4 px-6 border-3 border-red-600 focus:border-yellow-400 focus:outline-none focus:shadow-[0_0_15px_rgba(250,204,21,0.6)] transition-all placeholder:text-gray-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-red-300 mb-2 font-bold">🔒 كلمة المرور</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black/50 text-white rounded-xl py-4 px-6 border-3 border-red-600 focus:border-yellow-400 focus:outline-none focus:shadow-[0_0_15px_rgba(250,204,21,0.6)] transition-all placeholder:text-gray-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400 hover:text-yellow-300 text-xl"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-red-600 bg-black/50 text-red-600" />
              <span className="text-red-300 font-bold">تذكرني</span>
            </label>
            <button type="button" className="text-yellow-400 hover:text-yellow-300 font-bold" onClick={onForgotPassword}>
              نسيت كلمة المرور؟
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-700 via-red-600 to-orange-600 hover:from-red-600 hover:via-red-500 hover:to-orange-500 text-white rounded-xl py-4 px-6 transition-all shadow-[0_0_25px_rgba(220,38,38,0.8)] hover:shadow-[0_0_40px_rgba(220,38,38,1)] font-black tracking-wider border-3 border-red-500 hover:scale-[1.02]"
          >
            ⚡ تسجيل الدخول ⚡
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-red-800"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-gradient-to-r from-red-950 to-orange-950 text-red-300 text-sm font-bold">أو</span>
          </div>
        </div>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-red-300 text-sm font-bold">
            ليس لديك حساب؟{' '}
            <button className="text-yellow-400 hover:text-yellow-300 font-black underline" onClick={onSignUp}>
              إنشاء حساب جديد
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}