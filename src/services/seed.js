import { todayISO } from '../lib/format.js';

const TODAY = todayISO();

function dateOffset(days) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

export const SEED_ASSETS = [
  {
    id: 'seed-001',
    kod: 'EVT-001',
    ad: 'ÇNC Freze Makinesi',
    kategori: 'Üretim Makinesi',
    seriNo: 'CNCF-2024-001',
    konum: 'Üretim Hali - A Kat',
    zimmetSahibi: 'Mehmet Yılmaz',
    stok: 12,
    minStok: 5,
    durum: 'aktif',
    sonBakim: dateOffset(-28),
    periyot: 'aylık',
    qrData: 'EVT-001'
  },
  {
    id: 'seed-002',
    kod: 'EVT-002',
    ad: 'Elektrikli Forklift',
    kategori: 'Araç & Ekipman',
    seriNo: 'FL-5500-X',
    konum: 'Depo - Yükleme Bölgesi',
    zimmetSahibi: 'Ali Demir',
    stok: 8,
    minStok: 3,
    durum: 'aktif',
    sonBakim: dateOffset(-35),
    periyot: 'aylık',
    qrData: 'EVT-002'
  },
  {
    id: 'seed-003',
    kod: 'EVT-003',
    ad: 'Jeneratör 500 kVA',
    kategori: 'Elektrik & Enerji',
    seriNo: 'GEN-500-2023',
    konum: 'Genişletme Odası',
    zimmetSahibi: 'Fatma Kaya',
    stok: 4,
    minStok: 2,
    durum: 'bakımda',
    sonBakim: dateOffset(-6),
    periyot: 'haftalık',
    qrData: 'EVT-003'
  },
  {
    id: 'seed-004',
    kod: 'EVT-004',
    ad: 'Merkezi Klima Sistemi',
    kategori: 'Elektrik & Enerji',
    seriNo: 'HVAC-CENTRAL-01',
    konum: 'Bina Yönetim Katı',
    zimmetSahibi: 'Ahmet Şahin',
    stok: 20,
    minStok: 10,
    durum: 'aktif',
    sonBakim: dateOffset(-10),
    periyot: 'aylık',
    qrData: 'EVT-004'
  },
  {
    id: 'seed-005',
    kod: 'EVT-005',
    ad: 'Hasta Monitörü',
    kategori: 'Sağlık & Medikal',
    seriNo: 'MON-PATIENT-07',
    konum: 'Yoğun Bakım - Oda 3',
    zimmetSahibi: 'Dr. Elif Özkan',
    stok: 2,
    minStok: 2,
    durum: 'aktif',
    sonBakim: dateOffset(-8),
    periyot: 'haftalık',
    qrData: 'EVT-005'
  },
  {
    id: 'seed-006',
    kod: 'EVT-006',
    ad: 'Ağ Sunucusu',
    kategori: 'Ağ & IT',
    seriNo: 'SRV-DC-01',
    konum: 'Veri Merkezi - Rack A1',
    zimmetSahibi: 'Can Arslan',
    stok: 15,
    minStok: 5,
    durum: 'aktif',
    sonBakim: dateOffset(-25),
    periyot: 'aylık',
    qrData: 'EVT-006'
  },
  {
    id: 'seed-007',
    kod: 'EVT-007',
    ad: 'Palet Çekişi',
    kategori: 'Depo & Lojistik',
    seriNo: 'SCALE-WH-03',
    konum: 'Depo - Giriş',
    zimmetSahibi: 'Zeynep Taş',
    stok: 2,
    minStok: 3,
    durum: 'arızalı',
    sonBakim: dateOffset(-40),
    periyot: 'aylık',
    qrData: 'EVT-007'
  },
  {
    id: 'seed-008',
    kod: 'EVT-008',
    ad: 'Ağaç Kesme Makinesi',
    kategori: 'Üretim Makinesi',
    seriNo: 'WOOD-200-2022',
    konum: 'Montaj Hali',
    zimmetSahibi: 'Burak Korkmaz',
    stok: 4,
    minStok: 5,
    durum: 'kullanılmıyor',
    sonBakim: null,
    periyot: 'haftalık',
    qrData: 'EVT-008'
  }
];

export const SEED_MOVEMENTS = [
  { id: 'm1', assetId: 'seed-001', tip: 'giris', miktar: 12, tarih: '2026-10-01', aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm2', assetId: 'seed-002', tip: 'giris', miktar: 8, tarih: '2026-10-02', aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm3', assetId: 'seed-003', tip: 'giris', miktar: 4, tarih: '2026-10-03', aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm4', assetId: 'seed-004', tip: 'giris', miktar: 20, tarih: '2026-10-04', aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm5', assetId: 'seed-001', tip: 'cikis', miktar: 3, tarih: '2026-11-05', aciklama: 'Yedek parça kullanım', kullanici: 'Mehmet Yılmaz' },
  { id: 'm6', assetId: 'seed-005', tip: 'giris', miktar: 6, tarih: '2026-10-20', aciklama: 'Yeni cihaz teslim', kullanici: 'Dr. Elif Özkan' },
  { id: 'm7', assetId: 'seed-007', tip: 'ariza', miktar: 0, tarih: '2026-11-12', aciklama: 'Sensör arızası', kullanici: 'Zeynep Taş' }
];

export const SEED_MAINTENANCE = [
  { id: 'b1', assetId: 'seed-001', tarih: '2026-11-20', periyot: 'aylık', tamamlandi: true, notlar: 'Yağ değişimi yapıldı' },
  { id: 'b2', assetId: 'seed-002', tarih: '2026-10-15', periyot: 'aylık', tamamlandi: true, notlar: 'Fren kontrolü' },
  { id: 'b3', assetId: 'seed-003', tarih: '2026-09-01', periyot: 'haftalık', tamamlandi: false, notlar: 'Beklemede' },
  { id: 'b4', assetId: 'seed-005', tarih: '2026-10-10', periyot: 'haftalık', tamamlandi: true, notlar: 'Kalibrasyon tamam' },
  { id: 'b5', assetId: 'seed-004', tarih: '2026-11-01', periyot: 'aylık', tamamlandi: true, notlar: 'Filtre temizliği' }
];

export function createDemoDatabase() {
  const db = { assets: [], movements: [], maintenance: [], checklists: {} };
  return seedIfEmpty(db) || db;
}

export function seedIfEmpty(db) {
  let changed = false;
  if (!db.assets || db.assets.length === 0) {
    db.assets = SEED_ASSETS.map((a) => ({
      ...a,
      createdAt: TODAY,
      updatedAt: TODAY
    }));
    changed = true;
  }
  if (!db.movements || db.movements.length === 0) {
    db.movements = SEED_MOVEMENTS.map((m) => ({ ...m, createdAt: TODAY }));
    changed = true;
  }
  if (!db.maintenance || db.maintenance.length === 0) {
    db.maintenance = SEED_MAINTENANCE.map((b) => ({ ...b, createdAt: TODAY }));
    changed = true;
  }
  return changed ? db : null;
}
