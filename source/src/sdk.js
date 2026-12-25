// YouTube Playables SDK wrapper with localStorage fallback (runs standalone).
const yt = (typeof window !== 'undefined' && typeof window.ytgame !== 'undefined') ? window.ytgame : null;
const inYT = !!(yt && yt.IN_PLAYABLES_ENV);
const LS_KEY = 'hssc_shraap_save_v1';
let firstFrameSent = false, readySent = false;

export const SDK = {
  inYT,
  firstFrameReady() {
    if (firstFrameSent) return; firstFrameSent = true;
    try { yt && yt.game.firstFrameReady(); } catch (e) { /* ignore */ }
  },
  gameReady() {
    if (readySent) return;
    if (!firstFrameSent) this.firstFrameReady();
    readySent = true;
    try { yt && yt.game.gameReady(); } catch (e) { /* ignore */ }
  },
  async load() {
    try {
      if (inYT) {
        const s = await yt.game.loadData();
        return s ? JSON.parse(s) : null;
      }
      const s = window.localStorage.getItem(LS_KEY);
      return s ? JSON.parse(s) : null;
    } catch (e) { return null; }
  },
  async save(obj) {
    const str = JSON.stringify(obj);
    try {
      if (inYT) { await yt.game.saveData(str); return; }
      window.localStorage.setItem(LS_KEY, str);
    } catch (e) { this.warn(); }
  },
  audioEnabled() {
    try { if (yt) return yt.system.isAudioEnabled(); } catch (e) { /* ignore */ }
    return true;
  },
  onAudioChange(cb) { try { yt && yt.system.onAudioEnabledChange(cb); } catch (e) { /* ignore */ } },
  onPause(cb) { try { yt && yt.system.onPause(cb); } catch (e) { /* ignore */ } },
  onResume(cb) { try { yt && yt.system.onResume(cb); } catch (e) { /* ignore */ } },
  sendScore(v) { try { if (inYT) yt.engagement.sendScore({ value: Math.floor(v) }).catch(() => {}); } catch (e) { /* ignore */ } },
  error() { try { inYT && yt.health.logError(); } catch (e) { /* ignore */ } },
  warn() { try { inYT && yt.health.logWarning(); } catch (e) { /* ignore */ } }
};
