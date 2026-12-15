/* ============================================================
   APP CONTROLLER — المكتبة الرقمية | جامعة البيان الخاصة
   ============================================================ */

/* ============ SAFE STORAGE HELPERS ============ */
function storageGet(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch (e) {
    return fallback;
  }
}

function storageSet(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch (e) {}
}

function storageJsonGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

/* ============ SVG ICON SYSTEM (NO EMOJIS) ============ */
const ICON_PATHS = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  volume2: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  volumeX: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
  menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  video: '<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/>',
  audio: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  text: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  heartFill: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" fill="currentColor"/>',
  heartPulse: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  cog: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M12 2v2M12 22v-2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M22 12h-2"/>',
  cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  briefcase: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  feather: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" x2="2" y1="8" y2="22"/><line x1="17.5" x2="9" y1="15" y2="15"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  mapPin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  arrowLeft: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3" fill="currentColor"/>',
  pause: '<rect width="4" height="16" x="6" y="4" fill="currentColor"/><rect width="4" height="16" x="14" y="4" fill="currentColor"/>',
  maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
  zoomIn: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>',
  zoomOut: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M8 11h6"/>',
  fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"/><path d="m6.08 14.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  alert: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  library: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
  sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
  checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  logOut: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
  edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  graduationCap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  presentation: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4M8 21h8M7 9h10M7 13h6"/>',
  spreadsheet: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  externalLink: '<path d="M15 3h6v6M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
};

function icon(name, size = 20, cls = '') {
  const p = ICON_PATHS[name] || '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${p}</svg>`;
}

/* ============ STATE ============ */
const state = {
  theme: storageGet('bayan_theme', 'light'),
  favorites: storageJsonGet('bayan_favorites', ['itm-001', 'itm-012']),
  downloads: storageJsonGet('bayan_downloads', ['itm-001']),
  notifications: storageJsonGet('bayan_notifications', INITIAL_NOTIFICATIONS),
  shelves: storageJsonGet('bayan_shelves', [
    { id: 'shf-1', name: 'مقررات الفصل الحالي', items: ['itm-001', 'itm-019', 'itm-003'], c1: '#2B6CB0', c2: '#0A2540', icon: 'book' },
    { id: 'shf-2', name: 'مشروع التخرج', items: ['itm-020', 'itm-012'], c1: '#9B7D18', c2: '#5C4808', icon: 'sparkles' },
    { id: 'shf-3', name: 'قراءات في الذكاء الاصطناعي', items: ['itm-012'], c1: '#6B4E9B', c2: '#3D2E56', icon: 'cpu' },
    { id: 'shf-4', name: 'مراجع طبية للاطلاع', items: ['itm-002', 'itm-011'], c1: '#B8332E', c2: '#6B1A16', icon: 'heartPulse' }
  ]),
  registeredEvents: storageJsonGet('bayan_events', []),
  student: storageJsonGet('bayan_student', DEMO_STUDENT),
  isLoggedIn: storageGet('bayan_logged_in', 'true') === 'true',
  route: 'home',
  detailId: null,
  searchFilters: { q: '', college: '', semester: '', type: '', year: '' },
  activeTab: 'overview',
  notifOpen: false,
  mobileMenuOpen: false,
  mediaState: { pdfZoom: 1, pdfPage: 1, textSize: 15, isPlaying: false, progress: 35, speed: '1' }
};

document.documentElement.setAttribute('data-theme', state.theme);

/* ============ HELPERS ============ */
function saveFavs() { storageSet('bayan_favorites', JSON.stringify(state.favorites)); }
function saveDownloads() { storageSet('bayan_downloads', JSON.stringify(state.downloads)); }
function saveNotifications() { storageSet('bayan_notifications', JSON.stringify(state.notifications)); }
function saveShelves() { storageSet('bayan_shelves', JSON.stringify(state.shelves)); }

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  storageSet('bayan_theme', state.theme);
  if (window.BayanSound) BayanSound.play('toggle');
  render();
}

function toggleSound() {
  if (!window.BayanSound) return;
  const muted = BayanSound.toggleMute();
  showToast(muted ? 'تم كتم أصوات النقر' : 'تم تفعيل أصوات النقر');
  render();
}

function typeLabel(t) { return { pdf: 'PDF', video: 'فيديو', audio: 'صوت', text: 'نص', ppt: 'PowerPoint', word: 'Word', excel: 'Excel' }[t] || t; }
function typeIcon(t) { return { pdf: 'fileText', video: 'video', audio: 'audio', text: 'text', ppt: 'presentation', word: 'fileText', excel: 'spreadsheet' }[t] || 'book'; }
function typeColor(t) { return { pdf: '#B8332E', video: '#1E5F6E', audio: '#6B4E9B', text: '#2E7D4F', ppt: '#C65A32', word: '#2866A8', excel: '#25835A' }[t] || '#0A2540'; }
function semesterLabel(s) {
  const found = SEMESTERS.find((x) => String(x.id) === String(s));
  return found ? found.label : `الفصل ${s}`;
}
function fmtNum(n) { return n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'K' : n; }
function escHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function coverStyle(item) { return `background:linear-gradient(135deg,${item.c1} 0%,${item.c2} 100%)`; }

/* ============ TOAST & MODAL ============ */
function showToast(msg) {
  let stack = document.getElementById('toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.id = 'toast-stack';
    stack.className = 'toast-stack';
    document.body.appendChild(stack);
  }
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `${icon('checkCircle', 16)}<span>${escHtml(msg)}</span>`;
  stack.appendChild(el);
  if (typeof gsap !== 'undefined') {
    gsap.fromTo(el, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: 'power2.out' });
  }
  setTimeout(() => {
    if (typeof gsap !== 'undefined') {
      gsap.to(el, { opacity: 0, y: 10, duration: 0.2, onComplete: () => el.remove() });
    } else {
      el.remove();
    }
  }, 2800);
}

function openModal(title, bodyHtml) {
  let backdrop = document.getElementById('bayan-modal');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'bayan-modal';
    backdrop.className = 'modal-backdrop';
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.body.appendChild(backdrop);
  }
  backdrop.innerHTML = `
    <div class="modal-box" role="dialog" aria-modal="true" aria-label="${escHtml(title)}">
      <div class="modal-head">
        <h3>${escHtml(title)}</h3>
        <button class="icon-btn" onclick="closeModal()" aria-label="إغلاق">${icon('x', 18)}</button>
      </div>
      <div>${bodyHtml}</div>
    </div>`;
  backdrop.classList.add('open');
  if (typeof gsap !== 'undefined') {
    gsap.fromTo(backdrop.querySelector('.modal-box'), { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.22, ease: 'power2.out' });
  }
}

function closeModal() {
  const backdrop = document.getElementById('bayan-modal');
  if (backdrop) backdrop.classList.remove('open');
}

function copyText(text, toastMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(toastMsg)).catch(() => showToast(toastMsg));
  } else {
    showToast(toastMsg);
  }
}

/* ============ NOTIFICATIONS ============ */
function toggleNotifications(e) {
  if (e) e.stopPropagation();
  state.notifOpen = !state.notifOpen;
  if (state.notifOpen && window.BayanSound) BayanSound.play('notify');
  render();
}

function markAllNotificationsRead() {
  state.notifications = state.notifications.map((n) => ({ ...n, unread: false }));
  saveNotifications();
  if (window.BayanSound) BayanSound.play('success');
  showToast('تم تحديد جميع الإشعارات كمقروءة');
  render();
}

function openNotification(id) {
  const ntf = state.notifications.find((n) => n.id === id);
  if (!ntf) return;
  ntf.unread = false;
  saveNotifications();
  state.notifOpen = false;
  if (ntf.targetRoute) {
    navigate(ntf.targetRoute, ntf.targetParam || {});
  } else {
    render();
  }
}

