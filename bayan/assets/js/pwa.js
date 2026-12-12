/* ============================================================
   PWA MANAGER — Service Worker & Install Prompt
   ============================================================ */
(function (global) {
  let deferredPrompt = null;
  let isInstalled = false;
  let isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;

  function init() {
    try {
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
        isInstalled = true;
      }
    } catch (e) {}

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      try {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      } catch (e) {}
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (typeof global.onPwaStateChange === 'function') {
        global.onPwaStateChange();
      }
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      isInstalled = true;
      if (typeof global.onPwaStateChange === 'function') {
        global.onPwaStateChange();
      }
    });

    window.addEventListener('online', () => {
      isOnline = true;
      if (typeof global.onPwaStateChange === 'function') global.onPwaStateChange();
    });
    window.addEventListener('offline', () => {
      isOnline = false;
      if (typeof global.onPwaStateChange === 'function') global.onPwaStateChange();
    });
  }

  async function install() {
    if (!deferredPrompt) {
      return { status: 'unavailable' };
    }
    try {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      deferredPrompt = null;
      return { status: choice.outcome };
    } catch (e) {
      return { status: 'error' };
    }
  }

  global.BayanPWA = {
    init,
    install,
    canInstall: () => Boolean(deferredPrompt) && !isInstalled,
    isInstalled: () => isInstalled,
    isOnline: () => isOnline
  };
})(window);
