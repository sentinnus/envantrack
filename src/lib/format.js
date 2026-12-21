export const CATEGORIES = [
  'Üretim Makinesi',
  'Araç & Ekipman',
  'Elektrik & Enerji',
  'Sağlık & Medikal',
  'Depo & Lojistik',
  'Ağ & IT',
  'Diğer'
];

export const PERIODS = [
  { id: 'haftalık', label: 'Haftalık', intervalDays: 7 },
  { id: 'aylık', label: 'Aylık', intervalDays: 30 }
];

export const STATUS_OPTIONS = [
  { id: 'aktif', label: 'Aktif' },
  { id: 'bakımda', label: 'Bakımda' },
  { id: 'arızalı', label: 'Arızalı' },
  { id: 'kullanılmıyor', label: 'Kullanılmıyor' }
];

export const MOVEMENT_LABELS = {
  giris: 'Giriş',
  cikis: 'Çıkış',
  sayim: 'Sayım',
  transfer: 'Transfer',
  bakim: 'Bakım',
  ariza: 'Arıza'
};

export const DEFAULT_CHECKLIST = [
  { id: 'gorsel', label: 'Görsel kontrol' },
  { id: 'tork', label: 'Bağlantı torku kontrolü' },
  { id: 'temizlik', label: 'Temizlik ve havalandırma' },
  { id: 'ses', label: 'Ses / titreşim dinleme' }
];

export function defaultChecklist() {
  return DEFAULT_CHECKLIST.map((item) => ({ ...item, done: false }));
}

export function periodDays(periyot) {
  const p = PERIODS.find((x) => x.id === normalizePeriod(periyot));
  return p ? p.intervalDays : 7;
}

export function periodLabel(periyot) {
  const p = PERIODS.find((x) => x.id === normalizePeriod(periyot));
  return p ? p.label : periyot;
}

export function normalizePeriod(periyot) {
  if (periyot === 'haftalik') return 'haftalık';
  if (periyot === 'aylik') return 'aylık';
  return periyot;
}

export function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function parseLocalDate(s) {
  return new Date(s.length <= 10 ? `${s}T00:00:00` : s);
}

export function nextDue(asset) {
  if (!asset?.sonBakim) return null;
  const d = parseLocalDate(asset.sonBakim);
  d.setDate(d.getDate() + periodDays(asset.periyot));
  return d;
}

export function daysFromToday(date) {
  return Math.round((date - startOfToday()) / 86400000);
}

export function maintenanceStatus(asset) {
  const due = nextDue(asset);
  if (!due) return { kind: 'yok', label: 'Tarih yok', days: null, due: null };
  const days = daysFromToday(due);
  if (days < 0) return { kind: 'gecikmiş', label: `${Math.abs(days)} gün gecikti`, days, due };
  if (days === 0) return { kind: 'yaklaşıldı', label: 'Bugün', days, due };
  if (days <= 7) return { kind: 'yaklaşıldı', label: `${days} gün içinde`, days, due };
  return { kind: 'tamam', label: `${days} gün sonra`, days, due };
}

export function isCritical(asset) {
  return asset.minStok > 0 && asset.stok <= asset.minStok;
}

export function formatDate(iso) {
  if (!iso) return '—';
  return parseLocalDate(iso).toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}

export function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'Az önce';
  if (m < 60) return `${m} dk önce`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} sa önce`;
  const d = Math.floor(h / 24);
  return d === 1 ? 'Dün' : `${d} gün önce`;
}

export function uid() {
  return 'id-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36);
}

export function nextCode(assets) {
  return 'EVT-' + String(assets.length + 1).padStart(3, '0');
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