/* ============ HEADER & FOOTER ============ */
function headerHTML() {
  const active = state.route;
  const unreadCount = state.notifications.filter((n) => n.unread).length;
  const isMuted = window.BayanSound ? BayanSound.isMuted() : false;
  const canInstall = window.BayanPWA ? BayanPWA.canInstall() : false;

  return `
  <header class="header">
    <div class="container header-inner">
      <a href="#/home" class="logo" onclick="event.preventDefault();navigate('home')">
        <span class="logo-mark">
          <img src="${BRAND_CONFIG.logoUrl}" alt="شعار جامعة البيان" onerror="this.style.display='none';this.parentElement.textContent='ب'" />
        </span>
        <span class="logo-text">${BRAND_CONFIG.libraryTitle}<small>${BRAND_CONFIG.universityNameAr}</small></span>
      </a>
      <nav class="nav" aria-label="التنقل الرئيسي">
        <a href="#/home" class="${active === 'home' ? 'active' : ''}" onclick="event.preventDefault();navigate('home')">الرئيسية</a>
        <a href="#/search" class="${active === 'search' ? 'active' : ''}" onclick="event.preventDefault();navigate('search')">الفهرس</a>
        <a href="#/shelves" class="${active === 'shelves' ? 'active' : ''}" onclick="event.preventDefault();navigate('shelves')">رفوفي</a>
        <a href="#/events" class="${active === 'events' ? 'active' : ''}" onclick="event.preventDefault();navigate('events')">الفعاليات</a>
        <a href="#/support" class="${active === 'support' ? 'active' : ''}" onclick="event.preventDefault();navigate('support')">الدعم</a>
      </nav>
      <div class="header-actions">
        ${canInstall ? `<button class="icon-btn" onclick="triggerPwaInstall()" title="تثبيت التطبيق PWA" aria-label="تثبيت التطبيق">${icon('smartphone', 18)}</button>` : ''}
        <button class="icon-btn" onclick="toggleSound()" title="${isMuted ? 'تفعيل الصوت' : 'كتم الصوت'}" aria-label="أصوات النقر">
          ${icon(isMuted ? 'volumeX' : 'volume2', 18)}
        </button>
        <button class="icon-btn ${state.notifOpen ? 'active-ring' : ''}" onclick="toggleNotifications(event)" title="الإشعارات" aria-label="الإشعارات">
          ${icon('bell', 18)}
          ${unreadCount > 0 ? `<span class="notif-count">${unreadCount}</span>` : ''}
        </button>
        <button class="icon-btn" onclick="toggleTheme()" title="تبديل الوضع" aria-label="تبديل الوضع">
          ${icon(state.theme === 'light' ? 'moon' : 'sun', 18)}
        </button>
        ${state.isLoggedIn ? `
          <a href="#/account" class="student-chip" onclick="event.preventDefault();navigate('account')" title="ملف الطالب">
            <span class="student-chip-avatar">${escHtml(state.student.name.slice(0, 1))}</span>
            <span class="student-chip-name">${escHtml(state.student.name.split(' ')[0])}</span>
          </a>
        ` : `
          <a href="#/account" class="icon-btn" onclick="event.preventDefault();navigate('account')" title="تسجيل الدخول" aria-label="حسابي">
            ${icon('user', 18)}
          </a>
        `}
        <button class="icon-btn mobile-menu-btn" onclick="state.mobileMenuOpen=!state.mobileMenuOpen;render()" aria-label="القائمة">
          ${icon(state.mobileMenuOpen ? 'x' : 'menu', 18)}
        </button>

        <div class="notif-popover ${state.notifOpen ? 'open' : ''}" onclick="event.stopPropagation()">
          <div class="notif-head">
            <h4>${icon('bell', 15)} الإشعارات (${unreadCount})</h4>
            <button class="btn btn-ghost btn-sm" onclick="markAllNotificationsRead()">تحديد الكل كمقروء</button>
          </div>
          <div class="notif-list">
            ${state.notifications.length ? state.notifications.map((n) => `
              <div class="notif-item ${n.unread ? 'unread' : ''}" onclick="openNotification('${n.id}')">
                <div class="notif-icon">${icon(n.type || 'bell', 16)}</div>
                <div class="notif-content">
                  <b>${escHtml(n.title)}</b>
                  <p>${escHtml(n.body)}</p>
                  <time>${escHtml(n.time)}</time>
                </div>
              </div>
            `).join('') : '<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:13px">لا توجد إشعارات حالياً</div>'}
          </div>
          <div class="notif-foot">
            <button class="btn btn-ghost btn-sm" onclick="state.notifOpen=false;state.activeTab='alerts';navigate('account')">عرض كل التنبيهات في ملف الطالب</button>
          </div>
        </div>
      </div>
    </div>
    <div class="mobile-nav-drawer ${state.mobileMenuOpen ? 'open' : ''}">
      <a href="#/home" class="${active === 'home' ? 'active' : ''}" onclick="event.preventDefault();state.mobileMenuOpen=false;navigate('home')">الرئيسية</a>
      <a href="#/search" class="${active === 'search' ? 'active' : ''}" onclick="event.preventDefault();state.mobileMenuOpen=false;navigate('search')">الفهرس</a>
      <a href="#/shelves" class="${active === 'shelves' ? 'active' : ''}" onclick="event.preventDefault();state.mobileMenuOpen=false;navigate('shelves')">رفوفي</a>
      <a href="#/events" class="${active === 'events' ? 'active' : ''}" onclick="event.preventDefault();state.mobileMenuOpen=false;navigate('events')">الفعاليات</a>
      <a href="#/support" class="${active === 'support' ? 'active' : ''}" onclick="event.preventDefault();state.mobileMenuOpen=false;navigate('support')">الدعم</a>
      <a href="#/account" class="${active === 'account' ? 'active' : ''}" onclick="event.preventDefault();state.mobileMenuOpen=false;navigate('account')">${state.isLoggedIn ? 'ملف الطالب' : 'تسجيل الدخول'}</a>
    </div>
  </header>`;
}

