/* ============================================================
   DATA MODEL — المكتبة الرقمية | جامعة البيان الخاصة
   ملاحظة: يمكنك إضافة الشعار والمحاضرات الجديدة هنا بسهولة
   ============================================================ */

/* إعداد تخزين المحاضرات
   - اترك baseUrl فارغاً لاستخدام assets/media محلياً.
   - بعد إعداد Cloudflare R2 ونطاق الوسائط، ضع الرابط الأساسي هنا، مثال:
     baseUrl: 'https://media.example.com'
   - عندها تصبح fileUrl في كل مادة مساراً نسبياً مثل: 'pdf/lecture-01.pdf'
*/
const MEDIA_CONFIG = {
  // Cloudflare R2 public development URL for the Bayan University Library bucket.
  // Keep this URL for testing; use a custom domain for production.
  baseUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev'
};

const BRAND_CONFIG = {
  universityNameAr: 'جامعة البيان الخاصة',
  universityNameEn: 'Bayan University',
  libraryTitle: 'المكتبة الرقمية',
  foundedYear: 1991,
  // مسار الشعار — يمكنك استبداله بمسار شعارك الخاص لاحقاً
  logoUrl: './assets/images/university-logo.png',
  contactEmail: 'library@albayan.edu.sd',
  contactPhone: '+249 185 333 444',
  location: 'الخرطوم بحري، السودان'
};

const COLLEGES = {
  medical: { ar: 'العلوم الطبية', short: 'طبية', color: '#B8332E', tint: '#B8332E', icon: 'heartPulse' },
  engineering: { ar: 'العلوم الهندسية', short: 'هندسية', color: '#1E5F6E', tint: '#2E7D8F', icon: 'cog' },
  cs: { ar: 'علوم الحاسوب ونظم المعلومات', short: 'حاسوب', color: '#2B6CB0', tint: '#4A8DBF', icon: 'cpu' },
  admin: { ar: 'العلوم الإدارية', short: 'إدارية', color: '#9B7D18', tint: '#C9A227', icon: 'briefcase' },
  humanities: { ar: 'الإنسانيات', short: 'إنسانيات', color: '#6B4E9B', tint: '#7B5EA7', icon: 'feather' },
  diplomas: { ar: 'الدبلومات المهنية', short: 'دبلومات', color: '#2E7D4F', tint: '#2E7D4F', icon: 'award' }
};

const DEPARTMENTS = {
  medicine: { ar: 'الطب والجراحة', college: 'medical' },
  dentistry: { ar: 'طب الأسنان', college: 'medical' },
  pharmacy: { ar: 'الصيدلة', college: 'medical' },
  nursing: { ar: 'التمريض', college: 'medical' },
  labs: { ar: 'المختبرات الطبية', college: 'medical' },
  biomedical: { ar: 'الهندسة الطبية الحيوية', college: 'engineering' },
  telecom: { ar: 'هندسة الاتصالات', college: 'engineering' },
  civil: { ar: 'الهندسة المدنية', college: 'engineering' },
  cs_dept: { ar: 'علوم الحاسوب', college: 'cs' },
  is_dept: { ar: 'نظم المعلومات', college: 'cs' },
  business: { ar: 'إدارة الأعمال', college: 'admin' },
  accounting: { ar: 'المحاسبة', college: 'admin' },
  psychology: { ar: 'علم النفس', college: 'humanities' },
  arabic: { ar: 'اللغة العربية', college: 'humanities' },
  diploma_it: { ar: 'تقنية المعلومات', college: 'diplomas' },
  diploma_acc: { ar: 'المحاسبة وإدارة الأعمال', college: 'diplomas' },
  diploma_sec: { ar: 'السكرتارية', college: 'diplomas' },
  diploma_constr: { ar: 'تقنية التشييد', college: 'diplomas' },
  diploma_women: { ar: 'تنمية المرأة', college: 'diplomas' }
};

const SEMESTERS = [
  { id: '1', label: 'الفصل الأول', short: 'ف1' },
  { id: '2', label: 'الفصل الثاني', short: 'ف2' },
  { id: '3', label: 'الفصل الثالث', short: 'ف3' },
  { id: '4', label: 'الفصل الرابع', short: 'ف4' },
  { id: '5', label: 'الفصل الخامس', short: 'ف5' },
  { id: '6', label: 'الفصل السادس', short: 'ف6' },
  { id: '7', label: 'الفصل السابع', short: 'ف7' },
  { id: '8', label: 'الفصل الثامن', short: 'ف8' }
];

