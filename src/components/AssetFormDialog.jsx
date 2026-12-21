import React from 'react';
import { X, Save } from 'lucide-react';
import { CATEGORIES, STATUS_OPTIONS, PERIODS } from '../lib/format.js';

export default function AssetFormDialog({ isOpen, onClose, onSave, asset }) {
  const [form, setForm] = React.useState({
    ad: asset?.ad || '',
    kategori: asset?.kategori || CATEGORIES[0],
    seriNo: asset?.seriNo || '',
    konum: asset?.konum || '',
    zimmetSahibi: asset?.zimmetSahibi || '',
    stok: asset?.stok?.toString() || '',
    minStok: asset?.minStok?.toString() || '',
    durum: asset?.durum || 'aktif',
    sonBakim: asset?.sonBakim || '',
    periyot: asset?.periyot || 'aylık',
    foto: asset?.foto || ''
  });

  React.useEffect(() => {
    if (!isOpen) return;
    setForm({
      ad: asset?.ad || '',
      kategori: asset?.kategori || CATEGORIES[0],
      seriNo: asset?.seriNo || '',
      konum: asset?.konum || '',
      zimmetSahibi: asset?.zimmetSahibi || '',
      stok: asset?.stok?.toString() || '',
      minStok: asset?.minStok?.toString() || '',
      durum: asset?.durum || 'aktif',
      sonBakim: asset?.sonBakim || '',
      periyot: asset?.periyot || 'aylık',
      foto: asset?.foto || ''
    });
  }, [isOpen, asset]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...form,
      stok: parseInt(form.stok) || 0,
      minStok: parseInt(form.minStok) || 0
    };
    onSave(data);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-modal p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-navy-100 flex items-center justify-center text-navy-700">
            <Save className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy-900">{asset ? 'Varlık Düzenle' : 'Yeni Varlık'}</h3>
            <p className="text-sm text-slate-600">{asset ? 'Bilgileri güncelleyin' : 'Yeni varlık kartı oluşturun'}</p>
          </div>
        </div>
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-navy-900">
          <X className="w-5 h-5" />
        </button>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-2 md:col-span-1">
              <label className="input-label">Varlık Adı *</label>
              <input
                className="field"
                value={form.ad}
                onChange={(e) => setForm({ ...form, ad: e.target.value })}
                required
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="input-label">Kategori *</label>
              <select
                className="field"
                value={form.kategori}
                onChange={(e) => setForm({ ...form, kategori: e.target.value })}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="input-label">Seri No</label>
              <input
                className="field"
                value={form.seriNo}
                onChange={(e) => setForm({ ...form, seriNo: e.target.value })}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="input-label">Konum</label>
              <input
                className="field"
                value={form.konum}
                onChange={(e) => setForm({ ...form, konum: e.target.value })}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="input-label">Zimmet Sahibi</label>
              <input
                className="field"
                value={form.zimmetSahibi}
                onChange={(e) => setForm({ ...form, zimmetSahibi: e.target.value })}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="input-label">Stok Adedi</label>
              <input
                type="number"
                className="field"
                value={form.stok}
                onChange={(e) => setForm({ ...form, stok: e.target.value })}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="input-label">Min. Stok</label>
              <input
                type="number"
                className="field"
                value={form.minStok}
                onChange={(e) => setForm({ ...form, minStok: e.target.value })}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="input-label">Durum</label>
              <select
                className="field"
                value={form.durum}
                onChange={(e) => setForm({ ...form, durum: e.target.value })}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="input-label">Son Bakım Tarihi</label>
              <input
                type="date"
                className="field"
                value={form.sonBakim}
                onChange={(e) => setForm({ ...form, sonBakim: e.target.value })}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="input-label">Bakım Periyodu</label>
              <select
                className="field"
                value={form.periyot}
                onChange={(e) => setForm({ ...form, periyot: e.target.value })}
              >
                {PERIODS.map((p) => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2">
              <label className="input-label">Fotoğraf Bağlantısı</label>
              <input
                type="url"
                className="field"
                placeholder="https://..."
                value={form.foto}
                onChange={(e) => setForm({ ...form, foto: e.target.value })}
              />
            </div>
          </div>
          <div className="mt-8 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="btn-secondary">
              İptal
            </button>
            <button type="submit" className="btn-primary">
              {asset ? 'Güncelle' : 'Kaydet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