function footerHTML() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="logo" style="margin-bottom:8px">
            <span class="logo-mark">
              <img src="${BRAND_CONFIG.logoUrl}" alt="شعار جامعة البيان" onerror="this.style.display='none';this.parentElement.textContent='ب'" />
            </span>
            <span class="logo-text">${BRAND_CONFIG.universityNameAr}<small>${BRAND_CONFIG.universityNameEn}</small></span>
          </div>
          <p>المكتبة الرقمية لجامعة البيان — تأسست عام ١٩٩١، ${BRAND_CONFIG.location}. بوابة معرفية شاملة لطلاب البكالوريوس والدراسات العليا وأعضاء هيئة التدريس.</p>
        </div>
        <div>
          <h5>الكليات</h5>
          <ul>
            <li><a href="#/search" onclick="event.preventDefault();navigate('search',{college:'medical'})">العلوم الطبية</a></li>
            <li><a href="#/search" onclick="event.preventDefault();navigate('search',{college:'engineering'})">العلوم الهندسية</a></li>
            <li><a href="#/search" onclick="event.preventDefault();navigate('search',{college:'cs'})">علوم الحاسوب</a></li>
            <li><a href="#/search" onclick="event.preventDefault();navigate('search',{college:'admin'})">العلوم الإدارية</a></li>
            <li><a href="#/search" onclick="event.preventDefault();navigate('search',{college:'humanities'})">الإنسانيات</a></li>
            <li><a href="#/search" onclick="event.preventDefault();navigate('search',{college:'diplomas'})">الدبلومات المهنية</a></li>
          </ul>
        </div>
        <div>
          <h5>خدمات</h5>
          <ul>
            <li><a href="#/search" onclick="event.preventDefault();navigate('search')">الفهرس الموحد</a></li>
            <li><a href="#/shelves" onclick="event.preventDefault();navigate('shelves')">الرفوف الافتراضية</a></li>
            <li><a href="#/events" onclick="event.preventDefault();navigate('events')">فعاليات المكتبة</a></li>
            <li><a href="#/support" onclick="event.preventDefault();navigate('support')">الأسئلة الشائعة</a></li>
          </ul>
        </div>
        <div>
          <h5>تواصل</h5>
          <ul>
            <li style="display:flex;gap:8px;align-items:center;color:var(--text-muted);font-size:13px">${icon('mapPin', 14)} الخرطوم بحري</li>
            <li><a href="mailto:${BRAND_CONFIG.contactEmail}" style="display:flex;gap:8px;align-items:center;color:var(--text-muted);font-size:13px">${icon('mail', 14)} ${BRAND_CONFIG.contactEmail}</a></li>
            <li><a href="tel:+249185333444" style="display:flex;gap:8px;align-items:center;color:var(--text-muted);font-size:13px">${icon('phone', 14)} ${BRAND_CONFIG.contactPhone}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} ${BRAND_CONFIG.universityNameAr} — جميع الحقوق محفوظة</span>
        <span style="display:flex;gap:16px">
          <a href="#/support" onclick="event.preventDefault();openPolicyModal('سياسة الخصوصية')">سياسة الخصوصية</a>
          <a href="#/support" onclick="event.preventDefault();openPolicyModal('شروط الاستخدام')">شروط الاستخدام</a>
        </span>
      </div>
    </div>
  </footer>`;
}

/* ============ HOME PAGE ============ */
function homeHTML() {
  const recent = ITEMS.slice(0, 8);
  const canInstall = window.BayanPWA ? BayanPWA.canInstall() : false;
  return `
  <div class="container">
    <section class="hero" style="padding-top:28px">
      <div class="hero-card">
        <div class="hero-copy">
          <span class="hero-eyebrow">${icon('sparkles', 14)} بوابة معرفية رقمية — جامعة البيان</span>
          <h1>مكتبتك الرقمية..<br><span>معرفة بلا حدود</span></h1>
          <p>آلاف المصادر الرقمية في العلوم الطبية والهندسية والإدارية والإنسانية — بجودة أكاديمية ووصول فوري، لطلاب البكالوريوس والدراسات العليا والهيئة التدريسية.</p>
          <form class="hero-search" onsubmit="event.preventDefault();doSearch(this.q.value)">
            ${icon('search', 20)}
            <input name="q" type="search" placeholder="ابحث عن مادة، مؤلف، أو تخصص..." aria-label="بحث">
            <button class="btn btn-primary" type="submit">بحث</button>
          </form>
        </div>
        <div class="hero-side">
          <div class="hero-stat">${icon('library', 28)}<div><b>${ITEMS.length}+</b><span>مادة رقمية</span></div></div>
          <div class="hero-stat">${icon('layers', 28)}<div><b>6</b><span>كليات · 8 فصول دراسية</span></div></div>
          <div class="hero-stat">${icon('users', 28)}<div><b>1,240</b><span>مستخدم نشط</span></div></div>
        </div>
      </div>

      ${canInstall ? `
      <div class="pwa-banner">
        <div class="pwa-banner-info">
          ${icon('smartphone', 18)}
          <span>ثبّت تطبيق <b>المكتبة الرقمية</b> على جهازك للوصول السريع والعمل دون اتصال.</span>
        </div>
        <button class="btn btn-primary btn-sm" onclick="triggerPwaInstall()">تثبيت التطبيق</button>
      </div>` : ''}

      <div class="chips" id="quick-chips">
        <button class="chip active" onclick="filterCollege('')">الكل</button>
        ${Object.entries(COLLEGES).map(([k, c]) => `<button class="chip" onclick="filterCollege('${k}')">${c.short}</button>`).join('')}
        ${SEMESTERS.slice(0, 4).map((s) => `<button class="chip" onclick="navigate('search',{semester:'${s.id}'})">${s.label}</button>`).join('')}
      </div>
    </section>

    <section class="section" style="padding-top:24px">
      <div class="stats">
        <div class="stat-card"><div class="stat-icon">${icon('library', 20)}</div><b>${ITEMS.length}</b><span>مادة رقمية</span></div>
        <div class="stat-card"><div class="stat-icon">${icon('download', 20)}</div><b>${fmtNum(ITEMS.reduce((a, b) => a + b.downloads, 0))}</b><span>عملية تحميل</span></div>
        <div class="stat-card"><div class="stat-icon">${icon('users', 20)}</div><b>1,240</b><span>مستخدم نشط</span></div>
        <div class="stat-card"><div class="stat-icon">${icon('calendar', 20)}</div><b>${EVENTS.length}</b><span>فعاليات قادمة</span></div>
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="section-head">
        <div><h2 class="section-title">مختارات المكتبة</h2><p class="section-sub">مواد مميزة أضافها فريق المكتبة هذا الأسبوع</p></div>
        <a href="#/search" class="section-link" onclick="event.preventDefault();navigate('search')">عرض الكل ${icon('arrowLeft', 16)}</a>
      </div>
      <div class="bento">
        <div class="bento-main reveal">
          <div class="cover" style="${coverStyle(ITEMS[0])}">
            <div class="cover-inner">
              <div style="font-size:11px;opacity:.8;letter-spacing:.2em;text-transform:uppercase;margin-bottom:8px">Featured · PDF</div>
              <h3>${escHtml(ITEMS[0].title)}</h3>
              <p>${escHtml(ITEMS[0].author)}</p>
            </div>
          </div>
          <div class="body">
            <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap">
              <span class="type-pill" style="background:var(--primary-soft);color:var(--primary);border-color:var(--primary-soft)">${icon('fileText', 11)} PDF</span>
              <span class="semester-pill">${semesterLabel(ITEMS[0].semester)}</span>
              <span class="type-pill" style="background:var(--surface-2);color:var(--text-muted);border-color:var(--border)">${ITEMS[0].pages} صفحة</span>
            </div>
            <h3>${escHtml(ITEMS[0].title)}</h3>
            <p>${escHtml(ITEMS[0].desc)}</p>
            <button class="btn btn-primary btn-sm" onclick="navigate('detail','${ITEMS[0].id}')">تصفح المادة ${icon('arrowLeft', 14)}</button>
          </div>
        </div>
        ${ITEMS.slice(1, 3).map((it) => `
        <div class="bento-small reveal" onclick="navigate('detail','${it.id}')" style="cursor:pointer">
          <div class="cover" style="${coverStyle(it)}">${icon(typeIcon(it.type), 36)}</div>
          <div class="body">
            <h4>${escHtml(it.title)}</h4>
            <p>${escHtml(it.author)}</p>
            <div class="meta-line">
              <span style="display:flex;gap:4px;align-items:center">${icon(typeIcon(it.type), 12)} ${typeLabel(it.type)}</span>
              <span>${semesterLabel(it.semester)}</span>
            </div>
          </div>
        </div>`).join('')}
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="section-head">
        <div><h2 class="section-title">تصفح حسب الكلية</h2><p class="section-sub">اختر الكلية للوصول إلى موادها الرقمية</p></div>
      </div>
      <div class="cat-grid">
        ${Object.entries(COLLEGES).map(([k, c]) => {
          const count = ITEMS.filter((i) => i.college === k).length;
          return `<a class="cat-card reveal" href="#/search" onclick="event.preventDefault();navigate('search',{college:'${k}'})" style="--cat-tint:${c.tint}">
            <div class="cat-icon" style="background:linear-gradient(135deg,${c.color},${c.color}cc)">${icon(c.icon, 22)}</div>
            <h4>${escHtml(c.ar)}</h4>
            <span>${count} مادة رقمية</span>
          </a>`;
        }).join('')}
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="section-head">
        <div><h2 class="section-title">تصفح حسب الوسيط</h2><p class="section-sub">كل نوع له عارض مخصص</p></div>
      </div>
      <div class="type-grid">
        ${[['pdf', 'PDF', 'ملفات أكاديمية'], ['ppt', 'PowerPoint', 'عروض تقديمية'], ['word', 'Word', 'مذكرات ومستندات'], ['excel', 'Excel', 'جداول وبيانات'], ['video', 'فيديو', 'محاضرات مرئية'], ['audio', 'صوت', 'دروس مسموعة'], ['text', 'نص', 'محتوى مقروء']].map(([t, l, d]) => {
          const count = ITEMS.filter((i) => i.type === t).length;
          return `<a class="type-card reveal" href="#/search" onclick="event.preventDefault();navigate('search',{type:'${t}'})">
            <div class="type-icon" style="background:${typeColor(t)}15;color:${typeColor(t)}">${icon(typeIcon(t), 22)}</div>
            <div><b>${l}</b><span>${count} مادة · ${d}</span></div>
          </a>`;
        }).join('')}
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="section-head">
        <div><h2 class="section-title">أُضيف حديثاً</h2><p class="section-sub">أحدث المواد التي أضافها فريق المكتبة</p></div>
        <a href="#/search" class="section-link" onclick="event.preventDefault();navigate('search')">الفهرس كامل ${icon('arrowLeft', 16)}</a>
      </div>
      <div class="grid-items">${recent.map(itemCardHTML).join('')}</div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="section-head">
        <div><h2 class="section-title">فعاليات المكتبة</h2><p class="section-sub">ندوات وورش عمل قادمة</p></div>
        <a href="#/events" class="section-link" onclick="event.preventDefault();navigate('events')">كل الفعاليات ${icon('arrowLeft', 16)}</a>
      </div>
      <div class="events-grid">
        ${EVENTS.map((ev) => `
          <article class="event-card reveal" style="cursor:pointer" onclick="openEventModal('${ev.id}')">
            <div class="event-img" style="background:linear-gradient(135deg,${ev.c1},${ev.c2})">
              <div style="opacity:.7">${icon('calendar', 56)}</div>
              <div class="date-chip"><b>${ev.date}</b><span>${ev.month}</span></div>
            </div>
            <div class="event-body">
              <h4>${escHtml(ev.title)}</h4>
              <p>${escHtml(ev.desc)}</p>
              <div class="event-meta">
                <span>${icon('clock', 13)} ${ev.time}</span>
                <span>${icon('mapPin', 13)} ${escHtml(ev.location)}</span>
              </div>
            </div>
          </article>`).join('')}
      </div>
    </section>
  </div>`;
}

function itemCardHTML(it) {
  const isFav = state.favorites.includes(it.id);
  return `
  <article class="item-card reveal" onclick="navigate('detail','${it.id}')">
    <div class="item-cover" style="${coverStyle(it)}">
      <div class="cover-spine"></div>
      <div class="cover-top">
        <span class="type-pill">${icon(typeIcon(it.type), 11)} ${typeLabel(it.type)}</span>
        <button onclick="event.stopPropagation();toggleFav('${it.id}')" class="icon-btn" style="width:30px;height:30px;color:#fff;background:rgba(255,255,255,.18);border-radius:50%" aria-label="مفضلة">
          ${icon(isFav ? 'heartFill' : 'heart', 14)}
        </button>
      </div>
      <div>
        <div class="cover-title">${escHtml(it.title)}</div>
        <div class="cover-author">${escHtml(it.author)}</div>
      </div>
    </div>
    <div class="item-body">
      <h4>${escHtml(it.title)}</h4>
      <div class="item-meta">
        <span>${DEPARTMENTS[it.dept]?.ar || ''}</span>
        <span class="dot"></span>
        <span>${semesterLabel(it.semester)}</span>
      </div>
    </div>
    <div class="item-foot">
      <span class="download-mini">${icon('download', 12)} ${fmtNum(it.downloads)}</span>
      <span style="color:var(--gold-deep);display:flex;align-items:center;gap:3px;font-weight:600">${icon('sparkles', 11)} ${it.rating}</span>
    </div>
  </article>`;
}

function toggleFav(id) {
  const i = state.favorites.indexOf(id);
  if (i >= 0) {
    state.favorites.splice(i, 1);
    showToast('تمت الإزالة من المفضلة');
  } else {
    state.favorites.push(id);
    if (window.BayanSound) BayanSound.play('success');
    showToast('تمت الإضافة إلى المفضلة');
  }
  saveFavs();
  render();
}

/* ============ SEARCH PAGE (WITH SEMESTER FILTER) ============ */
function searchHTML() {
  const f = state.searchFilters;
  const results = ITEMS.filter((it) => {
    if (f.q && !`${it.title} ${it.author} ${it.desc}`.toLowerCase().includes(f.q.toLowerCase())) return false;
    if (f.college && it.college !== f.college) return false;
    if (f.semester && String(it.semester) !== String(f.semester)) return false;
    if (f.type && it.type !== f.type) return false;
    if (f.year && String(it.year) !== String(f.year)) return false;
    return true;
  });
  const years = [...new Set(ITEMS.map((i) => i.year))].sort((a, b) => b - a);

  return `
  <div class="container" style="padding-top:32px">
    <div class="search-layout">
      <aside class="filters">
        <h4 style="display:flex;align-items:center;gap:8px">${icon('sliders', 16)} الفلاتر</h4>

        <div class="filter-group">
          <div class="filter-label">الكلية</div>
          <label class="filter-option"><input type="radio" name="college" value="" ${!f.college ? 'checked' : ''} onchange="setFilter('college','')"><span>كل الكليات</span></label>
          ${Object.entries(COLLEGES).map(([k, c]) => `<label class="filter-option"><input type="radio" name="college" value="${k}" ${f.college === k ? 'checked' : ''} onchange="setFilter('college','${k}')"><span>${escHtml(c.ar)}</span><span class="count">${ITEMS.filter((i) => i.college === k).length}</span></label>`).join('')}
        </div>

        <div class="filter-group">
          <div class="filter-label">الفصل الدراسي (السمستر)</div>
          <div class="semester-grid">
            <button type="button" class="semester-btn ${!f.semester ? 'active' : ''}" style="grid-column:1/-1" onclick="setFilter('semester','')">جميع الفصول (${ITEMS.length})</button>
            ${SEMESTERS.map((s) => {
              const count = ITEMS.filter((i) => String(i.semester) === s.id && (!f.college || i.college === f.college)).length;
              return `<button type="button" class="semester-btn ${String(f.semester) === s.id ? 'active' : ''}" onclick="setFilter('semester','${s.id}')">${s.label} (${count})</button>`;
            }).join('')}
          </div>
        </div>

        <div class="filter-group">
          <div class="filter-label">نوع الوسيط</div>
          <label class="filter-option"><input type="radio" name="type" value="" ${!f.type ? 'checked' : ''} onchange="setFilter('type','')"><span>الكل</span></label>
          ${[['pdf', 'PDF'], ['ppt', 'PowerPoint'], ['word', 'Word'], ['excel', 'Excel'], ['video', 'فيديو'], ['audio', 'صوت'], ['text', 'نص']].map(([t, l]) => `<label class="filter-option"><input type="radio" name="type" value="${t}" ${f.type === t ? 'checked' : ''} onchange="setFilter('type','${t}')"><span>${l}</span><span class="count">${ITEMS.filter((i) => i.type === t).length}</span></label>`).join('')}
        </div>

        <div class="filter-group">
          <div class="filter-label">السنة</div>
          <label class="filter-option"><input type="radio" name="year" value="" ${!f.year ? 'checked' : ''} onchange="setFilter('year','')"><span>الكل</span></label>
          ${years.map((y) => `<label class="filter-option"><input type="radio" name="year" value="${y}" ${String(f.year) === String(y) ? 'checked' : ''} onchange="setFilter('year','${y}')"><span>${y}</span></label>`).join('')}
        </div>

        <button class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" onclick="resetFilters()">مسح الفلاتر</button>
      </aside>

      <div>
        <div class="search-top">
          <div class="search-bar-lg">
            ${icon('search', 18)}
            <input type="search" placeholder="ابحث في الفهرس..." value="${escHtml(f.q)}" oninput="setFilter('q',this.value,true)" aria-label="بحث">
          </div>
        </div>
        <div class="results-bar">
          <p class="results-count">تم العثور على <b>${results.length}</b> نتيجة ${f.q ? 'لـ "' + escHtml(f.q) + '"' : ''}</p>
          <div class="active-filter-pills">
            ${f.college ? `<span class="active-pill">${escHtml(COLLEGES[f.college]?.ar || '')} <button onclick="setFilter('college','')" aria-label="إزالة">${icon('x', 12)}</button></span>` : ''}
            ${f.semester ? `<span class="active-pill">${semesterLabel(f.semester)} <button onclick="setFilter('semester','')" aria-label="إزالة">${icon('x', 12)}</button></span>` : ''}
            ${f.type ? `<span class="active-pill">${typeLabel(f.type)} <button onclick="setFilter('type','')" aria-label="إزالة">${icon('x', 12)}</button></span>` : ''}
            ${f.year ? `<span class="active-pill">${f.year} <button onclick="setFilter('year','')" aria-label="إزالة">${icon('x', 12)}</button></span>` : ''}
          </div>
        </div>
        ${results.length === 0 ? emptyStateHTML() : `<div class="list-results">${results.map(resultRowHTML).join('')}</div>`}
      </div>
    </div>
  </div>`;
}

function resultRowHTML(it) {
  return `
  <div class="result-row reveal" onclick="navigate('detail','${it.id}')">
    <div class="rcover" style="${coverStyle(it)}">${icon(typeIcon(it.type), 28)}</div>
    <div class="rinfo">
      <h4>${escHtml(it.title)}</h4>
      <div class="rmeta">
        <span>${escHtml(it.author)}</span>
        <span>·</span>
        <span>${escHtml(DEPARTMENTS[it.dept]?.ar || '')}</span>
        <span>·</span>
        <span>${semesterLabel(it.semester)}</span>
        <span>·</span>
        <span>${it.year}</span>
      </div>
      <div class="rdesc">${escHtml(it.desc)}</div>
    </div>
    <div class="ractions">
      <span class="type-pill" style="background:${typeColor(it.type)}15;color:${typeColor(it.type)};border-color:${typeColor(it.type)}30">${icon(typeIcon(it.type), 11)} ${typeLabel(it.type)}</span>
      <span style="font-size:11px;color:var(--text-soft);display:flex;gap:4px;align-items:center">${icon('download', 12)} ${fmtNum(it.downloads)}</span>
    </div>
  </div>`;
}

function emptyStateHTML() {
  return `<div class="state">
    <div class="state-icon">${icon('inbox', 32)}</div>
    <h3>لا توجد نتائج مطابقة</h3>
    <p>جرّب تعديل كلمات البحث أو تغيير الفصل الدراسي أو إعادة ضبط الفلاتر للعثور على المواد التي تبحث عنها.</p>
    <button class="btn btn-primary btn-sm" onclick="resetFilters()">إعادة ضبط الفلاتر</button>
  </div>`;
}

function setFilter(key, val, debounce) {
  state.searchFilters[key] = val;
  if (debounce) {
    clearTimeout(state._deb);
    state._deb = setTimeout(() => render(), 180);
  } else {
    render();
  }
}

function resetFilters() {
  state.searchFilters = { q: '', college: '', semester: '', type: '', year: '' };
  render();
}

function doSearch(q) {
  state.searchFilters = { q: q || '', college: '', semester: '', type: '', year: '' };
  navigate('search');
}

function filterCollege(c) {
  state.searchFilters = { q: '', college: c || '', semester: '', type: '', year: '' };
  navigate('search');
}

/* ============ DETAIL PAGE ============ */
function detailHTML(id) {
  const it = ITEMS.find((i) => i.id === id);
  if (!it) {
    return `<div class="container"><div class="state"><div class="state-icon">${icon('alert', 32)}</div><h3>لم يتم العثور على المادة</h3><p>الرابط غير صالح.</p><a class="btn btn-primary btn-sm" href="#/home" onclick="event.preventDefault();navigate('home')">العودة للرئيسية</a></div></div>`;
  }
  const isFav = state.favorites.includes(it.id);
  const related = ITEMS.filter((i) => i.id !== it.id && (i.college === it.college || i.semester === it.semester)).slice(0, 4);

  return `
  <div class="container" style="padding-top:24px">
    <button class="btn btn-ghost btn-sm" onclick="navigate('search')">${icon('arrowRight', 14)} العودة للفهرس</button>
    <div class="detail-hero">
      <div>
        <div class="detail-cover" style="${coverStyle(it)}">
          <div style="position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center">
            <span class="type-pill" style="background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.3)">${icon(typeIcon(it.type), 12)} ${typeLabel(it.type)}</span>
            <span class="type-pill" style="background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.3)">${semesterLabel(it.semester)}</span>
          </div>
          <div style="position:relative;z-index:1">
            <div style="font-family:var(--font-display);font-size:11px;opacity:.75;letter-spacing:.2em;text-transform:uppercase;margin-bottom:8px">Bayan University Library</div>
            <div style="font-size:20px;font-weight:700;line-height:1.25;margin-bottom:6px">${escHtml(it.title)}</div>
            <div style="font-size:12px;opacity:.85">${escHtml(it.author)}</div>
          </div>
          <div style="position:relative;z-index:1;font-size:11px;opacity:.8">${it.year} · ${escHtml(DEPARTMENTS[it.dept]?.ar || '')}</div>
        </div>
      </div>
      <div class="detail-info">
        <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap">
          <span class="type-pill" style="background:${typeColor(it.type)}15;color:${typeColor(it.type)};border-color:${typeColor(it.type)}30">${icon(typeIcon(it.type), 12)} ${typeLabel(it.type)}</span>
          <span class="semester-pill">${semesterLabel(it.semester)}</span>
        </div>
        <h1>${escHtml(it.title)}</h1>
        <p class="author">${escHtml(it.author)} · ${escHtml(COLLEGES[it.college].ar)}</p>
        <p style="color:var(--text-muted);font-size:14px;line-height:1.8">${escHtml(it.desc)}</p>
        <div class="detail-meta-grid">
          <div><span>السنة</span><b>${it.year}</b></div>
          <div><span>${['pdf', 'text'].includes(it.type) ? 'الصفحات' : (['ppt', 'word', 'excel'].includes(it.type) ? 'الصيغة' : 'المدة')}</span><b>${['pdf', 'text'].includes(it.type) ? (it.pages || '—') : (['ppt', 'word', 'excel'].includes(it.type) ? escHtml(it.fileFormat || it.type.toUpperCase()) : (it.duration || '—'))}</b></div>
          <div><span>الحجم / الجودة</span><b>${it.size || it.quality || '—'}</b></div>
          <div><span>التحميلات</span><b>${fmtNum(it.downloads)}</b></div>
        </div>
        <div class="detail-actions">
          <button class="btn btn-primary" onclick="handleDownload('${it.id}')">${icon('download', 16)} ${it.type === 'video' ? 'حفظ للمشاهدة' : 'تحميل المادة'}</button>
          <button class="btn btn-outline" onclick="toggleFav('${it.id}')">${icon(isFav ? 'heartFill' : 'heart', 16)} ${isFav ? 'في المفضلة' : 'أضف للمفضلة'}</button>
          <button class="btn btn-ghost" onclick="openAddToShelfModal('${it.id}')">${icon('bookmark', 16)} أضف لرف</button>
          <button class="btn btn-ghost" onclick="copyText(location.href,'تم نسخ رابط المادة بنجاح')">${icon('share', 16)} مشاركة</button>
        </div>
      </div>
    </div>

    <div class="detail-tabs">
      <button class="detail-tab active" onclick="switchDetailTab(event,'preview')">معاينة</button>
      <button class="detail-tab" onclick="switchDetailTab(event,'desc')">الوصف</button>
      <button class="detail-tab" onclick="switchDetailTab(event,'toc')">الفهرس</button>
      <button class="detail-tab" onclick="switchDetailTab(event,'cite')">الاستشهاد</button>
    </div>

    <div id="detail-tab-preview">${playerHTML(it)}</div>
    <div id="detail-tab-desc" style="display:none">
      <div class="card" style="padding:28px">
        <h3 style="font-size:18px;margin-bottom:12px">عن هذه المادة</h3>
        <p style="color:var(--text-muted);line-height:1.9">${escHtml(it.desc)}</p>
        <p style="color:var(--text-muted);line-height:1.9;margin-top:12px">المادة مقدمة من قسم ${escHtml(DEPARTMENTS[it.dept]?.ar || '')} بكلية ${escHtml(COLLEGES[it.college].ar)} في جامعة البيان الخاصة — ${semesterLabel(it.semester)}.</p>
      </div>
    </div>
    <div id="detail-tab-toc" style="display:none">
      <div class="card" style="padding:28px">
        <h3 style="font-size:18px;margin-bottom:16px">فهرس المحتويات</h3>
        <ol style="padding-inline-start:22px;color:var(--text-muted);line-height:2.2">
          <li>مقدمة عامة وتأصيل المفاهيم</li>
          <li>الإطار النظري والدراسات السابقة</li>
          <li>المنهجية والأدوات التطبيقية</li>
          <li>التحليل ودراسات الحالة</li>
          <li>الخلاصة والتوصيات والمراجع</li>
        </ol>
      </div>
    </div>
    <div id="detail-tab-cite" style="display:none">
      <div class="card" style="padding:28px">
        <h3 style="font-size:18px;margin-bottom:16px">الاستشهاد المرجعي (APA)</h3>
        <div style="background:var(--surface-2);padding:20px;border-radius:var(--r-md);font-family:var(--font-en);font-size:13px;line-height:1.7;direction:ltr;text-align:left;color:var(--text)">
          ${escHtml(it.author)}. (${it.year}). <i>${escHtml(it.title)}</i>. Al-Bayan University Digital Library, Khartoum Bahri, Sudan.
        </div>
        <button class="btn btn-outline btn-sm" style="margin-top:16px" onclick="copyText('${escHtml(it.author)} (${it.year}). ${escHtml(it.title)}. Al-Bayan University.','تم نسخ الاستشهاد المرجعي')">${icon('share', 14)} نسخ الاستشهاد</button>
      </div>
    </div>

    <div class="section" style="padding-top:48px">
      <h2 class="section-title" style="margin-bottom:20px">مواد ذات صلة</h2>
      <div class="grid-items">${related.map(itemCardHTML).join('')}</div>
    </div>
  </div>`;
}

function resolveMediaUrl(it) {
  const raw = String(it.fileUrl || '').trim().replace(/[\u200B-\u200D\uFEFF]/g, '');
  if (!raw) return '';
  if (/^(https?:|blob:|data:)/i.test(raw) || raw.startsWith('./') || raw.startsWith('../') || raw.startsWith('/')) {
    return raw;
  }
  const base = (typeof MEDIA_CONFIG !== 'undefined' && MEDIA_CONFIG.baseUrl)
    ? String(MEDIA_CONFIG.baseUrl).replace(/\/+$/, '')
    : '';
  const cleanPath = raw.split('/').map((part) => encodeURIComponent(part)).join('/');
  return base ? `${base}/${cleanPath}` : `./assets/media/${cleanPath}`;
}

function buildOfficeViewerUrl(url) {
  if (!url) return '';
  try {
    const absolute = new URL(url, window.location.href).href;
    return 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(absolute);
  } catch (error) {
    return '';
  }
}

function videoMimeType(url) {
  const clean = String(url || '').split('?')[0].split('#')[0].toLowerCase();
  if (clean.endsWith('.webm')) return 'video/webm';
  if (clean.endsWith('.ogv') || clean.endsWith('.ogg')) return 'video/ogg';
  if (clean.endsWith('.m3u8')) return 'application/vnd.apple.mpegurl';
  if (clean.endsWith('.mp4') || clean.endsWith('.m4v')) return 'video/mp4';
  if (clean.endsWith('.wmv') || clean.endsWith('.avi') || clean.endsWith('.mov')) return 'application/octet-stream';
  return '';
}

document.addEventListener('error', function(event) {
  const media = event.target;
  if (media && media.matches && media.matches('video.native-video, audio.native-audio')) {
    const message = media.parentElement && media.parentElement.querySelector('.media-error');
    if (message) message.hidden = false;
  }
}, true);

function mediaMissingHTML(it) {
  return `
    <div class="media-empty" role="status">
      <div class="media-empty-icon">${icon(typeIcon(it.type), 28)}</div>
      <h4>المحاضرة غير مرفوعة بعد</h4>
      <p>سيظهر ${typeLabel(it.type)} هنا فور إضافة رابط الملف في بيانات هذه المادة.</p>
    </div>`;
}

function playerHTML(it) {
  const mediaUrl = resolveMediaUrl(it);
  if (it.type === 'pdf') {
    return `
    <div class="player-wrap">
      <div class="player-header"><h3>${icon('fileText', 16)} عارض PDF</h3><span style="font-size:12px;color:var(--text-muted)">${it.pages || '—'} صفحة · ${escHtml(it.size || 'حجم غير محدد')}</span></div>
      <div class="player-body">
        ${mediaUrl ? `
          <div class="pdf-viewer pdfjs-shell">
            <div class="pdf-toolbar">
              <span class="pdfjs-title">${escHtml(it.title).slice(0, 48)}</span>
              <div class="pdfjs-controls">
                <button type="button" onclick="pdfViewerZoom(-0.15)" aria-label="تصغير">−</button>
                <button type="button" onclick="pdfViewerZoom(0.15)" aria-label="تكبير">+</button>
                <button type="button" onclick="pdfViewerPage(-1)" aria-label="الصفحة السابقة">السابق</button>
                <span class="pdfjs-page-status">تحميل الملف...</span>
                <button type="button" onclick="pdfViewerPage(1)" aria-label="الصفحة التالية">التالي</button>
              </div>
              <div class="tools">
                <a class="media-tool-link" href="${escHtml(mediaUrl)}" target="_blank" rel="noopener noreferrer" title="فتح PDF في نافذة جديدة">${icon('eye', 14)}</a>
                <button title="تحميل" onclick="handleDownload('${it.id}')">${icon('download', 14)}</button>
              </div>
            </div>
            <div class="pdfjs-stage" data-pdf-url="${escHtml(mediaUrl)}"><div class="pdfjs-loading">جارٍ تحميل صفحات الملف...</div></div>
          </div>` : mediaMissingHTML(it)}
      </div>
    </div>`;
  }
  if (it.type === 'video') {
    return `
    <div class="player-wrap">
      <div class="player-header"><h3>${icon('video', 16)} مشغل المحاضرات المرئية</h3><span style="font-size:12px;color:var(--text-muted)">${escHtml(it.duration || 'مدة غير محددة')} · ${escHtml(it.quality || 'جودة الملف')}</span></div>
      <div class="player-body">
        ${mediaUrl ? `
          <div class="video-player video-player-live">
            <video class="native-video" controls playsinline preload="metadata" poster="${escHtml(it.poster || '')}" aria-label="${escHtml(it.title)}">
              <source src="${escHtml(mediaUrl)}" type="${videoMimeType(mediaUrl)}">
              متصفحك لا يدعم تشغيل هذا الفيديو.
            </video>
            <p class="media-error" hidden role="alert">تعذر تشغيل هذا الفيديو. قد تكون صيغته غير مدعومة أو أن الملف غير متاح. يرجى التواصل مع إدارة المكتبة.</p>
          </div>
          <div class="media-caption">يبدأ تحميل الفيديو عند فتح المشغل، ويمكنك التحكم في الجودة والسرعة من أدوات التشغيل المتاحة في المتصفح.</div>` : mediaMissingHTML(it)}
      </div>
    </div>`;
  }
  if (it.type === 'audio') {
    return `
    <div class="player-wrap">
      <div class="player-header"><h3>${icon('audio', 16)} مشغل المحاضرات الصوتية</h3><span style="font-size:12px;color:var(--text-muted)">${escHtml(it.duration || 'مدة غير محددة')} · ${escHtml(it.audioFormat || 'MP3')}</span></div>
      <div class="player-body">
        ${mediaUrl ? `
          <div class="audio-player audio-player-live">
            <div class="audio-top">
              <div class="audio-cover">${icon('audio', 26)}</div>
              <div class="audio-meta"><b>${escHtml(it.title)}</b><span>${escHtml(it.author)} · ${semesterLabel(it.semester)}</span></div>
            </div>
            <audio class="native-audio" controls preload="metadata" aria-label="${escHtml(it.title)}">
              <source src="${escHtml(mediaUrl)}" type="${/\.ogg($|\?)/i.test(mediaUrl) ? 'audio/ogg' : (/\.wav($|\?)/i.test(mediaUrl) ? 'audio/wav' : 'audio/mpeg')} ">
              متصفحك لا يدعم تشغيل هذا الملف الصوتي.
            </audio>
            <div class="audio-note">يمكنك تغيير سرعة التشغيل من قائمة إعدادات المشغل إذا كان المتصفح يدعم ذلك.</div>
          </div>` : mediaMissingHTML(it)}
      </div>
    </div>`;
  }
  if (['ppt', 'word', 'excel'].includes(it.type)) {
    const officeNames = { ppt: 'عرض PowerPoint', word: 'مستند Word', excel: 'جدول Excel' };
    const previewUrl = it.previewUrl ? resolveMediaUrl({ fileUrl: it.previewUrl }) : '';
    const officeFrameUrl = previewUrl ? '' : buildOfficeViewerUrl(mediaUrl);
    return `
    <div class="player-wrap">
      <div class="player-header"><h3>${icon(typeIcon(it.type), 16)} ${officeNames[it.type]}</h3><span style="font-size:12px;color:var(--text-muted)">${escHtml(it.fileFormat || it.type.toUpperCase())}</span></div>
      <div class="player-body">
        ${mediaUrl ? `
          <div class="office-file-card" style="padding:28px;text-align:center;background:var(--surface-2);border-radius:var(--r-md);border:1px solid var(--border)">
            <div style="width:68px;height:68px;margin:0 auto 16px;border-radius:18px;display:grid;place-items:center;background:${typeColor(it.type)}18;color:${typeColor(it.type)}">${icon(typeIcon(it.type), 34)}</div>
            <h3 style="margin-bottom:8px">${escHtml(it.title)}</h3>
            <p style="color:var(--text-muted);line-height:1.8;margin-bottom:18px">هذا الملف بصيغة ${officeNames[it.type]}. يمكنك معاينته أدناه أو فتحه في تطبيق متوافق على هاتفك أو تنزيله.</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <a class="btn btn-outline" href="${escHtml(mediaUrl)}" target="_blank" rel="noopener noreferrer">${icon('externalLink', 16)} فتح الملف</a>
              <button class="btn btn-primary" onclick="handleDownload('${it.id}')">${icon('download', 16)} تحميل الملف</button>
              ${previewUrl ? `<a class="btn btn-ghost" href="${escHtml(previewUrl)}" target="_blank" rel="noopener noreferrer">${icon('eye', 16)} معاينة PDF</a>` : ''}
            </div>
            ${previewUrl ? `<iframe src="${escHtml(previewUrl)}#toolbar=1&navpanes=0&view=FitH" title="معاينة ${escHtml(it.title)}" loading="lazy" style="width:100%;height:560px;border:1px solid var(--border);border-radius:12px;margin-top:22px;background:#fff"></iframe>` : ''}
            ${officeFrameUrl ? `<iframe src="${escHtml(officeFrameUrl)}" title="معاينة ${escHtml(it.title)}" loading="lazy" allowfullscreen style="width:100%;height:560px;border:1px solid var(--border);border-radius:12px;margin-top:22px;background:#fff"></iframe>` : ''}
          </div>` : mediaMissingHTML(it)}
      </div>
    </div>`;
  }
  return `
  <div class="player-wrap">
    <div class="player-header">
      <h3>${icon('text', 16)} عارض النص الأكاديمي</h3>
      <div style="display:flex;gap:6px;align-items:center">
        <button class="btn btn-ghost btn-sm" onclick="state.mediaState.textSize=Math.max(13,state.mediaState.textSize-1);render()">A-</button>
        <button class="btn btn-ghost btn-sm" onclick="state.mediaState.textSize=Math.min(22,state.mediaState.textSize+1);render()">A+</button>
        <button class="btn btn-outline btn-sm" onclick="copyText('${escHtml(it.title)} — ${escHtml(it.desc)}','تم نسخ النص')">نسخ</button>
      </div>
    </div>
    <div class="player-body">
      <div class="text-reader" style="font-size:${state.mediaState.textSize}px">
        <h3>${escHtml(it.title)}</h3>
        <p style="font-size:12px;color:var(--text-soft);margin-bottom:20px">${escHtml(it.author)} · ${it.year} · ${semesterLabel(it.semester)}</p>
        <p>${escHtml(it.desc)}</p>
      </div>
    </div>
  </div>`;
}

function switchDetailTab(e, tab) {
  e.currentTarget.parentElement.querySelectorAll('.detail-tab').forEach((t) => t.classList.remove('active'));
  e.currentTarget.classList.add('active');
  ['preview', 'desc', 'toc', 'cite'].forEach((t) => {
    const el = document.getElementById('detail-tab-' + t);
    if (el) el.style.display = t === tab ? 'block' : 'none';
  });
}

function handleDownload(id) {
  const item = ITEMS.find((entry) => entry.id === id);
  if (!item) return;
  const url = resolveMediaUrl(item);
  if (!url) {
    showToast('ملف هذه المادة لم يُرفع بعد');
    return;
  }
  if (!state.downloads.includes(id)) {
    state.downloads.push(id);
    saveDownloads();
  }
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const extension = (String(item.fileUrl || '').split('?')[0].split('.').pop() || ({ pdf: 'pdf', video: 'mp4', audio: 'mp3', ppt: 'pptx', word: 'docx', excel: 'xlsx' }[item.type] || 'bin')).toLowerCase();
  link.download = `${item.id}.${extension}`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  if (window.BayanSound) BayanSound.play('success');
  showToast('تم فتح ملف المادة؛ يمكنك حفظه من خيارات المتصفح');
}

/* ============ STUDENT ACCOUNT & AUTH ============ */
function accountHTML() {
  if (!state.isLoggedIn) {
    return `
    <div class="container" style="padding-top:32px">
      <div class="auth-wrap">
        <div class="card auth-card">
          <div class="auth-header">
            <div class="auth-logo">
              <img src="${BRAND_CONFIG.logoUrl}" alt="شعار جامعة البيان" onerror="this.style.display='none'" />
            </div>
            <h1 style="font-size:22px;font-weight:700;margin-bottom:4px">بوابة الطالب الأكاديمية</h1>
            <p style="font-size:13px;color:var(--text-muted)">سجّل الدخول برقمك الجامعي للوصول إلى ملفك ومقررات فصلك الدراسي</p>
          </div>
          <form onsubmit="handleStudentLogin(event)">
            <div class="form-field">
              <label for="login-id">الرقم الجامعي</label>
              <input id="login-id" name="studentId" type="text" class="form-input" value="${escHtml(DEMO_STUDENT.id)}" required>
            </div>
            <div class="form-field">
              <label for="login-pass">كلمة المرور</label>
              <input id="login-pass" name="password" type="password" class="form-input" value="bayan1991" required>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;margin-top:8px">تسجيل الدخول</button>
          </form>
        </div>
      </div>
    </div>`;
  }

  const s = state.student;
  const favs = ITEMS.filter((i) => state.favorites.includes(i.id));
  const dls = ITEMS.filter((i) => state.downloads.includes(i.id));
  const progressPct = Math.min(100, Math.round((s.completedCredits / s.totalCredits) * 100));

  return `
  <div class="container" style="padding-top:32px">
    <div class="card student-banner">
      <div class="student-avatar-lg">${escHtml(s.name.slice(0, 1))}</div>
      <div>
        <h1 style="font-size:22px;font-weight:700;margin-bottom:4px">${escHtml(s.name)}</h1>
        <p style="color:var(--text-muted);font-size:14px">${escHtml(COLLEGES[s.college]?.ar || '')} · ${escHtml(DEPARTMENTS[s.dept]?.ar || '')}</p>
        <div class="student-badges">
          <span class="student-badge">${icon('graduationCap', 13)} ${escHtml(s.id)}</span>
          <span class="student-badge">${icon('calendar', 13)} ${semesterLabel(s.semester)}</span>
          <span class="student-badge" style="color:var(--success);border-color:var(--success)">${icon('checkCircle', 13)} ${escHtml(s.status)}</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-outline btn-sm" onclick="openEditProfileModal()">${icon('edit', 14)} تعديل البيانات</button>
        <button class="btn btn-ghost btn-sm" onclick="handleStudentLogout()">${icon('logOut', 14)} خروج</button>
      </div>
    </div>

    <div class="student-stats-grid">
      <div class="student-kpi"><span>المعدل التراكمي</span><b>${escHtml(s.gpa)}</b><small>من 4.00</small></div>
      <div class="student-kpi"><span>الساعات المنجزة</span><b>${s.completedCredits} / ${s.totalCredits}</b><small>${progressPct}% من الخطة</small></div>
      <div class="student-kpi"><span>المواد المفضلة</span><b>${favs.length}</b><small>محفوظة للمراجعة</small></div>
      <div class="student-kpi"><span>التحميلات</span><b>${dls.length}</b><small>متاحة في السجل</small></div>
    </div>

    <div class="tabs">
      <button class="tab ${state.activeTab === 'overview' ? 'active' : ''}" onclick="state.activeTab='overview';render()">الملف الأكاديمي</button>
      <button class="tab ${state.activeTab === 'favorites' ? 'active' : ''}" onclick="state.activeTab='favorites';render()">المفضلة (${favs.length})</button>
      <button class="tab ${state.activeTab === 'downloads' ? 'active' : ''}" onclick="state.activeTab='downloads';render()">سجل التحميل (${dls.length})</button>
      <button class="tab ${state.activeTab === 'alerts' ? 'active' : ''}" onclick="state.activeTab='alerts';render()">التنبيهات (${state.notifications.length})</button>
    </div>

    ${state.activeTab === 'overview' ? `
      <div class="profile-details-grid">
        <div class="card" style="padding:24px">
          <h3 style="font-size:16px;font-weight:700;margin-bottom:14px">البيانات الأكاديمية</h3>
          <div class="info-row"><span>الرقم الجامعي</span><b>${escHtml(s.id)}</b></div>
          <div class="info-row"><span>البريد الجامعي</span><b>${escHtml(s.email)}</b></div>
          <div class="info-row"><span>الكلية</span><b>${escHtml(COLLEGES[s.college]?.ar || '')}</b></div>
          <div class="info-row"><span>القسم العلمي</span><b>${escHtml(DEPARTMENTS[s.dept]?.ar || '')}</b></div>
          <div class="info-row"><span>الفصل الدراسي الحالي</span><b>${semesterLabel(s.semester)}</b></div>
          <div class="info-row"><span>العام الأكاديمي</span><b>${escHtml(s.academicYear)}</b></div>
          <div class="info-row"><span>المرشد الأكاديمي</span><b>${escHtml(s.advisor)}</b></div>
        </div>
        <div class="card" style="padding:24px;display:flex;flex-direction:column;justify-content:space-between;gap:16px">
          <div>
            <h3 style="font-size:16px;font-weight:700;margin-bottom:10px">تقدم الخطة الدراسية</h3>
            <p style="font-size:13px;color:var(--text-muted);margin-bottom:16px">أنجزت ${s.completedCredits} ساعة معتمدة من أصل ${s.totalCredits} ساعة في برنامج ${escHtml(DEPARTMENTS[s.dept]?.ar || '')}.</p>
            <div style="height:10px;border-radius:999px;background:var(--surface-2);overflow:hidden;margin-bottom:8px">
              <div style="width:${progressPct}%;height:100%;background:linear-gradient(90deg,var(--primary),var(--accent));border-radius:999px"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-soft)"><span>نسبة الإنجاز</span><b>${progressPct}%</b></div>
          </div>
          <button class="btn btn-primary" onclick="navigate('search',{college:'${s.college}',semester:'${s.semester}'})">
            ${icon('book', 16)} عرض مقررات ${semesterLabel(s.semester)}
          </button>
        </div>
      </div>
    ` : ''}

    ${state.activeTab === 'favorites' ? (favs.length ? `<div class="grid-items">${favs.map(itemCardHTML).join('')}</div>` : emptyAccount('لا توجد مواد في المفضلة بعد', 'استخدم أيقونة القلب على أي مادة لإضافتها.')) : ''}
    ${state.activeTab === 'downloads' ? (dls.length ? `<div class="list-results">${dls.map(resultRowHTML).join('')}</div>` : emptyAccount('لا يوجد سجل تحميل', 'ستظهر هنا كل المواد التي حمّلتها.')) : ''}
    ${state.activeTab === 'alerts' ? `
      <div class="list-results">
        ${state.notifications.map((n) => `
          <div class="result-row" onclick="openNotification('${n.id}')">
            <div class="notif-icon" style="width:44px;height:44px">${icon(n.type || 'bell', 20)}</div>
            <div class="rinfo">
              <h4>${escHtml(n.title)}</h4>
              <div class="rdesc">${escHtml(n.body)}</div>
              <div class="rmeta"><span>${escHtml(n.time)}</span></div>
            </div>
          </div>
        `).join('')}
      </div>
    ` : ''}
  </div>`;
}

function handleStudentLogin(e) {
  e.preventDefault();
  const id = e.target.studentId.value.trim() || DEMO_STUDENT.id;
  state.student = { ...state.student, id };
  state.isLoggedIn = true;
  storageSet('bayan_logged_in', 'true');
  storageSet('bayan_student', JSON.stringify(state.student));
  if (window.BayanSound) BayanSound.play('success');
  showToast('مرحباً بك في ملفك الأكاديمي');
  render();
}

function handleStudentLogout() {
  state.isLoggedIn = false;
  storageSet('bayan_logged_in', 'false');
  showToast('تم تسجيل الخروج بنجاح');
  render();
}

function openEditProfileModal() {
  const s = state.student;
  openModal('تعديل بيانات الطالب', `
    <form onsubmit="saveStudentProfile(event)">
      <div class="form-field">
        <label>الاسم الكامل</label>
        <input name="name" class="form-input" value="${escHtml(s.name)}" required>
      </div>
      <div class="form-field">
        <label>الفصل الدراسي الحالي</label>
        <select name="semester" class="form-input">
          ${SEMESTERS.map((sem) => `<option value="${sem.id}" ${String(s.semester) === sem.id ? 'selected' : ''}>${sem.label}</option>`).join('')}
        </select>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%">حفظ التعديلات</button>
    </form>
  `);
}

function saveStudentProfile(e) {
  e.preventDefault();
  state.student.name = e.target.name.value.trim() || state.student.name;
  state.student.semester = Number(e.target.semester.value) || state.student.semester;
  storageSet('bayan_student', JSON.stringify(state.student));
  closeModal();
  if (window.BayanSound) BayanSound.play('success');
  showToast('تم تحديث ملف الطالب بنجاح');
  render();
}

function emptyAccount(t, d) {
  return `<div class="state"><div class="state-icon">${icon('inbox', 32)}</div><h3>${t}</h3><p>${d}</p><button class="btn btn-primary btn-sm" onclick="navigate('search')">تصفح الفهرس</button></div>`;
}

/* ============ SHELVES PAGE ============ */
function shelvesHTML() {
  return `
  <div class="container" style="padding-top:32px">
    <div class="section-head">
      <div><h1 class="section-title">الرفوف الافتراضية</h1><p class="section-sub">نظّم موادك في مجموعات مخصصة</p></div>
      <button class="btn btn-primary btn-sm" onclick="openNewShelfModal()">${icon('plus', 14)} رف جديد</button>
    </div>
    <div class="grid-items">
      ${state.shelves.map((s) => `
        <article class="item-card reveal" onclick="openShelfDetailModal('${s.id}')">
          <div class="item-cover" style="background:linear-gradient(135deg,${s.c1},${s.c2});aspect-ratio:16/9">
            ${icon(s.icon || 'book', 44)}
          </div>
          <div class="item-body">
            <h4 style="font-size:15px;min-height:auto">${escHtml(s.name)}</h4>
            <div class="item-meta"><span>${s.items.length} مادة محفوظة</span></div>
          </div>
        </article>`).join('')}
    </div>
  </div>`;
}

function openNewShelfModal() {
  openModal('إنشاء رف افتراضي جديد', `
    <form onsubmit="createNewShelf(event)">
      <div class="form-field">
        <label>اسم الرف</label>
        <input name="name" class="form-input" placeholder="مثال: مراجعة الامتحانات النهائية" required>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%">إنشاء الرف</button>
    </form>
  `);
}

function createNewShelf(e) {
  e.preventDefault();
  const name = e.target.name.value.trim();
  if (!name) return;
  state.shelves.unshift({ id: 'shf-' + Date.now(), name, items: [], c1: '#1E5F6E', c2: '#0A2540', icon: 'bookmark' });
  saveShelves();
  closeModal();
  if (window.BayanSound) BayanSound.play('success');
  showToast('تم إنشاء الرف الجديد');
  render();
}

function openShelfDetailModal(shelfId) {
  const sh = state.shelves.find((x) => x.id === shelfId);
  if (!sh) return;
  const list = ITEMS.filter((i) => sh.items.includes(i.id));
  openModal(sh.name, list.length ? `
    <div style="display:flex;flex-direction:column;gap:10px">
      ${list.map((it) => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border:1px solid var(--border);border-radius:12px">
          <div>
            <b style="font-size:13px;display:block">${escHtml(it.title)}</b>
            <span style="font-size:11px;color:var(--text-muted)">${escHtml(it.author)} · ${semesterLabel(it.semester)}</span>
          </div>
          <button class="btn btn-primary btn-sm" onclick="closeModal();navigate('detail','${it.id}')">فتح</button>
        </div>
      `).join('')}
    </div>
  ` : '<p style="color:var(--text-muted);font-size:13px">هذا الرف فارغ حالياً. يمكنك إضافة مواد من صفحة التفاصيل.</p>');
}

