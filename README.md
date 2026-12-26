# ABREZ | أبريز
## التشغيل محلياً
`npx serve .` (لا يعمل بفتح index.html مباشرة)
## النشر على Vercel
ارفع المجلد إلى GitHub ثم Import في Vercel (Framework: Other)، أو نفّذ `npx vercel` داخل المجلد.
## قبل الإطلاق
1. `js/data.js`: رقم الواتساب، البريد، إنستغرام، الموقع، العنوان، الأسعار.
2. صور المنتجات في `assets/menu/` بأسماء data.js (مثل `espresso.jpg`، نسبة 4:5).
3. صور المعرض في `assets/gallery/` من `1.jpg` إلى `6.jpg`.
4. راجع نص «قصتنا» ومحاصيل القهوة في `index.html`.
