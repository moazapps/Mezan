# ميزاني — تطبيق PWA وأندرويد (TWA)

رابط الاستضافة الرسمي: https://moazapps.github.io/Mezan/

## الملفات الأساسية في الحزمة
- `index.html` — واجهة التطبيق كاملة (بما فيها GA4 وفاحص تحديثات APK من GitHub Releases)
- `manifest.json` — إعدادات التثبيت كـ PWA / TWA
- `sw.js` — العمل أوفلاين بنظام Network-First مع قائمة `ASSETS_TO_CACHE`
- `icon-192.png` و `icon-512.png` — الأيقونة الرسمية للتطبيق

## خطوات سريعة بعد الرفع
1. **تفعيل إحصائيات Google Analytics 4 (GA4):**
   افتح `index.html` واستبدل `G-XXXXXXXXXX` بمعرّف القياس الفعلي الخاص بك. التطبيق يرسل تلقائياً:
   - `display_mode`: `standalone` (مُثبّت كـ PWA/TWA) أو `browser` (متصفح عادي)
   - `app_installed_pwa`: عند تثبيت المستخدم للتطبيق عبر حدث `appinstalled`
2. **نشر تحديثات APK عبر GitHub Releases:**
   - اربط رابط `https://moazapps.github.io/Mezan/` بـ PWABuilder أو Bubblewrap لإنشاء ملف `.apk`.
   - ارفع ملف `.apk` داخل **Releases** في المستودع `moazapps/Mezan` برقم إصدار أعلى مثل `v1.1.0`.
   - حدّث `CURRENT_APP_VERSION` في `index.html` داخل النسخة الجديدة، والمستخدمون على الإصدارات الأقدم سيظهر لهم شريط تحميل التحديث تلقائياً.
3. **إخلاء مسؤولية أمني:** لا تضع أي مفاتيح API سرية أو بيانات حساسة داخل ملفات الواجهة لأنها ظاهرة للجميع على GitHub Pages.


## الرسائل الترحيبية والإشعارات عن بُعد (`notice.json`)
تقدر تبعت أي رسالة للمستخدمين أول ما يفتحوا التطبيق من غير ما تعدّل الكود:
1. افتح ملف `notice.json` في مستودع GitHub واضغط أيقونة القلم للتعديل.
2. غيّر `title` و`message` وغيّر `id` (مثلاً `"msg-2"`) عشان تظهر للجميع حتى اللي قفلوا الرسالة القديمة.
3. لتعطيل الرسالة مؤقتاً، خلّي `"active": false`.
4. أنواع التصميم المتاحة لـ `type`: `"welcome"` (أخضر)، `"info"` (أزرق)، `"warning"` (برتقالي)، `"update"` (بنفسجي).
5. لإضافة زر رابط اختياري، املأ `linkUrl` (يبدأ بـ `https://`) و`linkText`.


## نظام التقييم والآراء (Telegram Bot + Vercel)
- تم إضافة زرار ونافذة «قيّم التطبيق أو ابعت رأيك» داخل إعدادات الهدف في `index.html`.
- المسار الخلفي موجود في `api/feedback.js` ويعمل كـ Serverless Function على Vercel.
- تأكد من إضافة متغيرات البيئة التالية في إعدادات المشروع على Vercel:
  - `TELEGRAM_BOT_TOKEN`
  - `TELEGRAM_CHAT_ID`