function openAddToShelfModal(itemId) {
  openModal('إضافة إلى رف افتراضي', `
    <div style="display:flex;flex-direction:column;gap:8px">
      ${state.shelves.map((sh) => {
        const exists = sh.items.includes(itemId);
        return `
        <button class="btn btn-outline" style="justify-content:space-between;width:100%" onclick="toggleItemInShelf('${sh.id}','${itemId}')">
          <span>${escHtml(sh.name)}</span>
          <span>${exists ? 'مضاف' : 'إضافة'}</span>
        </button>`;
      }).join('')}
    </div>
  `);
}

function toggleItemInShelf(shelfId, itemId) {
  const sh = state.shelves.find((x) => x.id === shelfId);
  if (!sh) return;
  const idx = sh.items.indexOf(itemId);
  if (idx >= 0) sh.items.splice(idx, 1);
  else sh.items.push(itemId);
  saveShelves();
  closeModal();
  showToast(idx >= 0 ? 'تمت الإزالة من الرف' : 'تمت الإضافة إلى الرف');
}

/* ============ EVENTS PAGE ============ */
function eventsHTML() {
  return `
  <div class="container" style="padding-top:32px">
    <div class="section-head"><div><h1 class="section-title">فعاليات المكتبة</h1><p class="section-sub">ندوات وورش عمل وأنشطة معرفية</p></div></div>
    <div class="events-grid">
      ${EVENTS.map((ev) => `
        <article class="event-card reveal">
          <div class="event-img" style="background:linear-gradient(135deg,${ev.c1},${ev.c2})">
            <div style="opacity:.7">${icon('calendar', 64)}</div>
            <div class="date-chip"><b>${ev.date}</b><span>${ev.month}</span></div>
          </div>
          <div class="event-body">
            <h4>${escHtml(ev.title)}</h4>
            <p>${escHtml(ev.desc)}</p>
            <div class="event-meta">
              <span>${icon('clock', 13)} ${ev.time}</span>
              <span>${icon('mapPin', 13)} ${escHtml(ev.location)}</span>
            </div>
            <button class="btn btn-outline btn-sm" style="margin-top:14px" onclick="openEventModal('${ev.id}')">تفاصيل الفعالية ${icon('arrowLeft', 12)}</button>
          </div>
        </article>`).join('')}
    </div>
  </div>`;
}

