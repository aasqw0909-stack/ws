# إضافة المحاضرات وربط Cloudflare R2

## البنية المقترحة
- Netlify: استضافة ملفات الموقع الثابتة وملفات PWA.
- Cloudflare R2: تخزين ملفات PDF وMP4 وMP3 خارج حزمة الموقع.
- لا تضع مفاتيح R2 السرية أو مفاتيح S3 داخل JavaScript أو ملفات الموقع.

## إعداد R2
1. أنشئ حساب Cloudflare ثم أنشئ Bucket باسم `bayan-library-media`.
2. ارفع الملفات مع الحفاظ على التصنيفات التالية:
   - `pdf/` لملفات PDF
   - `videos/` لملفات MP4
   - `audio/` لملفات MP3
   - `ppt/` لملفات PowerPoint بصيغتي PPT وPPTX
   - `word/` لملفات Word بصيغتي DOC وDOCX
   - `excel/` لملفات Excel بصيغتي XLS وXLSX
   - `covers/` للأغلفة عند استخدامها
3. اربط نطاقاً فرعياً مخصصاً بالـBucket من إعدادات R2، مثل `media.your-domain.com`.
4. فعّل القراءة العامة للملفات التعليمية التي تسمح الجامعة بنشرها، أو استخدم روابط موقعة/خادماً وسيطاً إذا كانت الملفات خاصة. لا تنشر ملفات محمية بحقوق نشر دون إذن.
5. أضف إعداد CORS من ملف `R2-CORS-EXAMPLE.json` بعد استبدال `YOUR-SITE.netlify.app` بعنوان موقعك الحقيقي. أضف نطاق الإنتاج وأي نطاق Preview تحتاجه فقط.
6. افتح `assets/js/data.js` واجعل `MEDIA_CONFIG.baseUrl` يساوي نطاق الوسائط، مثال:

```js
const MEDIA_CONFIG = {
  // Current temporary R2 public development URL:
  baseUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev'
};
```

## إضافة مادة

مع `baseUrl` أعلاه، أضف/عدّل عنصراً في مصفوفة `ITEMS`:

```js
{
  id: 'itm-021',
  title: 'عنوان المحاضرة',
  author: 'اسم المحاضر',
  college: 'medical',
  dept: 'medicine',
  semester: 1,
  type: 'pdf',
  year: 2026,
  pages: 35,
  size: '4.2 MB',
  downloads: 0,
  rating: 0,
  c1: '#B8332E',
  c2: '#6B1A16',
  fileUrl: 'pdf/lecture-021.pdf',
  desc: 'وصف مختصر للمحاضرة.'
}
```

للفيديو استخدم `type: 'video'` و`fileUrl: 'videos/lecture-022.mp4'`، وللصوت استخدم `type: 'audio'` و`fileUrl: 'audio/lecture-023.mp3'`.

### إضافة ملفات Office (PowerPoint وWord وExcel)

ارفع الملف إلى المجلد المناسب، ثم أضف مادة إلى `ITEMS`:

```js
// PowerPoint
{ id: 'itm-024', title: 'عرض المحاضرة الأولى', author: 'اسم المحاضر', college: 'cs', dept: 'cs_dept', semester: 1, type: 'ppt', year: 2026, fileFormat: 'PPTX', fileUrl: 'ppt/lecture-01.pptx', desc: 'عرض المحاضرة.' }

// Word
{ id: 'itm-025', title: 'ملزمة المحاضرة', author: 'اسم المحاضر', college: 'cs', dept: 'cs_dept', semester: 1, type: 'word', year: 2026, fileFormat: 'DOCX', fileUrl: 'word/notes.docx', desc: 'ملزمة المادة.' }

// Excel
{ id: 'itm-026', title: 'جدول البيانات', author: 'اسم المحاضر', college: 'cs', dept: 'cs_dept', semester: 1, type: 'excel', year: 2026, fileFormat: 'XLSX', fileUrl: 'excel/data.xlsx', desc: 'ملف الجداول.' }
```

تظهر الأنواع الثلاثة في تصنيفات المكتبة والفلاتر، وتوفر صفحة المادة أزرار فتح الملف وتحميله. تُعرض معاينة ملفات Office داخل صفحة المادة عبر عارض Microsoft Office Online، ويتطلب ذلك أن يكون رابط الملف عاماً ومتاحاً من الإنترنت. إذا أردت معاينة بديلة، حوّل نسخة من المستند إلى PDF وارفعها إلى `pdf/` ثم أضف `previewUrl: 'pdf/lecture-01-preview.pdf'` إلى نفس سجل المادة. سيبقى ملف Office الأصلي متاحاً للتحميل.

