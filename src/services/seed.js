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
    sonBakim: dateOffset(-45),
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
    sonBakim: dateOffset(-24),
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
    sonBakim: dateOffset(-10),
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
    sonBakim: dateOffset(-5),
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
    sonBakim: dateOffset(-4),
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
    sonBakim: dateOffset(-3),
    periyot: 'haftalık',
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
    sonBakim: dateOffset(-27),
    periyot: 'aylık',
    qrData: 'EVT-007'
  }
];

export const SEED_MOVEMENTS = [
  { id: 'm1', assetId: 'seed-001', tip: 'giris', miktar: 12, tarih: dateOffset(-6), aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm2', assetId: 'seed-002', tip: 'giris', miktar: 8, tarih: dateOffset(-5), aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm3', assetId: 'seed-003', tip: 'giris', miktar: 4, tarih: dateOffset(-4), aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm4', assetId: 'seed-004', tip: 'giris', miktar: 20, tarih: dateOffset(-3), aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm5', assetId: 'seed-001', tip: 'cikis', miktar: 3, tarih: dateOffset(-2), aciklama: 'Yedek parça kullanım', kullanici: 'Mehmet Yılmaz' },
  { id: 'm6', assetId: 'seed-005', tip: 'giris', miktar: 6, tarih: dateOffset(-1), aciklama: 'Yeni cihaz teslim', kullanici: 'Dr. Elif Özkan' },
  { id: 'm7', assetId: 'seed-007', tip: 'ariza', miktar: 0, tarih: TODAY, aciklama: 'Sensör arızası', kullanici: 'Zeynep Taş' }
];

export const SEED_MAINTENANCE = [
  { id: 'b1', assetId: 'seed-001', tarih: dateOffset(-45), periyot: 'aylık', tamamlandi: true, notlar: 'Yağ değişimi yapıldı' },
  { id: 'b2', assetId: 'seed-002', tarih: dateOffset(-24), periyot: 'aylık', tamamlandi: true, notlar: 'Fren kontrolü' },
  { id: 'b3', assetId: 'seed-003', tarih: dateOffset(-10), periyot: 'haftalık', tamamlandi: false, notlar: 'Güvenlik kontrolü bekliyor' },
  { id: 'b4', assetId: 'seed-005', tarih: dateOffset(-4), periyot: 'haftalık', tamamlandi: true, notlar: 'Kalibrasyon tamamlandı' },
  { id: 'b5', assetId: 'seed-004', tarih: dateOffset(-5), periyot: 'aylık', tamamlandi: true, notlar: 'Filtre temizliği' },
  { id: 'b6', assetId: 'seed-006', tarih: dateOffset(-3), periyot: 'haftalık', tamamlandi: true, notlar: 'Sunucu fanları kontrol edildi' },
  { id: 'b7', assetId: 'seed-007', tarih: dateOffset(-27), periyot: 'aylık', tamamlandi: false, notlar: 'Sensör değişimi planlandı' }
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

const LEGACY_ASSET_IDENTITIES = [
  ['seed-001', 'EVT-001', 'ÇNC Freze Makinesi'],
  ['seed-002', 'EVT-002', 'Elektrikli Forklift'],
  ['seed-003', 'EVT-003', 'Jeneratör 500 kVA'],
  ['seed-004', 'EVT-004', 'Merkezi Klima Sistemi'],
  ['seed-005', 'EVT-005', 'Hasta Monitörü'],
  ['seed-006', 'EVT-006', 'Ağ Sunucusu'],
  ['seed-007', 'EVT-007', 'Palet Çekişi'],
  ['seed-008', 'EVT-008', 'Ağaç Kesme Makinesi']
];
const LEGACY_MOVEMENT_IDS = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'];
const LEGACY_MAINTENANCE_IDS = ['b1', 'b2', 'b3', 'b4', 'b5'];

export function refreshUntouchedLegacyDemo(db) {
  const assets = db.assets || [];
  const movements = db.movements || [];
  const maintenance = db.maintenance || [];
  const checklists = db.checklists || {};
  const seedDate = assets[0]?.createdAt;

  if (
    assets.length !== LEGACY_ASSET_IDENTITIES.length ||
    !/^\d{4}-\d{2}-\d{2}$/.test(seedDate || '') ||
    movements.length !== LEGACY_MOVEMENT_IDS.length ||
    maintenance.length !== LEGACY_MAINTENANCE_IDS.length ||
    Object.keys(checklists).length > 0
  ) return null;

  const assetsMatch = LEGACY_ASSET_IDENTITIES.every(([id, code, name], index) => {
    const asset = assets[index];
    return Boolean(asset) &&
      asset.id === id &&
      asset.kod === code &&
      asset.ad === name &&
      asset.createdAt === seedDate &&
      asset.updatedAt === seedDate;
  });
  const movementIdsMatch = LEGACY_MOVEMENT_IDS.every((id, index) => movements[index]?.id === id);
  const maintenanceIdsMatch = LEGACY_MAINTENANCE_IDS.every((id, index) => maintenance[index]?.id === id);
  const recordsMatch = [...movements, ...maintenance].every((record) => record?.createdAt === seedDate);

  if (!assetsMatch || !movementIdsMatch || !maintenanceIdsMatch || !recordsMatch) return null;
  return createDemoDatabase();
}