function openEventModal(id) {
  const ev = EVENTS.find((e) => e.id === id);
  if (!ev) return;
  const isReg = state.registeredEvents.includes(ev.id);
  openModal(ev.title, `
    <p style="font-size:14px;color:var(--text-muted);margin-bottom:16px;line-height:1.8">${escHtml(ev.desc)}</p>
    <div class="info-row"><span>التاريخ والوقت</span><b>${ev.date} ${ev.month} ${ev.year} · ${ev.time}</b></div>
    <div class="info-row"><span>المكان</span><b>${escHtml(ev.location)}</b></div>
    <div class="info-row"><span>المتحدث</span><b>${escHtml(ev.speaker)}</b></div>
    <div class="info-row"><span>المقاعد المتاحة</span><b>${ev.seats} مقعد</b></div>
    <button class="btn ${isReg ? 'btn-outline' : 'btn-primary'}" style="width:100%;margin-top:18px" onclick="toggleEventRegister('${ev.id}')">
      ${isReg ? 'إلغاء التسجيل' : 'تأكيد تسجيل الحضور'}
    </button>
  `);
}

function toggleEventRegister(id) {
  const idx = state.registeredEvents.indexOf(id);
  if (idx >= 0) state.registeredEvents.splice(idx, 1);
  else state.registeredEvents.push(id);
  storageSet('bayan_events', JSON.stringify(state.registeredEvents));
  closeModal();
  if (window.BayanSound) BayanSound.play('success');
  showToast(idx >= 0 ? 'تم إلغاء التسجيل في الفعالية' : 'تم تسجيل حضورك بنجاح');
}

