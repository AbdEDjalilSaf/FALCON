interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800 font-semibold">المساعدة والدعم</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-r from-red-900 to-red-800 rounded-2xl p-5 text-white shadow-lg border-2 border-red-700">
          <h3 className="text-yellow-300 mb-3 font-semibold flex items-center gap-2">
            <span>⚠️</span>
            هل تحتاج مساعدة عاجلة؟
          </h3>
          <p className="text-sm text-red-100 mb-4">نحن متاحون على مدار الساعة لحالات الطوارئ</p>
          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+966555123456" className="bg-yellow-500/20 hover:bg-yellow-500/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all border border-yellow-400/30">
              <span className="text-2xl">📞</span>
              <span className="text-xs text-yellow-300">اتصل فوراً</span>
            </a>
            <a href="https://wa.me/966555123456" target="_blank" rel="noopener noreferrer" className="bg-yellow-500/20 hover:bg-yellow-500/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all border border-yellow-400/30">
              <span className="text-2xl">💬</span>
              <span className="text-xs text-yellow-300">واتساب</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3 font-semibold">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كيف أطلب خدمة إصلاح تسريب الغاز؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك طلب الخدمة من خلال الضغط على زر "طلب إصلاح" في الشريط السفلي، ثم اختيار نوع الخدمة وملء البيانات المطلوبة. سيصلك الفني المختص في أقرب وقت لإصلاح التسريب بشكل آمن.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كم تستغرق الخدمة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                كشف التسريبات يستغرق 15-30 دقيقة، إصلاح التسريبات البسيطة يستغرق 30-60 دقيقة، والصيانة الشاملة للشبكة قد تستغرق 1-2 ساعة حسب حجم الشبكة.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                ماذا أفعل في حالة شم رائحة غاز قوية؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                في حالة شم رائحة غاز قوية: 1) لا تستخدم أي أجهزة كهربائية أو نار، 2) افتح جميع النوافذ والأبواب، 3) اخرج من المكان فوراً، 4) اتصل بنا على الفور من مكان آمن.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي عند إتمام الخدمة. قريباً سنضيف طرق دفع إلكترونية.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل الخدمة متاحة على مدار الساعة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، نحن متاحون 24/7 لحالات الطوارئ والصيانة الدورية. سلامتك هي أولويتنا القصوى.
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3 font-semibold">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📧</span>
              <div>
                <p className="text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@falconpack.site</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-gray-600">رقم الطوارئ</p>
                <p className="text-gray-800">+966 555 123 456</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">🌐</span>
              <div>
                <p className="text-gray-600">الموقع الإلكتروني</p>
                <p className="text-gray-800">https://falconpack.site</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">⏰</span>
              <div>
                <p className="text-gray-600">ساعات العمل</p>
                <p className="text-gray-800">24/7 - طوارئ على مدار الساعة</p>
              </div>
            </div>
          </div>
        </div>

        {/* Report Issue */}
        <button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-xl py-4 transition-all shadow-md font-medium">
          الإبلاغ عن مشكلة
        </button>
      </div>
    </div>
  );
}