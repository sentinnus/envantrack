import { todayISO } from '../lib/format.js';

const TODAY = todayISO();

const ASSET_PHOTOS = {
  'Üretim Makinesi': '/envantrack/assets/thumbnails/production.svg',
  'Araç & Ekipman': '/envantrack/assets/thumbnails/vehicle.svg',
  'Elektrik & Enerji': '/envantrack/assets/thumbnails/power.svg',
  'Sağlık & Medikal': '/envantrack/assets/thumbnails/medical.svg',
  'Depo & Lojistik': '/envantrack/assets/thumbnails/logistics.svg',
  'Ağ & IT': '/envantrack/assets/thumbnails/it.svg',
  'Diğer': '/envantrack/assets/thumbnails/other.svg'
};

function withPhoto(asset) {
  return { ...asset, foto: ASSET_PHOTOS[asset.kategori] || ASSET_PHOTOS['Diğer'] };
}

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
  },
  {
    id: 'seed-008',
    kod: 'EVT-008',
    ad: 'Hidrolik Pres',
    kategori: 'Üretim Makinesi',
    seriNo: 'HP-2400-08',
    konum: 'Üretim Hali - B Kat',
    zimmetSahibi: 'Ece Aydın',
    stok: 3,
    minStok: 2,
    durum: 'aktif',
    sonBakim: dateOffset(-2),
    periyot: 'haftalık',
    qrData: 'EVT-008'
  },
  {
    id: 'seed-009',
    kod: 'EVT-009',
    ad: 'Kompresör Ünitesi',
    kategori: 'Elektrik & Enerji',
    seriNo: 'COMP-10-09',
    konum: 'Teknik Oda - 2',
    zimmetSahibi: 'Mert Yalçın',
    stok: 4,
    minStok: 2,
    durum: 'aktif',
    sonBakim: dateOffset(-25),
    periyot: 'aylık',
    qrData: 'EVT-009'
  },
  {
    id: 'seed-010',
    kod: 'EVT-010',
    ad: 'El Terminali',
    kategori: 'Ağ & IT',
    seriNo: 'MOB-TERM-10',
    konum: 'Depo - Raf 1',
    zimmetSahibi: 'Simge Şen',
    stok: 6,
    minStok: 2,
    durum: 'aktif',
    sonBakim: dateOffset(-42),
    periyot: 'aylık',
    qrData: 'EVT-010'
  },
  {
    id: 'seed-011',
    kod: 'EVT-011',
    ad: 'UPS Güç Kaynağı',
    kategori: 'Elektrik & Enerji',
    seriNo: 'UPS-3K-11',
    konum: 'Veri Merkezi - Rack B',
    zimmetSahibi: 'Okan Koç',
    stok: 2,
    minStok: 1,
    durum: 'bakımda',
    sonBakim: dateOffset(-6),
    periyot: 'haftalık',
    qrData: 'EVT-011'
  },
  {
    id: 'seed-012',
    kod: 'EVT-012',
    ad: 'Yangın Pompası',
    kategori: 'Elektrik & Enerji',
    seriNo: 'FIRE-PUMP-12',
    konum: 'B1 Teknik Alan',
    zimmetSahibi: 'Sistem',
    stok: 1,
    minStok: 1,
    durum: 'aktif',
    sonBakim: dateOffset(-10),
    periyot: 'aylık',
    qrData: 'EVT-012'
  },
  {
    id: 'seed-013',
    kod: 'EVT-013',
    ad: 'Projeksiyon Cihazı',
    kategori: 'Diğer',
    seriNo: 'PROJ-4K-13',
    konum: 'Toplantı Salonu',
    zimmetSahibi: 'Ceren Aksoy',
    stok: 3,
    minStok: 1,
    durum: 'aktif',
    sonBakim: dateOffset(-50),
    periyot: 'aylık',
    qrData: 'EVT-013'
  },
  {
    id: 'seed-014',
    kod: 'EVT-014',
    ad: 'Paketleme Makinesi',
    kategori: 'Üretim Makinesi',
    seriNo: 'PACK-500-14',
    konum: 'Üretim Hali - C Kat',
    zimmetSahibi: 'Tolga Arı',
    stok: 5,
    minStok: 2,
    durum: 'aktif',
    sonBakim: dateOffset(-4),
    periyot: 'haftalık',
    qrData: 'EVT-014'
  },
  {
    id: 'seed-015',
    kod: 'EVT-015',
    ad: 'Su Arıtma Sistemi',
    kategori: 'Elektrik & Enerji',
    seriNo: 'WATER-RO-15',
    konum: 'Teknik Oda - 1',
    zimmetSahibi: 'Bora Yıldız',
    stok: 2,
    minStok: 1,
    durum: 'aktif',
    sonBakim: dateOffset(-27),
    periyot: 'aylık',
    qrData: 'EVT-015'
  }
];

