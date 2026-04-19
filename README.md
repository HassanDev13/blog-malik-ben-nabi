# 🏛️ الكرسي العلمي مالك بن نبي | Malek Bennabi Academic Chair

![Web Application Architecture](https://img.shields.io/badge/Framework-Laravel_13-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![Frontend](https://img.shields.io/badge/Frontend-React_18_%2B_Inertia-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Admin Panel](https://img.shields.io/badge/Admin-Filament_v5-FBA918?style=for-the-badge&logo=laravel&logoColor=white)
![Storage](https://img.shields.io/badge/Storage-AWS_S3-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white)

## 📖 نظرة عامة | Overview

**الكرسي العلمي مالك بن نبي** (Malek Bennabi Academic Chair) هو منصة فكرية وأكاديمية متكاملة تهدف إلى جمع، أرشيف، ونشر الدراسات والأبحاث المتعلقة بفكر وفلسفة مالك بن نبي. توفر المنصة واجهة عصرية ورقمية لتسهيل وصول الباحثين والطلبة للإنتاج الفكري، إلى جانب متابعة أحدث الأخبار والإعلانات الخاصة بالفعاليات.

تم بناء هذه المنصة على أحدث التقنيات البرمجية لتضمن أداءً متميزاً وتجربة مستخدم لا مثيل لها (Premium UX).

---

## 🚀 التقنيات المستخدمة | Tech Stack

تم الاعتماد على مكدس تقني حديث ومستقر لتحقيق أداء عالي وتجربة سلسة (SPA):

- **البنية التحتية (Backend):** Laravel (الإصدار 13)
- **واجهة المستخدم (Frontend):** React + Inertia.js (بدون إعادة تحميل للصفحة)
- **التصميم والتنسيق:** Tailwind CSS مع هوية بصرية مخصصة (Premium Colors: Navy Blue & Gold).
- **لوحة التحكم (Admin Panel):** Filament Panel مع دعم كامل للغة العربية والاتجاه (RTL).
- **إدارة الملفات والوسائط:** AWS S3 Bucket لتحميل وتخزين الصور والوسائط بشكل آمن وسريع عبر الكلاود.

---

## ✨ المميزات الرئيسية | Core Features

- 📚 **أرشيف المعرفة (Blog Archive):** 
  عرض وتصنيف المقالات والدراسات العلمية بدعم كامل للبحث الفوري والفلترة حسب الفئات.
- 📢 **المستجدات والإعلانات (News & Announcements):**
  قسم مخصص لنشر الفعاليات القادمة، الندوات، والأخبار الرسمية بخط زمني بصري جذاب.
- 🔐 **لوحة تحكم معززة (Filament Admin):**
  لوحة تحكم احترافية سهلة الاستخدام ومجهزة بالكامل للغة العربية؛ لإدارة المقالات، التصنيفات،، المحررين، والوسائط.
- ☁️ **رفع مباشر إلى السحابة (Direct Cloud Uplods):**
  الوسائط تُرفع مباشرة من المتصفح إلى خوادم Amazon S3 مما يقلل العبء على الخادم ويضمن حفظ الملفات بشكل دائم.
- 🎨 **هوية بصرية فخمة:**
  الاعتماد على مدرجات الألوان (Dark Navy Blue & Premium Gold) والخطوط العربية الحديثة (Cairo & IBM Plex Sans Arabic).

---

## 🛠️ التثبيت والإعداد | Installation & Setup

1. **استنساخ المستودع:**
   ```bash
   git clone <repository_url>
   cd blog
   ```

2. **تثبيت الحزم البرمجية:**
   ```bash
   composer install
   npm install
   ```

3. **إعداد ملف البيئة (.env):**
   قم بنسخ ملف `.env.example` إلى `.env` وقم بملء بيانات قاعدة البيانات وإعدادات AWS S3:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **إعدادات AWS S3 (لإدارة الوسائط):**
   تأكد من تحديث القيم التالية في ملف `.env`:
   ```env
   FILESYSTEM_DISK=s3
   AWS_ACCESS_KEY_ID=your_key
   AWS_SECRET_ACCESS_KEY=your_secret
   AWS_DEFAULT_REGION=your_region
   AWS_BUCKET=malik-ben-nabi
   ```

5. **تهيئة قاعدة البيانات:**
   ```bash
   php artisan migrate --seed
   ```

6. **تشغيل خادم التطوير:**
   ```bash
   composer dev
   # أو
   php artisan serve
   npm run dev
   ```

---

## 📐 الهيكلة البرمجية المعمارية | Architecture Highlights

- **Filament Uploads:** جميع لوحات تحكم Filament مضبوطة للرفع التلقائي على S3 (`default_filesystem_disk`).
- **Accessors:** تم برمجة العارض (`Accessor`) داخل مسارات Eloquent لضمان تمرير روابط S3 المطلقة مباشرة إلى المكونات الخاصة بـ React لسهولة القراءة والاستدعاء.
- **Micro-Animations:** تم تضمين تأثيرات `Hover` وانتقالات ناعمة تعكس فخامة المنصة للباحث.

---

> *"إن الذي ينقص المسلم ليس منطق الفكرة، ولكن منطق العمل والحركة"*  
> **— مالك بن نبي**
