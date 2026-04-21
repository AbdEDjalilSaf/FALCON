interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800 font-semibold">سياسة الخصوصية</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <p className="text-sm text-orange-900 font-medium">
              <strong>آخر تحديث:</strong> 14 أبريل 2026
            </p>
            <p className="text-sm text-orange-800 mt-2">
              نحن في FALCON PACK نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك عند استخدام خدمة إصلاح تسريبات الغاز.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-semibold">1. البيانات التي نجمعها</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. البيانات الشخصية:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>الاسم الكامل</li>
                <li>البريد الإلكتروني</li>
                <li>رقم الجوال</li>
                <li>العنوان (لتوصيل الخدمة)</li>
                <li>الصورة الشخصية (اختياري)</li>
              </ul>
              
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. بيانات الاستخدام:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تاريخ ووقت استخدام التطبيق</li>
                <li>الصفحات والخدمات التي تتصفحها</li>
                <li>نوع الجهاز ونظام التشغيل</li>
                <li>عنوان IP</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. بيانات الطلبات:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>نوع الخدمة المطلوبة (كشف، إصلاح، صيانة)</li>
                <li>التاريخ والوقت المحدد للخدمة</li>
                <li>العنوان وتفاصيل الموقع</li>
                <li>تفاصيل التسريب ونوع الغاز</li>
                <li>المبالغ المدفوعة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">2. كيفية استخدام البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم المعلومات المجمعة للأغراض التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 mt-2 space-y-1">
              <li>تقديم خدمة كشف وإصلاح تسريبات الغاز</li>
              <li>التواصل معك بشأن طلبات الطوارئ وحالتها</li>
              <li>إرسال الفني المتخصص إلى موقعك فوراً</li>
              <li>ضمان سلامتك وسلامة منزلك</li>
              <li>إرسال تنبيهات وإشعارات الصيانة الدورية</li>
              <li>معالجة المدفوعات والفواتير</li>
              <li>الامتثال للمتطلبات القانونية والتنظيمية</li>
              <li>تحسين جودة خدماتنا وسرعة الاستجابة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">3. مشاركة المعلومات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong>لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة.</strong> قد نشارك معلوماتك فقط في الحالات التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>الفنيين المعتمدين:</strong> لتنفيذ طلبك وإصلاح التسريب بشكل آمن</li>
              <li><strong>معالجات الدفع:</strong> لإتمام المعاملات المالية بشكل آمن</li>
              <li><strong>الدفاع المدني:</strong> في حالات الطوارئ القصوى</li>
              <li><strong>الامتثال القانوني:</strong> عند الطلب من الجهات الحكومية المختصة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">4. مدة تخزين البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بمعلوماتك الشخصية طالما كان حسابك نشطاً أو حسب الحاجة لتقديم الخدمات. يتم الاحتفاظ ببيانات الطلبات والفواتير لمدة <strong>7 سنوات</strong> للامتثال للمتطلبات الضريبية والقانونية والسلامة في المملكة العربية السعودية. بعد ذلك، يتم حذف البيانات أو إخفاء هويتها بشكل آمن.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">5. أمن البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نتخذ إجراءات أمنية صحية لحماية معلوماتك من الوصول غير المصرح به:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>تشفير البيانات أثناء النقل والتخزين</li>
              <li>تقييد الوصول إلى المعلومات الشخصية</li>
              <li>مراقبة أنظمتنا بانتظام للكشف عن الثغرات الأمنية</li>
              <li>تدريب موظفينا على أفضل ممارسات الخصوصية والأمان</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              <em>ملاحظة: لا يمكن لأي نظام أن يكون آمناً بنسبة 100%، لذا لا نضمن الأمان المطلق للمعلومات المرسلة عبر الإنترنت.</em>
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">6. حقوقك</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لديك الحق في:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>الوصول:</strong> طلب نسخة من بياناتك الشخصية</li>
              <li><strong>التصحيح:</strong> تحديث أو تصحيح معلوماتك غير الدقيقة</li>
              <li><strong>الحذف:</strong> طلب حذف بياناتك الشخصية (مع بعض الاستثناءات القانونية)</li>
              <li><strong>الاعتراض:</strong> الاعتراض على معالجة بياناتك في حالات معينة</li>
              <li><strong>نقل البيانات:</strong> الحصول على نسخة من بياناتك بصيغة قابلة للقراءة آلياً</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              لممارسة أي من هذه الحقوق، يرجى التواصل معنا عبر البريد الإلكتروني: support@falconpack.site
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">7. حذف الحساب</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              يمكنك حذف حسابك في أي وقت من خلال إعدادات التطبيق. عند حذف حسابك، سيتم حذف جميع بياناتك الشخصية بشكل دائم، ولن تتمكن من استعادتها. قد نحتفظ ببعض البيانات المجهولة الهوية لأغراض إحصائية أو للامتثال للمتطلبات القانونية والسلامة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">8. ملفات تعريف الارتباط (Cookies)</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم ملفات تعريف الارتباط وتقنيات مشابهة لتحسين تجربة استخدامك للتطبيق، وتذكر تفضيلاتك، وتحليل استخدام التطبيق. يمكنك التحكم في ملفات تعريف الارتباط من خلال إعدادات المتصفح أو الجهاز الخاص بك.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">9. خصوصية الأطفال</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              خدماتنا غير موجهة للأطفال دون سن 18 عاماً. لا نجمع عن قصد معلومات شخصية من الأطفال. إذا علمنا أننا جمعنا معلومات من طفل، سنتخذ خطوات لحذف هذه المعلومات في أسرع وقت ممكن.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">10. التغييرات على سياسة الخصوصية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنقوم بإخطارك بأي تغييرات جوهرية عن طريق نشر السياسة الجديدة على هذه الصفحة وتحديث تاريخ "آخر تحديث". ننصحك بمراجعة سياسة الخصوصية بشكل دوري للاطلاع على أي تغييرات.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">11. التواصل معنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              إذا كان لديك أي أسئلة أو استفسارات حول سياسة الخصوصية هذه، يرجى التواصل معنا:
            </p>
            <div className="bg-gray-50 rounded-lg p-3 space-y-1">
              <p className="text-sm text-gray-700"><strong>الشركة:</strong> FALCON PACK</p>
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> support@falconpack.site</p>
              <p className="text-sm text-gray-700"><strong>رقم الطوارئ:</strong> +966 555 123 456</p>
              <p className="text-sm text-gray-700"><strong>الموقع الإلكتروني:</strong> https://falconpack.site</p>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-xs text-gray-700 leading-relaxed">
              باستخدامك لتطبيق FALCON PACK، فإنك توافق على جمع واستخدام معلوماتك وفقاً لسياسة الخصوصية هذه. إذا كنت لا توافق على أي جزء من هذه السياسة، يرجى عدم استخدام خدماتنا. سلامتك هي أولويتنا القصوى.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}