/* ============ SUPPORT PAGE ============ */
function supportHTML() {
  const faqs = [
    ['كيف أبحث عن مادة حسب الفصل الدراسي؟', 'انتقل إلى صفحة الفهرس، ثم اختر الفصل الدراسي (من الفصل الأول إلى الفصل الثامن) من القائمة الجانبية لتصفية المقررات فوراً.'],
    ['هل يمكنني تحميل المواد؟', 'نعم، معظم المواد متاحة للتحميل المباشر. اضغط زر "تحميل المادة" في صفحة التفاصيل وستُحفظ في سجل التحميل داخل ملف الطالب.'],
    ['ما أنواع الوسائط المتاحة في المكتبة؟', 'المكتبة تدعم أربعة أنواع: PDF (كتب ومراجع)، فيديو (محاضرات)، صوت (دروس مسموعة)، ونصوص رقمية.'],
    ['كيف أضيف مادة إلى المفضلة أو الرفوف؟', 'اضغط أيقونة القلب على غلاف المادة لإضافتها للمفضلة، أو استخدم زر "أضف لرف" من صفحة التفاصيل.'],
    ['كيف أتواصل مع أمين المكتبة؟', `يمكنك التواصل عبر البريد ${BRAND_CONFIG.contactEmail} أو الاتصال على ${BRAND_CONFIG.contactPhone} خلال ساعات العمل.`]
  ];
  return `
  <div class="container" style="padding-top:32px;max-width:900px">
    <div class="section-head"><div><h1 class="section-title">الدعم والأسئلة الشائعة</h1><p class="section-sub">إجابات سريعة لأكثر الأسئلة تكراراً</p></div></div>
    <div style="display:flex;flex-direction:column;gap:10px">
      ${faqs.map(([q, a]) => `
        <details class="card" style="padding:20px 22px">
          <summary style="font-size:15px;font-weight:600;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px">
            <span>${escHtml(q)}</span>
            <span style="color:var(--text-muted)">${icon('chevronLeft', 16)}</span>
          </summary>
          <p style="margin-top:12px;color:var(--text-muted);font-size:14px;line-height:1.8">${escHtml(a)}</p>
        </details>`).join('')}
    </div>
    <div class="card" style="padding:28px;margin-top:28px;background:linear-gradient(135deg,#0A2540,#143A63);color:#F0EDE6;border:none">
      <h3 style="font-size:18px;margin-bottom:8px">لم تجد إجابتك؟</h3>
      <p style="font-size:14px;opacity:.85;margin-bottom:16px">فريق المكتبة متاح من الأحد إلى الخميس، 8 صباحاً - 4 مساءً.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-gold btn-sm" onclick="openContactModal()">${icon('mail', 14)} أرسل رسالة</button>
        <a class="btn btn-outline btn-sm" style="border-color:rgba(255,255,255,.35);color:#fff" href="tel:+249185333444" onclick="copyText('${BRAND_CONFIG.contactPhone}','تم نسخ رقم المكتبة: ${BRAND_CONFIG.contactPhone}')">${icon('phone', 14)} اتصل بنا</a>
      </div>
    </div>
  </div>`;
}

