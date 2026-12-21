import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Eye, Edit, Trash2, Plus, Minus, Clock, Save } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import QRCodeCard from '../components/QRCodeCard';
import { formatDate, formatDateTime, timeAgo, maintenanceStatus, periodLabel, isCritical } from '../lib/format.js';
import { assetMaintenanceUrl } from '../lib/qr.js';
import { useAppContext } from '../context/AppContext';
import AssetThumbnail from '../components/AssetThumbnail';

export default function AssetDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const maintenanceFocus = searchParams.get('gorunum') === 'bakim';
  const { db, isEditor, saveDb } = useAppContext();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  const asset = (db.assets || []).find((a) => a.id === id);

  useEffect(() => {
    if (editing && asset) {
      setForm({
        ad: asset.ad,
        kategori: asset.kategori,
        seriNo: asset.seriNo,
        konum: asset.konum,
        zimmetSahibi: asset.zimmetSahibi,
        stok: asset.stok,
        minStok: asset.minStok,
        durum: asset.durum,
        sonBakim: asset.sonBakim || '',
        periyot: asset.periyot
      });
    }
  }, [editing, asset]);

  useEffect(() => {
    if (!maintenanceFocus || !asset) return;
    const timer = window.setTimeout(() => {
      document.getElementById('asset-maintenance-card')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [maintenanceFocus, asset]);

  if (!asset) {
    return (
      <div className="page-shell flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-zinc-900">Varlık Bulunamadı</h2>
          <p className="mt-1 text-sm text-zinc-500">Bu varlık silinmiş veya bağlantı hatalı olabilir.</p>
          <button onClick={() => navigate('/varliklar')} className="btn-primary mt-4">
            Varlıklar Sayfasına Git
          </button>
        </div>
      </div>
    );
  }

  const st = maintenanceStatus(asset);
  const movements = (db.movements || []).filter((m) => m.assetId === id).reverse();
  const maintList = (db.maintenance || []).filter((b) => b.assetId === id);

  const handleSave = async () => {
    const nextAssets = db.assets.map((a) => {
      if (a.id === id) {
        return {
          ...a,
          ...form,
          stok: parseInt(form.stok) || 0,
          minStok: parseInt(form.minStok) || 0,
          updatedAt: new Date().toISOString()
        };
      }
      return a;
    });
    const saved = await saveDb({ ...db, assets: nextAssets });
    if (!saved) return;
    setEditing(false);
  };

  const handleStokChange = async (delta) => {
    const miktar = window.prompt(`${delta > 0 ? 'Eklenecek' : 'Çıkarılacak'} miktar:`);
    const n = Math.abs(parseInt(miktar, 10));
    if (isNaN(n) || n <= 0) return;
    const yeniStok = Math.max(0, asset.stok + delta * n);
    const nextAssets = db.assets.map((a) => {
      if (a.id === id) {
        return {
          ...a,
          stok: yeniStok,
          updatedAt: new Date().toISOString()
        };
      }
      return a;
    });
    const nextMovements = [
      ...(db.movements || []),
      {
        id: 'id-' + Math.random().toString(36).slice(2, 8),
        assetId: id,
        tip: delta > 0 ? 'giris' : 'cikis',
        miktar: n,
        tarih: new Date().toISOString().slice(0, 10),
        aciklama: `Hızlı ${delta > 0 ? 'giriş' : 'çıkış'} işlemi`,
        kullanici: 'Kullanıcı'
      }
    ];
    await saveDb({ ...db, assets: nextAssets, movements: nextMovements });
  };

  const handleBakimTamamla = async () => {
    if (!window.confirm('Bu varlık için bakımı tamamlandı olarak işaretlemek istediğinizden emin misiniz?')) return;
    const nextMaint = [
      ...(db.maintenance || []),
      {
        id: 'id-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36),
        assetId: id,
        tarih: new Date().toISOString().slice(0, 10),
        periyot: asset.periyot,
        tamamlandi: true,
        notlar: 'Hızlı tamamlama'
      }
    ];
    const nextAssets = db.assets.map((a) => {
      if (a.id === id) {
        return { ...a, sonBakim: new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString() };
      }
      return a;
    });
    await saveDb({ ...db, assets: nextAssets, maintenance: nextMaint });
  };

  const handleArizaBildir = async () => {
    const aciklama = window.prompt('Arıza açıklamasını girin:');
    if (!aciklama) return;
    const nextAssets = db.assets.map((a) => {
      if (a.id === id) {
        return { ...a, durum: 'arızalı', updatedAt: new Date().toISOString() };
      }
      return a;
    });
    const nextMovements = [
      ...(db.movements || []),
      {
        id: 'id-' + Math.random().toString(36).slice(2, 8),
        assetId: id,
        tip: 'ariza',
        miktar: 0,
        tarih: new Date().toISOString().slice(0, 10),
        aciklama,
        kullanici: 'Kullanıcı'
      }
    ];
    await saveDb({ ...db, assets: nextAssets, movements: nextMovements });
  };

  const durumColor = asset.durum === 'aktif' ? 'bg-green-100 text-green-700' :
    asset.durum === 'bakımda' ? 'bg-amber-100 text-amber-700' :
    asset.durum === 'arızalı' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700';

  return (
    <div className="min-h-screen bg-slate-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <AssetThumbnail asset={asset} className="h-16 w-16 shrink-0" />
          <div>
            <h1 className="text-2xl font-bold text-navy-900">{asset.ad}</h1>
            <p className="text-slate-500 text-sm">{asset.kod} · {asset.kategori}</p>
          </div>
        </div>

        {maintenanceFocus && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-black text-amber-950">QR ile açılan bakım bilgisi</p>
                <p className="mt-1 text-xs leading-5 text-amber-900">
                  {asset.ad} · Son bakım: {formatDate(asset.sonBakim)} · Durum: {st.label}
                </p>
              </div>
            </div>
          </div>
        )}
        <div className="flex items-center gap-2">
          <Link to="/varliklar" className="btn-secondary">← Geri</Link>
          {isEditor && <button onClick={() => setEditing(true)} className="btn-secondary">Düzenle</button>}
          {isEditor && <button onClick={handleArizaBildir} className="btn-danger">Arıza Bildir</button>}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-lg font-bold text-navy-900 mb-4">Varlık Bilgileri</h2>
            {editing ? (
              <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-2 md:col-span-1">
                    <label className="input-label">Varlık Adı</label>
                    <input className="field" value={form.ad} onChange={(e) => setForm({ ...form, ad: e.target.value })} required />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="input-label">Kategori</label>
                    <select className="field" value={form.kategori} onChange={(e) => setForm({ ...form, kategori: e.target.value })}>
                      <option value="Üretim Makinesi">Üretim Makinesi</option>
                      <option value="Araç & Ekipman">Araç & Ekipman</option>
                      <option value="Elektrik & Enerji">Elektrik & Enerji</option>
                      <option value="Sağlık & Medikal">Sağlık & Medikal</option>
                      <option value="Depo & Lojistik">Depo & Lojistik</option>
                      <option value="Ağ & IT">Ağ & IT</option>
                      <option value="Diğer">Diğer</option>
                    </select>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="input-label">Seri No</label>
                    <input className="field" value={form.seriNo} onChange={(e) => setForm({ ...form, seriNo: e.target.value })} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="input-label">Konum</label>
                    <input className="field" value={form.konum} onChange={(e) => setForm({ ...form, konum: e.target.value })} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="input-label">Zimmet Sahibi</label>
                    <input className="field" value={form.zimmetSahibi} onChange={(e) => setForm({ ...form, zimmetSahibi: e.target.value })} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="input-label">Stok</label>
                    <input type="number" className="field" value={form.stok} onChange={(e) => setForm({ ...form, stok: e.target.value })} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="input-label">Min. Stok</label>
                    <input type="number" className="field" value={form.minStok} onChange={(e) => setForm({ ...form, minStok: e.target.value })} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="input-label">Durum</label>
                    <select className="field" value={form.durum} onChange={(e) => setForm({ ...form, durum: e.target.value })}>
                      <option value="aktif">Aktif</option>
                      <option value="bakımda">Bakımda</option>
                      <option value="arızalı">Arızalı</option>
                      <option value="kullanılmıyor">Kullanılmıyor</option>
                    </select>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="input-label">Son Bakım</label>
                    <input type="date" className="field" value={form.sonBakim} onChange={(e) => setForm({ ...form, sonBakim: e.target.value })} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="input-label">Periyot</label>
                    <select className="field" value={form.periyot} onChange={(e) => setForm({ ...form, periyot: e.target.value })}>
                      <option value="haftalık">Haftalık</option>
                      <option value="aylık">Aylık</option>
                    </select>
                  </div>
                </div>
                <div className="mt-6 flex justify-end gap-3">
                  <button type="button" onClick={() => setEditing(false)} className="btn-secondary">İptal</button>
                  <button type="submit" className="btn-primary">Kaydet</button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 uppercase">Seri No</p>
                  <p className="font-medium">{asset.seriNo || '—'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Konum</p>
                  <p className="font-medium">{asset.konum}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Zimmet Sahibi</p>
                  <p className="font-medium">{asset.zimmetSahibi}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Stok / Min. Stok</p>
                  <p className="font-mono font-bold">{asset.stok} / {asset.minStok}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Durum</p>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${durumColor}`}>{asset.durum}</span>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Bakım Periyodu</p>
                  <p className="font-medium">{periodLabel(asset.periyot)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Son Bakım</p>
                  <p className="font-medium">{formatDate(asset.sonBakim)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase">Bakım Durumu</p>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    st.kind === 'gecikmiş' ? 'bg-red-100 text-red-700' :
                    st.kind === 'yaklaşıldı' ? 'bg-amber-100 text-amber-700' :
                    'bg-green-100 text-green-700'
                  }`}>{st.label}</span>
                </div>
              </div>
            )}
          </div>

          {isEditor && (
            <div id="asset-maintenance-card" className="card scroll-mt-24 p-6 mt-6">
              <h2 className="text-lg font-bold text-navy-900 mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4" /> Stok Güncelleme
              </h2>
              <div className="flex gap-2">
                <button onClick={() => handleStokChange(1)} className="flex-1 btn-primary">
                  Stok Ekle (+)
                </button>
                <button onClick={() => handleStokChange(-1)} className="flex-1 btn-secondary">
                  Stok Çıkar (-)
                </button>
              </div>
              <div className="mt-4">
                <button onClick={handleBakimTamamla} className="w-full btn-amber">
                  Bakımı Tamamla
                </button>
              </div>
            </div>
          )}

          <div className="card p-6 mt-6">
            <h2 className="text-lg font-bold text-navy-900 mb-4">Hareket Geçmişi</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-500 border-b border-slate-200">
                    <th className="py-2">Tarih</th>
                    <th className="py-2">İşlem</th>
                    <th className="py-2">Miktar</th>
                    <th className="py-2">Açıklama</th>
                    <th className="py-2">Kullanıcı</th>
                  </tr>
                </thead>
                <tbody>
                  {movements.length === 0 ? (
                    <tr><td colSpan="5" className="py-4 text-center text-slate-400">Hareket yok</td></tr>
                  ) : (
                    movements.map((m) => (
                      <tr key={m.id} className="border-b border-slate-100">
                        <td className="py-2">{formatDate(m.tarih)}</td>
                        <td className="py-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            m.tip === 'giris' ? 'bg-green-100 text-green-700' :
                            m.tip === 'cikis' ? 'bg-blue-100 text-blue-700' :
                            m.tip === 'ariza' ? 'bg-red-100 text-red-700' :
                            'bg-slate-100 text-slate-700'
                          }`}>{MOVEMENT_LABELS[m.tip] || m.tip}</span>
                        </td>
                        <td className="py-2">{m.miktar}</td>
                        <td className="py-2 text-slate-600">{m.aciklama}</td>
                        <td className="py-2 text-slate-600 text-sm">{m.kullanici}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="card p-6 h-fit">
            <h2 className="text-lg font-bold text-navy-900 mb-4">QR Kod</h2>
            <div className="flex flex-col items-center justify-center p-4 bg-white border border-slate-200 rounded-xl">
              <QRCodeCanvas value={assetMaintenanceUrl(asset.id)} size={160} level="H" />
              <p className="mt-2 break-all text-center text-xs font-mono text-navy-600">{asset.kod}</p>
              <button onClick={() => window.print()} className="mt-3 btn-secondary text-xs">
                Etiket Yazdır
              </button>
            </div>
          </div>

          <div className="card p-6 mt-6">
            <h2 className="text-lg font-bold text-navy-900 mb-4">Bakım Çizelgesi</h2>
            <div className="space-y-3">
              {maintList.length === 0 ? (
                <p className="text-sm text-slate-500">Bakım kaydı yok</p>
              ) : (
                maintList.map((b) => (
                  <div key={b.id} className="p-3 border rounded-lg border-slate-200 bg-white">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-sm font-medium">{b.tarih}</span>
                      <span className={`text-xs font-bold ${b.tamamlandi ? 'text-green-600' : 'text-amber-600'}`}>
                        {b.tamamlandi ? 'Tamamlandı' : 'Bekliyor'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{b.notlar || '—'}</p>
                    <p className="text-xs text-slate-400 mt-1">Periyot: {periodLabel(b.periyot)}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const MOVEMENT_LABELS = {
  giris: 'Giriş',
  cikis: 'Çıkış',
  sayim: 'Sayım',
  transfer: 'Transfer',
  bakim: 'Bakım',
  ariza: 'Arıza'
};
