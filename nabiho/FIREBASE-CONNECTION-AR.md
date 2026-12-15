# ربط Firebase — نبنيهو

تم إدراج إعدادات تطبيق الويب للمشروع `nabniho-52f72` في النسخة الحالية.

## ما تم
- استبدال إعداد Firebase التجريبي بإعدادات المشروع الفعلية في ملف التطبيق عند العثور على موضع الإعداد.
- إضافة `firebase-config.js` كنسخة مرجعية للإعدادات.
- الإبقاء على Firebase modular SDK المستخدم في التطبيق.

## ما لم يتم تأكيده بعد
وجود إعدادات الربط لا يعني أن الخدمات مفعلة أو أن التطبيق يعمل إنتاجياً. يجب تفعيل Authentication وCloud Firestore وStorage من Firebase Console، ثم نشر قواعد الحماية المناسبة واختبار التسجيل والقراءة والكتابة ورفع الملفات والمحادثات.

## خطوات مطلوبة في Firebase Console
1. Authentication → Sign-in method → تفعيل Email/Password.
2. إنشاء Cloud Firestore Database في Production mode.
3. إنشاء Storage bucket.
4. نشر قواعد Firestore وStorage بعد مراجعتها واختبارها.
5. إضافة نطاق الاستضافة الفعلي إلى Authentication → Settings → Authorized domains.

## ملاحظة أمنية
إعداد `apiKey` الخاص بتطبيق الويب ليس بديلاً عن قواعد الحماية. لا تضع Service Account أو مفاتيح Admin SDK داخل ملفات الواجهة.