function openContactModal() {
  openModal('مراسلة إدارة المكتبة', `
    <form onsubmit="event.preventDefault();closeModal();if(window.BayanSound)BayanSound.play('success');showToast('تم إرسال رسالتك إلى فريق المكتبة بنجاح')">
      <div class="form-field"><label>الموضوع</label><input class="form-input" placeholder="استفسار عن مرجع أو محاضرة" required></div>
      <div class="form-field"><label>الرسالة</label><textarea class="form-input" rows="4" placeholder="اكتب تفاصيل استفسارك..." required></textarea></div>
      <button type="submit" class="btn btn-primary" style="width:100%">إرسال الرسالة</button>
    </form>
  `);
}

function openPolicyModal(title) {
  openModal(title, `<p style="font-size:14px;color:var(--text-muted);line-height:1.8">تُقدَّم جميع المصادر الرقمية في مكتبة جامعة البيان الخاصة لأغراض البحث العلمي والدراسة الأكاديمية فقط. يلتزم المستخدمون باحترام حقوق الملكية الفكرية وعدم إعادة النشر التجاري.</p>`);
}

function triggerPwaInstall() {
  if (!window.BayanPWA) return;
  BayanPWA.install().then((res) => {
    if (res.status === 'accepted') showToast('تم تثبيت التطبيق بنجاح');
    else showToast('يمكنك التثبيت من قائمة المتصفح (إضافة إلى الشاشة الرئيسية)');
  });
}

