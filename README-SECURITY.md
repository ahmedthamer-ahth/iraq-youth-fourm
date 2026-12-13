# تأمين الكود — ملتقى شباب العراق (IYF6)

نسخة معدّلة من الكود الأصلي. **التعديلات على الواجهة فقط**؛ ما يحتاج إعداداً في
Supabase (الصلاحيات والقيود) موضّح في قسم «ما تبقّى عليك».

## ما تغيّر في هذا الكود

| # | الملف | التغيير | الثغرة التي يغلقها |
|---|---|---|---|
| 1 | `_headers` | CSP + Referrer-Policy + COOP + CORP + منع تخزين صفحات الإدخال | #7 (غياب CSP) |
| 2 | `attendee.html` / `volunteer.html` | `heic2any` من `js/heic2any.min.js` المحلي بدل jsDelivr | #8 (مكتبة بدون SRI / مخاطر مصدر خارجي) |
| 3 | `js/heic2any.min.js` | نسخة محلية مثبّتة (0.0.4) بلا شبكة | #8 |
| 4 | `attendee.js` | رسائل خطأ عامة — لا يُعرض نص PostgREST | #9 (تسريب تفاصيل) |
| 5 | `volunteer.js` | نفس الشيء + رموز أخطاء داخلية فقط | #9 |
| 6 | `attendee.js` / `volunteer.js` | بناء رسالة النجاح بـ DOM بدل `innerHTML` | تحصين دفاعي (لم تكن قابلة للاستغلال) |
| 7 | `volunteer.js` | اسم الملف = `UUID.ext` بدل `phone-timestamp` | #1 (رقم الهاتف داخل اسم الملف) |
| 8 | `volunteer.js` | `photo_url` يخزّن **مسار الكائن** لا رابطاً عاماً | #1 (رابط عام دائم) |
| 9 | `volunteer.js` | تحقق حجم (5MB) ونوع (jpg/png/webp/heic) قبل الرفع | #5 (رفع بلا حدود) |
| 10 | `volunteer.js` / `attendee.js` | تحقق أطوال الاسم/الوظيفة/العنوان + بريد بـ regex سليم | #11 (ضعف التحقق) |

## ما لم يتغيّر (بالتصميم)

- استدعاء Supabase مباشرة من المتصفح، والمفتاح العام منشور.
  هذا **ليس** ثغرة بحد ذاته، بشرط ضبط الصلاحيات في Supabase (انظر أدناه).
- صور الحضور لا تُرفع إلى السيرفر إطلاقاً (تبقى في المتصفح) — سلوك صحيح، أُبقي عليه.
- تصميم البطاقة والـ PDF كما هو.

## ⚠️ تغيير سلوكي مهم

`photo_url` في جدول `volunteers` صار يخزّن **مسار الكائن** فقط، مثال:

```
3f2b9c1a-8d4e-4c7a-9b1f-2a6e5d4c3b2a.jpg
```

بدل الرابط العام القديم. السبب: الـ bucket سيصبح **خاصاً**، والرابط العام لن يعمل.
لعرض الصور في أي لوحة إدارة مستقبلية، ولّد رابطاً موقّعاً:

```js
const { data } = await supabase.storage
  .from('volunteer-photos')
  .createSignedUrl(photo_path, 300); // 5 دقائق
```

الصفوف القديمة تُنظَّف بالأمر الموجود في `iyf6-fix-supabase.sql` قسم (4-ب).

## ما تبقّى عليك في Supabase (لا يمكن فعله من الكود)

بهذا الترتيب:

1. **`public = false`** على bucket `volunteer-photos` — يوقف التسريب فوراً.
2. حذف سياسات `SELECT / UPDATE / DELETE` لدور `anon` على التخزين، وإبقاء `INSERT` فقط.
3. تشغيل `iyf6-rename-photos.ps1` (بمفتاح `service_role`) لإعادة تسمية الملفات القديمة.
4. تشغيل `iyf6-fix-supabase.sql` لإضافة قيود التحقق.
5. التحقق: `list` على الـ bucket يجب أن يعطي `400/401`.

## النشر

```powershell
# انسخ محتوى iyf6-secure إلى مجلد مشروع Netlify ثم
netlify deploy --prod --dir .
```

أو اسحب المجلد وأفلته في `Netlify → Deploys → Deploy manually`.

**قبل النشر:** تأكد أن `js/heic2any.min.js` مرفوع (1.3 MB) وأن المسار `js/` موجود.

## اختبار ما بعد النشر

1. افتح `https://iraq-youth-fourm.netlify.app/attendee` → `F12 → Console`:
   ```js
   document.querySelector('meta[http-equiv="Content-Security-Policy"]')
   ```
   ليس مطلوباً — افحص الهيدرات من `Network → Headers` وتأكد من وجود `content-security-policy`.
2. ارفع صورة HEIC/PNG في صفحة المتطوع وتأكد أن المعاينة تعمل (اختبار أن CSP لم يكسر heic2any).
3. نفّذ تسجيلاً كاملاً وهمياً وتأكد من نجاح الحفظ.
4. تحقق أن أسماء الملفات الجديدة في الـ bucket صارت UUID.
