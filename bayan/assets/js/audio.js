/* ============================================================
   WEB AUDIO API CLICK & FEEDBACK SYNTHESIZER
   ============================================================ */
(function (global) {
  let ctx = null;
  let muted = false;

  try {
    muted = localStorage.getItem('bayan_sound_muted') === 'true';
  } catch (e) {
    muted = false;
  }

  function getContext() {
    if (ctx) return ctx;
    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
    } catch (e) {
      return null;
    }
    return ctx;
  }

  function playTone(freq, duration, type, volume, endFreq) {
    if (muted) return;
    const audioCtx = getContext();
    if (!audioCtx) return;
    try {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      }
      gain.gain.setValueAtTime(volume || 0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {
      // Ignore audio autoplay restrictions silently
    }
  }

  const BayanSound = {
    isMuted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      try {
        localStorage.setItem('bayan_sound_muted', String(muted));
      } catch (e) {}
      if (!muted) {
        this.play('toggle');
      }
      return muted;
    },
    play(kind) {
      switch (kind) {
        case 'click':
          playTone(540, 0.045, 'sine', 0.035, 320);
          break;
        case 'toggle':
          playTone(620, 0.06, 'triangle', 0.04, 840);
          break;
        case 'notify':
          playTone(740, 0.09, 'sine', 0.045, 980);
          setTimeout(() => playTone(980, 0.11, 'sine', 0.035, 1170), 75);
          break;
        case 'success':
          playTone(523.25, 0.08, 'sine', 0.04, 659.25);
          setTimeout(() => playTone(783.99, 0.12, 'sine', 0.04, 1046.5), 70);
          break;
        default:
          playTone(480, 0.04, 'sine', 0.03);
      }
    }
  };

  global.BayanSound = BayanSound;
})(window);