امتدادات الملفات المدعومة: `.ppt`, `.pptx`, `.doc`, `.docx`, `.xls`, `.xlsx`. احتفظ بالامتداد الصحيح عند الرفع، واستخدم أسماء ملفات بسيطة باللغة الإنجليزية لتسهيل الروابط. اضبط Content-Type الصحيح في R2 إن أمكن، ولا تضع ملفات خاصة في الحاوية العامة.

إذا أردت تخزين الملفات محلياً بدلاً من R2، ضعها داخل `assets/media/` واستخدم مسارات مثل `./assets/media/pdf/lecture-021.pdf`.

## إعدادات الملف والسرعة
- PDF: تأكد من `Content-Type: application/pdf` ويفضل `Content-Disposition: inline` للعرض داخل الصفحة.
- MP4: استخدم H.264/AAC داخل MP4 لملاءمة المتصفحات والهواتف. يفضل 720p وملف مضغوط مع بقاء النصوص واضحة.
- MP3: 96–128 kbps غالباً كافٍ للمحاضرات الصوتية.
- اترك `preload="metadata"` كما هو في المشغلات؛ لا يتم تنزيل الفيديو كاملاً عند فتح الصفحة.
- لا تُضف ملفات الوسائط إلى `sw.js` أو Cache Storage تلقائياً؛ تخزينها جميعاً قد يملأ مساحة الهاتف. يمكن بناء ميزة تنزيل دون اتصال لاحقاً مع اختيار الطالب وحصة تخزين واضحة.
- اختبار الفيديو يجب أن يثبت دعم `Accept-Ranges: bytes` وطلبات `206 Partial Content` حتى يبدأ التشغيل قبل اكتمال تنزيل الملف.

## ملاحظات مهمة
- R2 يخزن ويوصل الملفات لكنه لا يحول الفيديو تلقائياً إلى جودات متعددة ولا يقدم مشغل بث تكيفياً مثل HLS/DASH.
- الروابط العامة تعني أن من يحصل على الرابط يمكنه الوصول إلى الملف. للمواد المقيدة استخدم نظام صلاحيات وروابط موقعة من خادم آمن.
- لا ترفع الملفات السرية أو بيانات الطلاب إلى Bucket عام.
- بيانات المواد الحالية في المشروع تجريبية؛ `fileUrl` فارغ إلى أن تضيف روابط ملفاتك الفعلية.


## رابط R2 التجريبي الحالي
تم ضبط `MEDIA_CONFIG.baseUrl` في `assets/js/data.js` على رابط R2 التجريبي الخاص بالحاوية:
`https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev`

إذا رفعت ملف `Document.pdf` داخل مجلد `pdf` في الحاوية، يصبح عنوانه:
`https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/pdf/Document.pdf`

مثال ربط الملف بمادة PDF في مصفوفة `ITEMS`:
`fileUrl: 'pdf/Document.pdf'`

لا تضع رابط S3 API الذي ينتهي باسم الحاوية داخل `MEDIA_CONFIG`؛ استخدم رابط `pub-...r2.dev` أو نطاقاً مخصصاً. رابط التطوير عام ومخصص للاختبار، وقد يخضع لقيود استخدام؛ لا تستخدمه لملفات خاصة أو محمية.


## أنواع الملفات الإضافية
يدعم التطبيق تصنيفات `ppt` و`word` و`excel` في البحث والفلاتر وبطاقات المواد. أمثلة مسارات R2: `ppt/lecture.pptx` و`word/notes.docx` و`excel/sheet.xlsx`. معاينة Office داخل الصفحة تتم تلقائياً عبر عارض Microsoft Office Online، أو عبر نسخة PDF اختيارية في `previewUrl`؛ فتح الملف الأصلي يتم في تطبيق متوافق على جهاز الطالب.


## الاستضافة على Vercel ومعاينة PDF
يحمّل عارض PDF الملفات الخارجية عبر الدالة `api/media.mjs` من نطاق الموقع نفسه، فلا يعتمد على ضبط CORS في R2. تقبل الدالة نطاق R2 الحالي فقط افتراضياً.
عند استخدام نطاق وسائط آخر، أضفه في Vercel من Settings ثم Environment Variables باسم `MEDIA_PROXY_HOSTS`، وافصل بين النطاقات بفاصلة، مثال: `media.your-domain.com,files.example.com`. ثم أعد النشر.