export const SEED_MOVEMENTS = [
  { id: 'm1', assetId: 'seed-001', tip: 'giris', miktar: 12, tarih: dateOffset(-6), aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm2', assetId: 'seed-002', tip: 'giris', miktar: 8, tarih: dateOffset(-5), aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm3', assetId: 'seed-003', tip: 'giris', miktar: 4, tarih: dateOffset(-4), aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm4', assetId: 'seed-004', tip: 'giris', miktar: 20, tarih: dateOffset(-3), aciklama: 'İlk stok giriş', kullanici: 'Sistem' },
  { id: 'm5', assetId: 'seed-001', tip: 'cikis', miktar: 3, tarih: dateOffset(-2), aciklama: 'Yedek parça kullanım', kullanici: 'Mehmet Yılmaz' },
  { id: 'm6', assetId: 'seed-005', tip: 'giris', miktar: 6, tarih: dateOffset(-1), aciklama: 'Yeni cihaz teslim', kullanici: 'Dr. Elif Özkan' },
  { id: 'm7', assetId: 'seed-007', tip: 'ariza', miktar: 0, tarih: dateOffset(-1), aciklama: 'Sensör arızası', kullanici: 'Zeynep Taş' },
  { id: 'm8', assetId: 'seed-008', tip: 'giris', miktar: 3, tarih: dateOffset(-8), aciklama: 'İlk stok girişi', kullanici: 'Sistem' },
  { id: 'm9', assetId: 'seed-009', tip: 'transfer', miktar: 1, tarih: dateOffset(-7), aciklama: 'Teknik odaya transfer edildi', kullanici: 'Mert Yalçın' },
  { id: 'm10', assetId: 'seed-010', tip: 'sayim', miktar: 6, tarih: dateOffset(-6), aciklama: 'Depo sayımı tamamlandı', kullanici: 'Simge Şen' },
  { id: 'm11', assetId: 'seed-011', tip: 'giris', miktar: 2, tarih: dateOffset(-5), aciklama: 'Yedek güç ünitesi teslimi', kullanici: 'Sistem' },
  { id: 'm12', assetId: 'seed-012', tip: 'bakim', miktar: 0, tarih: dateOffset(-4), aciklama: 'Rutin pompa kontrolü', kullanici: 'Sistem' },
  { id: 'm13', assetId: 'seed-013', tip: 'cikis', miktar: 1, tarih: dateOffset(-3), aciklama: 'Sunum için zimmetlendi', kullanici: 'Ceren Aksoy' },
  { id: 'm14', assetId: 'seed-014', tip: 'giris', miktar: 5, tarih: dateOffset(-2), aciklama: 'Üretim hattı ekipman girişi', kullanici: 'Sistem' },
  { id: 'm15', assetId: 'seed-015', tip: 'sayim', miktar: 2, tarih: TODAY, aciklama: 'Teknik oda sayımı tamamlandı', kullanici: 'Bora Yıldız' }
];

export const SEED_MAINTENANCE = [
  { id: 'b1', assetId: 'seed-001', tarih: dateOffset(-45), periyot: 'aylık', tamamlandi: true, notlar: 'Yağ değişimi yapıldı' },
  { id: 'b2', assetId: 'seed-002', tarih: dateOffset(-24), periyot: 'aylık', tamamlandi: true, notlar: 'Fren kontrolü' },
  { id: 'b3', assetId: 'seed-003', tarih: dateOffset(-10), periyot: 'haftalık', tamamlandi: false, notlar: 'Güvenlik kontrolü bekliyor' },
  { id: 'b4', assetId: 'seed-005', tarih: dateOffset(-4), periyot: 'haftalık', tamamlandi: true, notlar: 'Kalibrasyon tamamlandı' },
  { id: 'b5', assetId: 'seed-004', tarih: dateOffset(-5), periyot: 'aylık', tamamlandi: true, notlar: 'Filtre temizliği' },
  { id: 'b6', assetId: 'seed-006', tarih: dateOffset(-3), periyot: 'haftalık', tamamlandi: true, notlar: 'Sunucu fanları kontrol edildi' },
  { id: 'b7', assetId: 'seed-007', tarih: dateOffset(-27), periyot: 'aylık', tamamlandi: false, notlar: 'Sensör değişimi planlandı' },
  { id: 'b8', assetId: 'seed-008', tarih: dateOffset(-2), periyot: 'haftalık', tamamlandi: true, notlar: 'Pres bağlantıları kontrol edildi' },
  { id: 'b9', assetId: 'seed-009', tarih: dateOffset(-25), periyot: 'aylık', tamamlandi: true, notlar: 'Basınç ve filtre kontrolü yapıldı' },
  { id: 'b10', assetId: 'seed-010', tarih: dateOffset(-42), periyot: 'aylık', tamamlandi: false, notlar: 'Pil kapasitesi kontrolü bekliyor' },
  { id: 'b11', assetId: 'seed-011', tarih: dateOffset(-6), periyot: 'haftalık', tamamlandi: false, notlar: 'Akü testi planlandı' },
  { id: 'b12', assetId: 'seed-012', tarih: dateOffset(-10), periyot: 'aylık', tamamlandi: true, notlar: 'Pompa basıncı ölçüldü' },
  { id: 'b13', assetId: 'seed-013', tarih: dateOffset(-50), periyot: 'aylık', tamamlandi: false, notlar: 'Lamba değişimi bekliyor' },
  { id: 'b14', assetId: 'seed-014', tarih: dateOffset(-4), periyot: 'haftalık', tamamlandi: true, notlar: 'Koruyucu kapaklar kontrol edildi' },
  { id: 'b15', assetId: 'seed-015', tarih: dateOffset(-27), periyot: 'aylık', tamamlandi: false, notlar: 'Filtre değişimi planlandı' }
];

export function createDemoDatabase() {
  const db = { assets: [], movements: [], maintenance: [], checklists: {} };
  return seedIfEmpty(db) || db;
}

export function seedIfEmpty(db) {
  let changed = false;
  if (!db.assets || db.assets.length === 0) {
    db.assets = SEED_ASSETS.map((a) => ({
      ...withPhoto(a),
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

const LEGACY_8_ASSET_IDENTITIES = [
  ['seed-001', 'EVT-001', 'ÇNC Freze Makinesi'],
  ['seed-002', 'EVT-002', 'Elektrikli Forklift'],
  ['seed-003', 'EVT-003', 'Jeneratör 500 kVA'],
  ['seed-004', 'EVT-004', 'Merkezi Klima Sistemi'],
  ['seed-005', 'EVT-005', 'Hasta Monitörü'],
  ['seed-006', 'EVT-006', 'Ağ Sunucusu'],
  ['seed-007', 'EVT-007', 'Palet Çekişi'],
  ['seed-008', 'EVT-008', 'Ağaç Kesme Makinesi']
];
const PREVIOUS_7_ASSET_IDENTITIES = [
  ['seed-001', 'EVT-001', 'ÇNC Freze Makinesi'],
  ['seed-002', 'EVT-002', 'Elektrikli Forklift'],
  ['seed-003', 'EVT-003', 'Jeneratör 500 kVA'],
  ['seed-004', 'EVT-004', 'Merkezi Klima Sistemi'],
  ['seed-005', 'EVT-005', 'Hasta Monitörü'],
  ['seed-006', 'EVT-006', 'Ağ Sunucusu'],
  ['seed-007', 'EVT-007', 'Palet Çekişi']
];

const LEGACY_DEMO_VERSIONS = [
  {
    assets: LEGACY_8_ASSET_IDENTITIES,
    movementIds: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'],
    maintenanceIds: ['b1', 'b2', 'b3', 'b4', 'b5']
  },
  {
    assets: PREVIOUS_7_ASSET_IDENTITIES,
    movementIds: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'],
    maintenanceIds: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7']
  }
];

export function refreshUntouchedLegacyDemo(db) {
  const assets = db.assets || [];
  const movements = db.movements || [];
  const maintenance = db.maintenance || [];
  const checklists = db.checklists || {};
  const seedDate = assets[0]?.createdAt;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(seedDate || '') || Object.keys(checklists).length > 0) return null;

  const recordsMatch = [...movements, ...maintenance].every((record) => record?.createdAt === seedDate);
  if (!recordsMatch) return null;

  const isUntouchedDemo = LEGACY_DEMO_VERSIONS.some((version) => {
    if (
      assets.length !== version.assets.length ||
      movements.length !== version.movementIds.length ||
      maintenance.length !== version.maintenanceIds.length
    ) return false;

    const assetsMatch = version.assets.every(([id, code, name], index) => {
      const asset = assets[index];
      return Boolean(asset) &&
        asset.id === id &&
        asset.kod === code &&
        asset.ad === name &&
        asset.createdAt === seedDate &&
        asset.updatedAt === seedDate;
    });
    const movementIdsMatch = version.movementIds.every((id, index) => movements[index]?.id === id);
    const maintenanceIdsMatch = version.maintenanceIds.every((id, index) => maintenance[index]?.id === id);
    return assetsMatch && movementIdsMatch && maintenanceIdsMatch;
  });

  return isUntouchedDemo ? createDemoDatabase() : null;
}