/* لإضافة محاضرات جديدة: أضف عنصراً جديداً هنا مع تحديد semester من 1 إلى 8 و fileUrl.
   أمثلة fileUrl محلياً: './assets/media/pdf/lecture.pdf'
   أمثلة مع R2: 'pdf/lecture.pdf' أو 'videos/lecture.mp4' أو 'audio/lecture.mp3'
   عروض PowerPoint: type 'ppt' و fileUrl 'ppt/lecture.pptx'
   مستندات Word: type 'word' و fileUrl 'word/notes.docx'
   جداول Excel: type 'excel' و fileUrl 'excel/sheet.xlsx'
   يمكن إضافة previewUrl لمسار نسخة PDF للمعاينة داخل المكتبة
*/
const ITEMS = [
  { id: 'itm-001', title: 'محاسبة 2', author: 'د. عبد الرحمن الطيب', college: 'cs', dept: 'is_dept', semester: 3, type: 'pdf', year: 2026, lang: 'ar', pages: 342, size: '1.35 MB', downloads: 1240, rating: 4.8, c1: '#2B6CB0', c2: '#0A2540', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/pdf/accounting%202.pdf', desc: 'مرجع يغطي محاسبة 2،  مناسب لطلاب الفصل الدراسي الثالث.' },
    { id: 'itm-025', title: 'محاسبة 1-2', author: 'د. عبد الرحمن الطيب', college: 'cs', dept: 'is_dept', semester: 3, type: 'pdf', year: 2026, lang: 'ar', pages: 342, size: '1.85 MB', downloads: 1240, rating: 4.8, c1: '#2B6CB0', c2: '#0A2540', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/pdf/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20Accounting%20(2).pdf', desc: 'مرجع يغطي محاسبة 2،  مناسب لطلاب الفصل الدراسي الثالث.' },
  { id: 'itm-002', title: 'تشريح الأسنان السريري', author: 'د. سارة الأمين', college: 'medical', dept: 'dentistry', semester: 4, type: 'pdf', year: 2024, lang: 'ar', pages: 486, size: '14.2 MB', downloads: 986, rating: 4.9, c1: '#B8332E', c2: '#6B1A16', fileUrl: '', desc: 'أطلس سريري متكامل لتشريح الأسنان الدائمي واللبني، مع صور توضيحية عالية الجودة ورسوم تشريحية.' },
  { id: 'itm-003', title: 'هندسة الاتصالات الرقمية', author: 'د. محمد الفاتح', college: 'engineering', dept: 'telecom', semester: 5, type: 'pdf', year: 2023, lang: 'ar', pages: 412, size: '11.8 MB', downloads: 743, rating: 4.7, c1: '#1E5F6E', c2: '#0F3E48', fileUrl: '', desc: 'يغطي مبادئ التضمين الرقمي، نظرية المعلومات، شبكات الاتصال الحديثة، وتقنيات الجيل الخامس.' },
  { id: 'itm-004', title: 'أساسيات المحاسبة المالية', author: 'أ.د. عثمان بشير', college: 'admin', dept: 'accounting', semester: 1, type: 'pdf', year: 2024, lang: 'ar', pages: 298, size: '6.9 MB', downloads: 1520, rating: 4.6, c1: '#6D5508', c2: '#3D2E00', fileUrl: '', desc: 'مدخل عملي للمحاسبة المالية وفقاً للمعايير الدولية IFRS، مع تمارين وحالات دراسية.' },
  { id: 'itm-005', title: 'علم النفس التربوي', author: 'د. فاطمة إبراهيم', college: 'humanities', dept: 'psychology', semester: 2, type: 'pdf', year: 2022, lang: 'ar', pages: 364, size: '9.1 MB', downloads: 612, rating: 4.5, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: '', desc: 'دراسة معمقة لنظريات التعلم والدافعية والتقييم التربوي، مع تطبيقات ميدانية.' },
  { id: 'itm-006', title: 'محاضرات في الصيدلة السريرية', author: 'د. هالة محمود', college: 'medical', dept: 'pharmacy', semester: 6, type: 'video', year: 2024, lang: 'ar', duration: '48:12', quality: '1080p', downloads: 534, rating: 4.8, c1: '#B8332E', c2: '#7A1F1A', fileUrl: '', desc: 'سلسلة محاضرات مرئية تشرح التداخلات الدوائية، الجرعات، والرعاية الصيدلانية للمرضى.' },
  { id: 'itm-007', title: 'مقدمة في الهندسة الطبية الحيوية', author: 'د. طارق يوسف', college: 'engineering', dept: 'biomedical', semester: 2, type: 'pdf', year: 2023, lang: 'ar', pages: 388, size: '10.5 MB', downloads: 428, rating: 4.6, c1: '#1E5F6E', c2: '#0F3E48', fileUrl: '', desc: 'يشرح مبادئ الأجهزة الطبية، معالجة الإشارات الحيوية، والتصميم الهندسي للأطراف الصناعية.' },
  { id: 'itm-008', title: 'أساسيات التمريض العملي', author: 'أ. نادية عثمان', college: 'medical', dept: 'nursing', semester: 3, type: 'video', year: 2024, lang: 'ar', duration: '1:12:40', quality: '1080p', downloads: 389, rating: 4.7, c1: '#B8332E', c2: '#6B1A16', fileUrl: '', desc: 'دليل مرئي للمهارات التمريضية الأساسية: العناية بالجروح، الحقن، والعناية المركزة.' },
  { id: 'itm-035', title: '1-التواصل في الأعمال', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: '26:50',quality: '38.20  MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/audio/1-%20Business%20Communication.mp3', desc:'1 - التواصل في الأعمال دورةالأعمال.' },
   { id: 'itm-034', title: '2-محاضرة التواصل ', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '1+46 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20Communication%202is.pptx ', desc:' التواصل في الأعمال دورةالأعمال.' },
     { id: 'itm-032', title: ' 3-محاضرة التواصل', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '4.14 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20Communicating%20Grammatically%2Clec%203.pptx ', desc:' التواصل في الأعمال دورةالأعمال.' },
      { id: 'itm-026', title: ' 4-محاضرة التواصل', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '10.73 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20Developing%20Business%20Letters%20lec(4).pptx', desc:' التواصل في الأعمال دورةالأعمال.' },
      { id: 'itm-030', title: '5-محاضرة التواصل', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '1.69 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20BC.IS%20.LEC%205.ppt ', desc:' التواصل في الأعمال دورةالأعمال.' },
      { id: 'itm-028', title: ' 6-محاضرة التواصل', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '29.09 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20BC(6)IS.pptx', desc:' التواصل في الأعمال دورةالأعمال.' },
      { id: 'itm-029', title: ' 7-محاضرة التواصل', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '3 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20B%20C(LEC%20NO%207)-1.pptx ', desc:' التواصل في الأعمال دورةالأعمال.' },
       { id: 'itm-031', title: '8-محاضرة التواصل ', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '2.39 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20BC.IS%20.LEC%205.ppt', desc:' التواصل في الأعمال دورةالأعمال.' },
      { id: 'itm-027', title: '9-محاضرة التواصل', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '17 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20B%20C%20%20LEC%20NO(9).pptx ', desc:' التواصل في الأعمال دورةالأعمال.' },
       { id: 'itm-033', title: '10-محاضرة التواصل', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '3.84 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20lec%20no%20-10-%20BC.pptx ', desc:' التواصل في الأعمال دورةالأعمال.' },
      
  { id: 'itm-010', title: 'إدارة المشاريع الصغيرة', author: 'د. عمر الحسن', college: 'admin', dept: 'business', semester: 7, type: 'pdf', year: 2024, lang: 'ar', pages: 264, size: '5.8 MB', downloads: 1024, rating: 4.4, c1: '#6D5508', c2: '#3D2E00', fileUrl: '', desc: 'دليل عملي لرواد الأعمال في السودان، يشمل دراسات جدوى وحالات نجاح محلية.' },
  { id: 'itm-011', title: 'التشريح البشري العام', author: 'د. عبير إدريس', college: 'medical', dept: 'medicine', semester: 1, type: 'pdf', year: 2023, lang: 'ar', pages: 654, size: '22.1 MB', downloads: 1180, rating: 4.9, c1: '#B8332E', c2: '#7A1F1A', fileUrl: '', desc: 'مرجع تشريحي شامل بصور ثلاثية الأبعاد ورسوم توضيحية لكل أجهزة الجسم.' },
   { id: 'itm-012', title: '1 - المقدمة والمراجعة ', author: 'م. وليد مصطفى', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: '11:41', quality: '1080p', downloads: 1850, rating: 4.9, c1: '#2B6CB0', c2: '#0A2540', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/Ac/1-Introduction%20and%20Review.mp4 ', desc: 'دورة مرئية شاملة من الصفر: ، 2 - القوائم المالية الأساسية' },
   { id: 'itm-017', title: '2 - القوائم المالية الأساسية', author: 'م. وليد مصطفى', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: '6:53', quality: '1080p', downloads: 1850, rating: 4.9, c1: '#2B6CB0', c2: '#0A2540', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/Ac/2-Basic%20Financial%20Statements1.mp4 ', desc: 'دورة مرئية شاملة من الصفر: ،2 - القوائم المالية الأساسية  ' },
      { id: 'itm-019', title: '3 - القوائم المالية الأساسية 2', author: 'م. وليد مصطفى', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: '6:54', quality: '1080p', downloads: 1850, rating: 4.9, c1: '#2B6CB0', c2: '#0A2540', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/Ac/3-Basic%20Financial%20Statements2.mp4 ', desc: 'دورة مرئية شاملة من الصفر: ، 3 - القوائم المالية الأساسية 2' },
         { id: 'itm-020', title: '4 - القوائم المالية الأساسية 3', author: 'م. وليد مصطفى', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: '18:14', quality: '1080p', downloads: 1850, rating: 4.9, c1: '#2B6CB0', c2: '#0A2540', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/Ac/4-Basic%20Financial%20Statements3-.mp4 ', desc: 'دورة مرئية شاملة من الصفر:،4- القوائم المالية الأساسية 3 ' },
             { id: 'itm-021', title: '5 - فهم القوائم المالية', author: 'م. وليد مصطفى', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: '6:29', quality: '1080p', downloads: 1850, rating: 4.9, c1: '#2B6CB0', c2: '#0A2540', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/Ac/5-Understanding%20Financial%20Statements-.mp4 ', desc: 'دورة مرئية شاملة من الصفر: ،5 - فهم القوائم المالية ' },
       { id: 'itm-022', title: '6 - قائمة الدخل: نظرة عامة', author: 'م. وليد مصطفى', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' 6:15', quality: '1080p', downloads: 1850, rating: 4.9, c1: '#2B6CB0', c2: '#0A2540', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/Ac/6-The%20Income%20StatementAn%20Overview-.mp4 ', desc: 'دورة مرئية شاملة من الصفر: ، 6 - قائمة الدخل: نظرة عامة' },  
           { id: 'itm-023', title: '7 - الميزانية العمومية', author: 'م. وليد مصطفى', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' 6:53', quality: '1080p', downloads: 1850, rating: 4.9, c1: '#2B6CB0', c2: '#0A2540', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/Ac/7-The%20Balance%20Sheet.mp4', desc: 'دورة مرئية شاملة من الصفر: ، 7 - الميزانية العمومية' },        
  { id: 'itm-018', title: '8 - قائمة التدفقات النقدية', author: 'م. وليد مصطفى', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: '4:40', quality: '1080p', downloads: 1850, rating: 4.9, c1: '#2B6CB0', c2: '#0A2540', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/Ac/8-The%20Cash%20Flow%20Statement-.mp4', desc: 'دورة مرئية شاملة من الصفر: المتغيرات، ا8 - قائمة التدفقات النقدية' },
   { id: 'itm-037', title: ' 1- Business Communication', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'audio', year: 2026, lang: 'ar', duration: ' 26:47 ',quality: '35 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/audio/1-%20Business%20Communication.mp3', desc:' التواصل في الأعمال دورةالأعمال.' },
    { id: 'itm-038', title: '2- Business Communication ', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'audio', year: 2026, lang: 'ar', duration: ' 37:26 ',quality: '53.83 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/audio/2-Business%20Communication%20.mp3', desc:' التواصل في الأعمال دورةالأعمال.' },
    //headway
     { id: 'itm-039', title: ' New-Headway-Elementary-Students-Book', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'pdf', year: 2026, lang: 'ar', duration: ' : ',quality: '18.2 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/New-Headway-Elementary-Students-Book.pdf ', desc:' New-Headway-Elementary-Students-Book' },
      { id: 'itm-040', title: 'Unit1', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '26.58 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/Unit1.mp4', desc:' New-Headway-Elementary-Students-Book' },
       { id: 'itm-041', title: 'Unit2', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '45.53 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/Unit2.mp4', desc:' New-Headway-Elementary-Students-Book' },
        { id: 'itm-042', title: 'Unit3', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '33.72 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/Unit3.mp4', desc:' New-Headway-Elementary-Students-Book' },
         { id: 'itm-043', title: ' Unit5', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '26.71 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/Unit5.mp4', desc:' New-Headway-Elementary-Students-Book' },
          { id: 'itm-044', title: ' Unit6', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '45.63 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/Unit6.mp4 ', desc:' New-Headway-Elementary-Students-Book' },
           { id: 'itm-045', title: 'Unit7 ', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '38.44 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/Unit7.mp4', desc:' New-Headway-Elementary-Students-Book' },
            { id: 'itm-046', title: 'Unit10 ', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '18.44 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/Unit10.mp4', desc:' New-Headway-Elementary-Students-Book' },
             { id: 'itm-047', title: ' Unit11', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '70.42 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/Unit11.mp4', desc:' New-Headway-Elementary-Students-Book' },
              { id: 'itm-048', title: ' Unit12', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '40.2 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/Unit12.mp4', desc:' New-Headway-Elementary-Students-Book' },
               { id: 'itm-049', title: 'noun ', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '868.61 KB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/noun.pptx', desc:' New-Headway-Elementary-Students-Book.' },
                { id: 'itm-050', title: ' verbs and adjectives', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '841.07 KB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/verbs%20and%20adjectives.pptx ', desc:' New-Headway-Elementary-Students-Book.' },
                 { id: 'itm-051', title: 'verbs and adjectives ', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'pdf', year: 2026, lang: 'ar', duration: ' : ',quality: '53.28 KB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/ss/verbs%20and%20adjectives.pdf', desc:' New-Headway-Elementary-Students-Book.' },
     //internet programming sheets
         { id: 'itm-052', title: 'Lec-1', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '536.42 KB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/ne/Lec-1-pptx.pptx ', desc:' internet programming sheets.' },
           { id: 'itm-053', title: ' Lec-2', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '159.97 KB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/ne/Lec-2-pptx.pptx ', desc:' internet programming sheets.' },
           { id: 'itm-054', title: ' Lecture1', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '51.15 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/ne/Lecture1.mp4', desc:' internet programming sheets' },
           { id: 'itm-055', title: ' _5 كورس html كامل بالعربي ', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '44.17 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/Ac/_5%20%D9%83%D9%88%D8%B1%D8%B3%20html%20%D9%83%D8%A7%D9%85%D9%84%20%D8%A8%D8%A7%D9%84%D8%B9%D8%B1%D8%A8', desc:' internet programming sheets' },
                 { id: 'itm-056', title: ' lec-3', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '46.69 KB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/ne/lec3.pptx ', desc:' internet programming sheets' }, 
                   { id: 'itm-057', title: ' lec-4', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '71.64 KB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/ne/lec4.pptx', desc:' internet programming sheets' },
                     { id: 'itm-058', title: ' lec-5', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '49.16 KB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/ne/lec5.pptx ', desc:' internet programming sheets.' },
                       { id: 'itm-059', title: 'lec-6 ', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '59.86 KB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/ne/lec6.pptx', desc:' internet programming sheets.' },
 { id: 'itm-060', title: ' lec-7', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '47.08 KB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/ne/lec7.pptx', desc:' internet programming sheets.' },
   { id: 'itm-061', title: ' lec-8', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '1.32 MB', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/ppt/ne/lec8.pptx', desc:' internet programming sheets.' },
      { id: 'itm-062', title: 'principles_of_finance_10', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/pr/principles_of_finance_l10.wmv ', desc:' principles_of_finance.' },
       { id: 'itm-063', title: 'principles_of_finance_2', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/pr/principles_of_finance_l2.wmv ', desc:' principles_of_finance.' },
         { id: 'itm-064', title: 'principles_of_finance_3', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/pr/principles_of_finance_l3.wmv ', desc:' principles_of_finance.' },
           { id: 'itm-065', title: 'principles_of_finance_4', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/pr/principles_of_finance_l4.wmv ', desc:' principles_of_finance.' },
             { id: 'itm-066', title: 'principles_of_finance_5', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/pr/principles_of_finance_l5.wmv', desc:' principles_of_finance.' },
               { id: 'itm-067', title: 'principles_of_finance_6', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/pr/principles_of_finance_l6.wmv', desc:' principles_of_finance.' },
                 { id: 'itm-068', title: 'principles_of_finance_7', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/pr/principles_of_finance_l7.wmv ', desc:' principles_of_finance.' },
                   { id: 'itm-069', title: 'principles_of_finance_8', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/pr/principles_of_finance_l8.wmv', desc:' principles_of_finance.' },
                     { id: 'itm-070', title: 'principles_of_finance_2', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'ppt', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/pr/2222.pptx', desc:' principles_of_finance.' },
                       { id: 'itm-071', title: 'principles_of_finance_2', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: 'https://pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev/videos/pr/%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20Accounting%20(2).pdf', desc:' principles_of_finance.' },
           //
                         { id: 'itm-0', title: 'principles_of_finance_', author: 'أ.د. الطيب صالح', college: 'cs', dept: 'is_dept', semester: 3, type: 'video', year: 2026, lang: 'ar', duration: ' : ',quality: '', downloads: 298, rating: 4.9, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: ' ', desc:' principles_of_finance.' },
                         
  { id: 'itm-013', title: 'دليل المختبرات الطبية', author: 'د. سلمى عبد الله', college: 'medical', dept: 'labs', semester: 5, type: 'pdf', year: 2023, lang: 'ar', pages: 432, size: '13.7 MB', downloads: 876, rating: 4.7, c1: '#B8332E', c2: '#6B1A16', fileUrl: '', desc: 'إجراءات التحاليل الطبية، معايير الجودة، والسلامة داخل المختبرات التشخيصية.' },
  { id: 'itm-014', title: 'تاريخ السودان الحديث', author: 'أ.د. عوض الكريم', college: 'humanities', dept: 'arabic', semester: 4, type: 'audio', year: 2022, lang: 'ar', duration: '4:10:00', downloads: 342, rating: 4.6, c1: '#6B4E9B', c2: '#3D2E56', fileUrl: '', desc: 'محاضرات صوتية تتناول تاريخ السودان من العهد التركي إلى العصر الحديث.' },
  { id: 'itm-015', title: 'مدخل إلى السكرتارية التنفيذية', author: 'أ. إنصاف علي', college: 'diplomas', dept: 'diploma_sec', semester: 1, type: 'text', year: 2023, lang: 'ar', pages: 186, size: '3.2 MB', downloads: 456, rating: 4.3, c1: '#2E7D4F', c2: '#164026', fileUrl: '', desc: 'مهارات السكرتارية الحديثة: تنظيم الاجتماعات، المراسلات، وإدارة الملفات الإلكترونية.' },
  { id: 'itm-016', title: 'تنمية المرأة والمجتمع', author: 'د. أميمة حسن', college: 'diplomas', dept: 'diploma_women', semester: 2, type: 'text', year: 2024, lang: 'ar', pages: 212, size: '4.1 MB', downloads: 238, rating: 4.5, c1: '#2E7D4F', c2: '#164026', fileUrl: '', desc: 'دور المرأة في التنمية المستدامة، مع نماذج سودانية ملهمة في ريادة الأعمال.' },
  { id: 'itm-017', title: 'تقنية التشييد الحديثة', author: 'م. أحمد الفاضل', college: 'diplomas', dept: 'diploma_constr', semester: 3, type: 'pdf', year: 2023, lang: 'ar', pages: 308, size: '9.8 MB', downloads: 512, rating: 4.4, c1: '#2E7D4F', c2: '#164026', fileUrl: '', desc: 'مواد وتقنيات البناء الحديثة، إدارة المشاريع الإنشائية، والسلامة المهنية.' },
  { id: 'itm-018', title: 'المحاسبة الإدارية المتقدمة', author: 'أ.د. عثمان بشير', college: 'admin', dept: 'accounting', semester: 6, type: 'pdf', year: 2024, lang: 'ar', pages: 376, size: '8.7 MB', downloads: 698, rating: 4.6, c1: '#6D5508', c2: '#3D2E00', fileUrl: '', desc: 'تحليل التكاليف، الموازنات التخطيطية، وقرارات التسعير في المنشآت.' },
  { id: 'itm-019', title: 'هندسة البرمجيات المتقدمة', author: 'د. سامي الزبير', college: 'cs', dept: 'cs_dept', semester: 5, type: 'pdf', year: 2024, lang: 'ar', pages: 294, size: '7.4 MB', downloads: 814, rating: 4.8, c1: '#2B6CB0', c2: '#0A2540', fileUrl: '', desc: 'منهجيات تطوير الأنظمة، معمارية البرمجيات، واختبارات الجودة لطلاب الفصل الخامس.' },
  { id: 'itm-020', title: 'مشروع التخرج ومنهجية البحث العلمي', author: 'د. رقية الصادق', college: 'cs', dept: 'is_dept', semester: 8, type: 'pdf', year: 2024, lang: 'ar', pages: 248, size: '6.2 MB', downloads: 925, rating: 4.9, c1: '#2B6CB0', c2: '#0A2540', fileUrl: '', desc: 'دليل إرشادي لإعداد بحوث التخرج، التوثيق العلمي، وتحليل البيانات في الفصل الثامن.' }
];

const EVENTS = [
  { id: 'evt-1', title: 'ندوة: مستقبل المكتبات الرقمية في السودان', date: '15', month: 'مارس', year: '2025', time: '10:00 صباحاً', location: 'قاعة المؤتمرات الرئيسية', seats: 120, speaker: 'أ.د. عبد الله السر', desc: 'نقاش مفتوح مع خبراء في مجال المكتبات الرقمية والتحول المعرفي، وحضور نخبة من الأكاديميين.', c1: '#0A2540', c2: '#1E5F6E' },
  { id: 'evt-2', title: 'ورشة: البحث الأكاديمي باستخدام قواعد البيانات', date: '22', month: 'مارس', year: '2025', time: '2:00 مساءً', location: 'مكتبة الدراسات العليا', seats: 45, speaker: 'د. نوال التجاني', desc: 'ورشة عملية لطلاب الدراسات العليا حول استخدام Scopus، PubMed، والمكتبات الرقمية العربية.', c1: '#755B00', c2: '#C9A227' }
];

const INITIAL_NOTIFICATIONS = [
  { id: 'ntf-1', title: 'تمت إضافة محاضرات الفصل الخامس', body: 'أُضيفت محاضرات هندسة البرمجيات المتقدمة لقسم علوم الحاسوب.', time: 'منذ 15 دقيقة', type: 'book', targetRoute: 'detail', targetParam: 'itm-019', unread: true },
  { id: 'ntf-2', title: 'تذكير: ندوة المكتبات الرقمية', body: 'تبدأ الندوة في قاعة المؤتمرات الرئيسية الساعة 10:00 صباحاً.', time: 'منذ ساعتين', type: 'calendar', targetRoute: 'events', targetParam: '', unread: true },
  { id: 'ntf-3', title: 'تحديث ملفك الأكاديمي', body: 'تم تفعيل فلترة الفصول الدراسية (السمستر 1 - 8) في الفهرس الموحد.', time: 'أمس', type: 'sparkles', targetRoute: 'search', targetParam: '', unread: false }
];

const DEMO_STUDENT = {
  id: 'BU-2023-0418',
  name: 'أحمد محمود محمد',
  email: 'ahmed.mahmoud@albayan.edu.sd',
  college: 'cs',
  dept: 'cs_dept',
  semester: 5,
  academicYear: '2025 / 2026',
  level: 'المستوى الثالث — بكالوريوس',
  gpa: '3.78',
  completedCredits: 94,
  totalCredits: 132,
  advisor: 'د. عبد الرحمن الطيب',
  status: 'منتظم'
};