/* ============ ANIMATION & ROUTER ============ */
function animateView() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || typeof gsap === 'undefined') return;
  try {
    gsap.from('.reveal', {
      y: 16,
      opacity: 0,
      duration: 0.45,
      stagger: 0.04,
      ease: 'power2.out',
      clearProps: 'transform,opacity'
    });
  } catch (e) {}
}

function render() {
  const app = document.getElementById('app');
  if (!app) return;
  let page = '';
  switch (state.route) {
    case 'home': page = homeHTML(); break;
    case 'search': page = searchHTML(); break;
    case 'detail': page = detailHTML(state.detailId); break;
    case 'account': page = accountHTML(); break;
    case 'shelves': page = shelvesHTML(); break;
    case 'events': page = eventsHTML(); break;
    case 'support': page = supportHTML(); break;
    default: page = homeHTML();
  }
  app.innerHTML = headerHTML() + `<main style="min-height:calc(100vh - 68px)">${page}</main>` + footerHTML();
  animateView();
}

function navigate(route, opts = {}) {
  state.route = route;
  state.notifOpen = false;
  if (route === 'detail') {
    state.detailId = opts;
    state.mediaState = { pdfZoom: 1, pdfPage: 1, textSize: 15, isPlaying: false, progress: 35, speed: '1' };
  }
  if (route === 'search') {
    state.searchFilters = {
      q: opts.q || '',
      college: opts.college || '',
      semester: opts.semester || '',
      type: opts.type || '',
      year: opts.year || ''
    };
  }
  const hash = route === 'detail' ? `#/detail/${opts}` : `#/${route}`;
  try {
    if (location.hash !== hash) history.pushState(null, '', hash);
  } catch (e) {}
  render();
  try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) {}
}

function handleHash() {
  const h = (location.hash || '').replace(/^#\/?/, '') || 'home';
  const [route, param] = h.split('/');
  if (route === 'detail' && param) {
    state.route = 'detail';
    state.detailId = param;
  } else {
    state.route = ['home', 'search', 'account', 'shelves', 'events', 'support'].includes(route) ? route : 'home';
  }
  render();
}

/* Global click sound + close notifications popover on outside click */
document.addEventListener('click', (e) => {
  if (e.target.closest('button, a, .item-card, .result-row, summary')) {
    if (window.BayanSound) BayanSound.play('click');
  }
  if (state.notifOpen && !e.target.closest('.header-actions')) {
    state.notifOpen = false;
    render();
  }
});

window.addEventListener('hashchange', handleHash);
window.addEventListener('popstate', handleHash);
window.onPwaStateChange = () => render();

/* INIT */
if (window.BayanPWA) BayanPWA.init();
handleHash();


/* PDF.js in-page viewer for mobile browsers */
(function () {
  const pdfState = { doc: null, page: 1, scale: 1, busy: false, root: null };
  function activeRoot() {
    const roots = document.querySelectorAll('.pdfjs-shell');
    return roots.length ? roots[roots.length - 1] : null;
  }
  function pdfSources(url) {
    let parsed;
    try {
      parsed = new URL(url, window.location.href);
    } catch (error) {
      return [url];
    }
    if (!/^https?:$/.test(parsed.protocol) || parsed.origin === window.location.origin) return [url];
    return ['/api/media?url=' + encodeURIComponent(parsed.href), url];
  }
  async function loadPdfViewer(root) {
    const stage = root.querySelector('.pdfjs-stage');
    if (!stage || stage.dataset.loaded === '1') return;
    stage.dataset.loaded = '1';
    if (!window.pdfjsLib) {
      stage.innerHTML = '<div class="pdfjs-error">تعذر تحميل عارض PDF. تحقق من اتصال الإنترنت ثم أعد فتح المادة.</div>';
      return;
    }
    try {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      let loadError = null;
      for (const source of pdfSources(stage.dataset.pdfUrl)) {
        try {
          pdfState.doc = await window.pdfjsLib.getDocument({ url: source }).promise;
          loadError = null;
          break;
        } catch (error) {
          loadError = error;
        }
      }
      if (loadError) throw loadError;
      pdfState.root = root;
      pdfState.page = 1;
      pdfState.scale = 1;
      await drawPdfPage();
    } catch (error) {
      stage.innerHTML = '<div class="pdfjs-error">تعذر عرض الملف داخل المكتبة. يمكنك فتحه من زر فتح PDF بالأعلى. تحقق من إعدادات CORS في R2.</div>';
      console.error('PDF.js viewer error:', error);
    }
  }
  async function drawPdfPage() {
    const root = pdfState.root || activeRoot();
    if (!root || !pdfState.doc || pdfState.busy) return;
    pdfState.busy = true;
    const stage = root.querySelector('.pdfjs-stage');
    const status = root.querySelector('.pdfjs-page-status');
    try {
      const page = await pdfState.doc.getPage(pdfState.page);
      const available = Math.max(260, stage.clientWidth - 24);
      const base = page.getViewport({ scale: 1 });
      const fit = available / base.width;
      const viewport = page.getViewport({ scale: fit * pdfState.scale });
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.floor(viewport.width * ratio);
      canvas.height = Math.floor(viewport.height * ratio);
      canvas.style.width = Math.floor(viewport.width) + 'px';
      canvas.style.height = Math.floor(viewport.height) + 'px';
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      stage.replaceChildren(canvas);
      await page.render({ canvasContext: context, viewport }).promise;
      if (status) status.textContent = pdfState.page + ' / ' + pdfState.doc.numPages;
    } catch (error) {
      stage.innerHTML = '<div class="pdfjs-error">حدث خطأ أثناء رسم الصفحة. جرّب إعادة فتح المادة.</div>';
      console.error(error);
    } finally { pdfState.busy = false; }
  }
  window.pdfViewerPage = function (delta) {
    if (!pdfState.doc || pdfState.busy) return;
    pdfState.page = Math.max(1, Math.min(pdfState.doc.numPages, pdfState.page + delta));
    drawPdfPage();
  };
  window.pdfViewerZoom = function (delta) {
    if (!pdfState.doc || pdfState.busy) return;
    pdfState.scale = Math.max(0.6, Math.min(2.4, pdfState.scale + delta));
    drawPdfPage();
  };
  const observer = new MutationObserver(() => {
    const root = activeRoot();
    if (root) loadPdfViewer(root);
  });
  if (document.body) observer.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => {
    const root = activeRoot();
    if (root) loadPdfViewer(root);
  });
})();
