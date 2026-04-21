interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800 font-semibold">شروط الاستخدام</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <p className="text-sm text-orange-900 font-medium">
              <strong>آخر تحديث:</strong> 14 أبريل 2026
            </p>
            <p className="text-sm text-orange-800 mt-2">
              مرحباً بك في تطبيق FALCON PACK لخدمات إصلاح تسريبات الغاز. باستخدامك للتطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدامك لتطبيق FALCON PACK، سواء كزائر أو مستخدم مسجل، فإنك توافق على الالتزام بهذه الشروط والأحكام وسياسة الخصوصية الخاصة بنا. إذا لم توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">2. وصف الخدمات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              FALCON PACK منصة تقنية توفر خدمات إصلاح وكشف تسريبات الغاز على مدار الساعة. نحن نقدم:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>كشف التسريبات:</strong> فحص شامل للكشف عن تسريبات الغاز بأحدث الأجهزة</li>
              <li><strong>إصلاح التسريبات:</strong> إصلاح سريع وآمن لجميع أنواع التسريبات</li>
              <li><strong>صيانة شبكة الغاز:</strong> صيانة دورية وشاملة لشبكة الغاز المنزلية</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              <strong>ملاحظة مهمة:</strong> نحن منصة وسيطة ولسنا مقدم الخدمة المباشر. الخدمات تُقدم من فنيين متخصصين معتمدين ومرخصين لدينا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">3. التسجيل والحساب</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. متطلبات التسجيل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يجب أن تكون بعمر 18 عاماً أو أكثر</li>
                <li>تقديم معلومات دقيقة وكاملة وحديثة</li>
                <li>امتلاك عنوان بريد إلكتروني ورقم جوال صالحين</li>
                <li>تقديم معلومات التحقق المطلوبة عند الحاجة</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. مسؤولية الحساب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور</li>
                <li>أنت مسؤول عن جميع الأنشطة التي تحدث في حسابك</li>
                <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به</li>
                <li>لا يجوز نقل أو بيع حسابك لآخرين</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">4. الحجز والطلبات</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. تقديم الطلب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>اختر نوع المفتاح والخدمة المطلوبة</li>
                <li>حدد التاريخ والوقت المناسبين</li>
                <li>قدم عنواناً دقيقاً وتفاصيل الوصول</li>
                <li>وفر معلومات دقيقة عن المركبة أو القفل (إن لزم الأمر)</li>
                <li>تأكد من صحة جميع المعلومات قبل التأكيد</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. الإلغاء والتعديل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يمكن إلغاء الطلب مجاناً قبل ساعة واحدة على الأقل من الموعد</li>
                <li>الإلغاء المتأخر (أقل من ساعة) قد يخضع لرسوم 30 ريال</li>
                <li>الإلغاء بعد وصول الفني يخضع لرسوم 50% من قيمة الطلب</li>
                <li>التعديل على الطلب متاح قبل 2 ساعة على الأقل</li>
              </ul>

              <p className="leading-relaxed mt-3">
                <strong>ج. إثبات الملكية:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يحق للفني طلب إثبات ملكية المركبة أو العقار</li>
                <li>قد يُطلب منك تقديم بطاقة الهوية أو رخصة السيارة</li>
                <li>نحتفظ بالحق في رفض تقديم الخدمة إذا لم يتم إثبات الملكية</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">5. الأسعار والدفع</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. تحديد الأسعار:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>الأسعار معروضة بالريال السعودي</li>
                <li>تشمل الأسعار ضريبة القيمة المضافة (15%)</li>
                <li>قد تختلف الأسعار حسب نوع الخدمة والموقع</li>
                <li>نحتفظ بالحق في تعديل الأسعار دون إشعار مسبق</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. طرق الدفع:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>الدفع النقدي عند استلام الخدمة</li>
                <li>قد نضيف طرق دفع إلكترونية في المستقبل</li>
                <li>جميع المدفوعات نهائية وغير قابلة للاسترداد إلا في حالات استثنائية</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">6. ضمان الخدمة</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                نقدم ضماناً محدوداً على الخدمات المقدمة:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li><strong>مفاتيح السيارات:</strong> ضمان 3 أشهر على البرمجة</li>
                <li><strong>مفاتيح المنازل والخزائن:</strong> ضمان 6 أشهر على الصنع</li>
                <li>الضمان لا يشمل الأضرار الناتجة عن سوء الاستخدام</li>
                <li>يجب الإبلاغ عن أي مشاكل خلال 7 أيام من تاريخ الخدمة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">7. المسؤولية والإخلاء</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. حدود المسؤولية:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>نحن غير مسؤولين عن الأضرار غير المباشرة أو التبعية</li>
                <li>مسؤوليتنا محدودة بقيمة الخدمة المقدمة</li>
                <li>لسنا مسؤولين عن التأخير الناتج عن ظروف خارجة عن إرادتنا</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. مسؤولية العميل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>أنت مسؤول عن دقة المعلومات المقدمة</li>
                <li>أنت مسؤول عن أي استخدام غير قانوني للخدمة</li>
                <li>يجب عليك التعاون مع الفني وتوفير الوصول الآمن</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">8. السلوك المقبول</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">يُمنع استخدام التطبيق في:</p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>أي أنشطة غير قانونية أو احتيالية</li>
                <li>محاولة الوصول غير المصرح به لأنظمتنا</li>
                <li>إساءة معاملة الفنيين أو الموظفين</li>
                <li>نشر محتوى مسيء أو غير لائق</li>
                <li>انتحال شخصية الآخرين</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">9. إنهاء الخدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعليق أو إنهاء حسابك في أي وقت دون إشعار مسبق إذا:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 mt-2 space-y-1">
              <li>انتهكت أي من شروط الاستخدام</li>
              <li>قدمت معلومات مضللة أو احتيالية</li>
              <li>أسأت استخدام الخدمة بأي شكل من الأشكال</li>
              <li>طلبت حذف حسابك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">10. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات والتصاميم والشعارات والعلامات التجارية في التطبيق مملوكة لـ FALCON PACK أو مرخصة لنا. لا يجوز نسخ أو توزيع أو تعديل أي جزء من التطبيق دون إذن كتابي مسبق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">11. التغييرات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سنقوم بإخطارك بأي تغييرات جوهرية عبر التطبيق أو البريد الإلكتروني. استمرارك في استخدام التطبيق بعد التعديلات يعني موافقتك على الشروط الجديدة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">12. القانون الحاكم</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط وتفسر وفقاً لأنظمة المملكة العربية السعودية. أي نزاع ينشأ عن استخدام التطبيق يخضع للاختصاص القضائي الحصري للمحاكم في المملكة العربية السعودية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2 font-semibold">13. معلومات الاتصال</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لأي استفسارات بخصوص هذه الشروط، يرجى التواصل معنا:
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
              باستخدامك لتطبيق FALCON PACK، فإنك تقر بأنك قرأت وفهمت ووافقت على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى التوقف عن استخدام خدماتنا فوراً. سلامتك هي أولويتنا القصوى.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}