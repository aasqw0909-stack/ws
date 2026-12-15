
(function () {
  'use strict';
  const cfg = window.BAYAN_FIREBASE_CONFIG || {};
  const missing = !cfg.apiKey || String(cfg.apiKey).startsWith('REPLACE_') || !cfg.projectId || String(cfg.projectId).startsWith('REPLACE_');
  const byId = id => document.getElementById(id);
  const state = { user:null, profile:null, initialized:false };
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = (name) => {
    const paths = {
      lock:'<rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      google:'<path d="M21.35 11.1H12v3.8h5.35c-.5 2.4-2.55 3.8-5.35 3.8a6.7 6.7 0 1 1 0-13.4c1.7 0 3.1.65 4.2 1.7l2.8-2.8A10.4 10.4 0 1 0 12 22c5.9 0 10-4.1 10-10 0-.6-.2-1-.65-.9Z"/>',
      user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
      card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
      upload:'<path d="M12 16V4m-5 5 5-5 5 5"/><path d="M4 20h16"/>',
      check:'<path d="m5 12 4 4L19 6"/>',
      clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      x:'<path d="m6 6 12 12M18 6 6 18"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||paths.lock)+'</svg>';
  };
  function shell() {
    if (byId('bayan-access-layer')) return;
    const layer = document.createElement('div');
    layer.id = 'bayan-access-layer';
    layer.innerHTML = `<div class="ba-card"><div class="ba-brand"><img src="./assets/images/university-logo.png" alt="شعار جامعة البيان"><div><b>المكتبة الرقمية</b><small>جامعة البيان الخاصة</small></div></div>
      <div id="ba-content"></div></div>`;
    document.body.appendChild(layer);
    document.body.classList.add('ba-locked');
  }
  function showSetup() {
    shell();
    byId('ba-content').innerHTML = `<div class="ba-icon">${icon('lock')}</div><h1>إعداد ربط Firebase مطلوب</h1><p>لم يتم وضع بيانات مشروع Firebase بعد. أضف بيانات مشروعك في الملف <code>firebase-config.js</code> ثم فعّل Google وEmail/Password وFirestore من لوحة Firebase.</p><div class="ba-note">المكتبة محجوبة افتراضياً إلى أن يكتمل إعداد المصادقة والاشتراك. لا توجد صلاحية تجريبية تفتح المحتوى.</div>`;
  }
  function showAuth() {
    shell();
    byId('ba-content').innerHTML = `<div class="ba-icon">${icon('user')}</div><h1>الدخول إلى المكتبة</h1><p>سجّل الدخول أو أنشئ حساباً للوصول إلى طلب الاشتراك.</p>
      <button class="ba-google" id="ba-google">${icon('google')} المتابعة باستخدام Google</button>
      <div class="ba-sep">أو بالبريد الإلكتروني</div>
      <form id="ba-email-form"><label>البريد الإلكتروني<input id="ba-email" type="email" required autocomplete="email" placeholder="name@example.com"></label><label>كلمة المرور<input id="ba-pass" type="password" required minlength="6" autocomplete="current-password" placeholder="ستة أحرف على الأقل"></label><button class="ba-primary" type="submit">تسجيل الدخول</button></form>
      <button class="ba-link" id="ba-register">إنشاء حساب جديد</button><p class="ba-status" id="ba-status" aria-live="polite"></p>`;
    byId('ba-google').onclick=async()=>{try{await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider());}catch(e){status(e.message)}};
    byId('ba-email-form').onsubmit=async e=>{e.preventDefault();try{await firebase.auth().signInWithEmailAndPassword(byId('ba-email').value.trim(),byId('ba-pass').value)}catch(err){status(friendly(err))}};
    byId('ba-register').onclick=async()=>{try{const email=byId('ba-email').value.trim(),pass=byId('ba-pass').value;if(!email||pass.length<6) return status('أدخل البريد وكلمة مرور من 6 أحرف على الأقل.');await firebase.auth().createUserWithEmailAndPassword(email,pass)}catch(err){status(friendly(err))}};
  }
  function friendly(e){const c=e.code||'';if(c.includes('email-already'))return 'هذا البريد مسجل مسبقاً. استخدم تسجيل الدخول.';if(c.includes('wrong-password')||c.includes('invalid-credential'))return 'بيانات الدخول غير صحيحة.';if(c.includes('popup'))return 'تعذر فتح نافذة Google. تحقق من النوافذ المنبثقة والنطاقات المسموحة.';return e.message||'حدث خطأ. حاول مرة أخرى.'}
  function status(s){const el=byId('ba-status');if(el)el.textContent=s}
  async function loadProfile(user) {
    const ref=firebase.firestore().collection('users').doc(user.uid);
    let snap=await ref.get();
    if(!snap.exists){await ref.set({uid:user.uid,email:user.email||'',displayName:user.displayName||'',createdAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});snap=await ref.get();}
    return snap.data()||{};
  }
  function showPaywall(profile) {
    shell();
    const pending=profile.subscriptionStatus==='pending';
    const active=profile.subscriptionStatus==='active' && profile.subscriptionExpiresAt && profile.subscriptionExpiresAt.toDate && profile.subscriptionExpiresAt.toDate()>new Date();
    if(active){document.body.classList.remove('ba-locked');byId('bayan-access-layer').remove();loadManagedContent();return;}
    const wa=window.BAYAN_WHATSAPP||'249916063519';
    byId('ba-content').innerHTML=`<div class="ba-icon">${icon(pending?'clock':'card')}</div><h1>${pending?'طلبك قيد المراجعة':'فعّل اشتراكك الشهري'}</h1>
      <div class="ba-price">3,000 <small>جنيه سوداني / شهر</small></div>
      <p>${pending?'تم استلام طلبك. ستتمكن من دخول المكتبة بعد مراجعة الإشعار واعتماد الاشتراك من الإدارة.':'للوصول إلى جميع محتويات المكتبة، أرسل رسوم الاشتراك ثم أرسل صورة إشعار التحويل عبر واتساب.'}</p>
      ${pending?'<div class="ba-note">حالة الطلب: قيد المراجعة. لا ترسل طلباً جديداً ما دام طلبك الحالي قيد المراجعة.</div>':`
      <div class="ba-payment"><b>طريقة الاشتراك</b><ol><li>حوّل مبلغ 3,000 جنيه سوداني عبر وسيلة الدفع التي تحددها الإدارة.</li><li>أدخل اسم صاحب التحويل ورقم العملية أدناه.</li><li>أرسل طلب الاشتراك، ثم أرفق صورة الإيصال في محادثة واتساب التي ستفتح.</li><li>انتظر مراجعة الإدارة وتفعيل اشتراكك لمدة شهر.</li></ol>
      <form id="ba-proof-form"><label>اسم صاحب التحويل<input id="ba-payer" required maxlength="100"></label><label>رقم العملية / مرجع التحويل<input id="ba-reference" required maxlength="100"></label><button class="ba-primary" type="submit">${icon('upload')} إرسال الطلب عبر واتساب</button></form></div>`}
      <a class="ba-whatsapp" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent('السلام عليكم، أريد الاشتراك في مكتبة جامعة البيان الخاصة.') }">التواصل عبر واتساب 0916063519</a>
      <button class="ba-link" id="ba-logout">تسجيل الخروج</button><p class="ba-status" id="ba-status"></p>`;
    const logout=byId('ba-logout');if(logout)logout.onclick=()=>firebase.auth().signOut();
    const form=byId('ba-proof-form');if(form)form.onsubmit=async e=>{
      e.preventDefault();
      try{
        const payerName=byId('ba-payer').value.trim(), reference=byId('ba-reference').value.trim();
        status('جارٍ تسجيل طلب الاشتراك...');
        await firebase.firestore().collection('paymentRequests').add({uid:state.user.uid,email:state.user.email||'',payerName,reference,status:'pending',amount:3000,currency:'SDG',createdAt:firebase.firestore.FieldValue.serverTimestamp(),proofVia:'whatsapp'});
        await firebase.firestore().collection('users').doc(state.user.uid).set({subscriptionStatus:'pending'},{merge:true});
        const message=`السلام عليكم، أرسل طلب اشتراك مكتبة جامعة البيان.\nالاسم: ${payerName}\nالبريد: ${state.user.email||''}\nرقم العملية: ${reference}\nالمبلغ: 3000 جنيه سوداني.\nسأرفق صورة إشعار التحويل هنا.`;
        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(message)}`,'_blank','noopener');
        state.profile=await loadProfile(state.user);showPaywall(state.profile);
      }catch(err){status('تعذر إرسال الطلب: '+friendly(err))}
    };
  }
  async function onUser(user) {
    state.user=user;
    if(!user){showAuth();return;}
    try{
      const profile=await loadProfile(user);state.profile=profile;
      if(profile.role==='admin'){document.body.classList.remove('ba-locked');byId('bayan-access-layer')?.remove();return;}
      showPaywall(profile);
    }catch(e){shell();byId('ba-content').innerHTML='<h1>تعذر التحقق من الاشتراك</h1><p>تحقق من إعداد Firestore وقواعد الأمان ثم أعد المحاولة.</p><button class="ba-primary" onclick="location.reload()">إعادة المحاولة</button><button class="ba-link" id="ba-logout">تسجيل الخروج</button>';byId('ba-logout').onclick=()=>firebase.auth().signOut();}
  }

  async function loadManagedContent(){
    try {
      const db=firebase.firestore();
      const [materials, notices]=await Promise.all([
        db.collection('materials').limit(150).get(),
        db.collection('announcements').where('active','==',true).orderBy('createdAt','desc').limit(5).get()
      ]);
      if(typeof ITEMS!=='undefined'){
        materials.forEach(doc=>{const item=doc.data();if(item&&item.id&&!ITEMS.some(x=>x.id===item.id))ITEMS.push(item);});
      }
      if(notices.size){
        const root=byId('app');
        if(root){
          const bar=document.createElement('section');bar.className='ba-announcements';
          bar.innerHTML='<div class="ba-announcements-title">إعلانات المكتبة</div>'+notices.docs.map(d=>'<article><b>'+esc(d.data().title)+'</b><p>'+esc(d.data().body)+'</p></article>').join('');
          root.prepend(bar);
        }
      }
      if(typeof render==='function')render();
    } catch(error){console.warn('تعذر تحميل محتوى الإدارة:',error);}
  }

  function boot(){
    if(missing||!window.firebase){showSetup();return;}
    try{if(!firebase.apps.length)firebase.initializeApp(cfg);}catch(e){showSetup();return;}
    firebase.auth().onAuthStateChanged(onUser);
  }
  window.BayanAccess={get state(){return state;}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
