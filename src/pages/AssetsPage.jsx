import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Plus, Trash2, Edit, Eye, Search } from 'lucide-react';
import AssetFormDialog from '../components/AssetFormDialog';
import ConfirmDialog from '../components/ConfirmDialog';
import { isCritical, CATEGORIES, STATUS_OPTIONS } from '../lib/format.js';
import { useAppContext } from '../context/AppContext';
import AssetThumbnail from '../components/AssetThumbnail';

export default function AssetsPage({ newAsset = false, editMode = false }) {
  const navigate = useNavigate();
  const { id: routeId } = useParams();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('');
  const [durum, setDurum] = useState('');
  const [stokFilter, setStokFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [editingAsset, setEditingAsset] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const { db, isEditor, saveDb } = useAppContext();

  useEffect(() => {
    if (!isEditor) return;
    if (editMode && routeId) {
      const found = (db.assets || []).find((asset) => asset.id === routeId);
      if (found) {
        setEditingAsset(found);
        setShowForm(true);
      }
    } else if (newAsset) {
      setEditingAsset(null);
      setShowForm(true);
    }
  }, [db, editMode, isEditor, newAsset, routeId]);

  const assets = (db.assets || []).filter((asset) => {
    if (query && !asset.ad.toLowerCase().includes(query.toLowerCase())) return false;
    if (cat && asset.kategori !== cat) return false;
    if (durum && asset.durum !== durum) return false;
    if (stokFilter === 'kritik' && !isCritical(asset)) return false;
    return true;
  }).sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));

  const renderAssetActions = (asset, mobile = false) => (
    <div className={mobile ? `grid gap-2 ${isEditor ? 'grid-cols-3' : 'grid-cols-1'}` : 'flex items-center justify-end gap-1'}>
      <Link
        to={`/varlik/${asset.id}`}
        className={mobile ? 'btn-secondary min-w-0 px-2 text-xs' : 'btn-ghost h-9 whitespace-nowrap px-2 text-xs'}
        aria-label={`${asset.ad} detayları`}
        title="Detay"
      >
        <Eye className="h-4 w-4" /><span>Detay</span>
      </Link>
      {isEditor && (
        <>
          <button
            type="button"
            onClick={() => { setEditingAsset(asset); setShowForm(true); }}
            className={mobile ? 'btn-secondary min-w-0 px-2 text-xs' : 'btn-ghost h-9 whitespace-nowrap px-2 text-xs'}
            aria-label={`${asset.ad} varlığını düzenle`}
            title="Düzenle"
          >
            <Edit className="h-4 w-4" /><span>Düzenle</span>
          </button>
          <button
            type="button"
            onClick={() => { setDeletingId(asset.id); setShowConfirm(true); }}
            className={mobile ? 'btn-danger min-w-0 px-2 text-xs' : 'btn-ghost h-9 whitespace-nowrap px-2 text-xs text-red-600 hover:bg-red-50'}
            aria-label={`${asset.ad} varlığını sil`}
            title="Sil"
          >
            <Trash2 className="h-4 w-4" /><span>Sil</span>
          </button>
        </>
      )}
    </div>
  );

  const handleSave = async (data) => {
    const nextAssets = editingAsset
      ? db.assets.map((asset) => asset.id === editingAsset.id ? { ...asset, ...data, updatedAt: new Date().toISOString() } : asset)
      : [...db.assets, { ...data, id: 'id-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36), kod: 'EVT-' + String((db.assets || []).length + 1).padStart(3, '0'), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), qrData: 'EVT-' + Date.now() }];
    const saved = await saveDb({ ...db, assets: nextAssets });
    if (!saved) return;
    setShowForm(false);
    if (editMode && editingAsset) {
      navigate(`/varlik/${editingAsset.id}`);
    } else if (newAsset) {
      navigate('/varliklar');
    }
    setEditingAsset(null);
  };

  const handleDelete = async () => {
    if (!deletingId) return;
    const saved = await saveDb({ ...db, assets: db.assets.filter((asset) => asset.id !== deletingId) });
    if (!saved) return;
    setShowConfirm(false);
    setDeletingId(null);
  };

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h1 className="page-title">Varlıklar</h1>
          <p className="page-subtitle">Envanter, stok seviyeleri ve varlık işlemleri</p>
        </div>
        {isEditor && (
          <Link to="/varlik/yeni" className="btn-primary self-start sm:self-auto">
            <Plus className="h-4 w-4" /> Yeni Varlık
          </Link>
        )}
      </div>

      <div className="card mb-5 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <label className="input-label">Arama</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input className="field pl-9" placeholder="Varlık adı veya seri no" value={query} onChange={(event) => setQuery(event.target.value)} />
            </div>
          </div>
          <div className="lg:col-span-3">
            <label className="input-label">Kategori</label>
            <select className="field" value={cat} onChange={(event) => setCat(event.target.value)}>
              <option value="">Tümü</option>
              {CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          <div className="lg:col-span-3">
            <label className="input-label">Durum</label>
            <select className="field" value={durum} onChange={(event) => setDurum(event.target.value)}>
              <option value="">Tümü</option>
              {STATUS_OPTIONS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </div>
          <div className="lg:col-span-2">
            <label className="input-label">Stok</label>
            <select className="field" value={stokFilter} onChange={(event) => setStokFilter(event.target.value)}>
              <option value="">Tümü</option>
              <option value="kritik">Kritik stok</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-3 lg:hidden">
        {assets.length === 0 ? (
          <div className="card py-12 text-center text-sm text-zinc-400">Eşleşen varlık bulunamadı</div>
        ) : assets.map((asset) => (
          <article key={asset.id} className="card p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 gap-3">
                <AssetThumbnail asset={asset} className="h-14 w-14 shrink-0" />
                <div className="min-w-0">
                  <p className="font-mono text-xs font-bold text-zinc-500">{asset.kod}</p>
                  <h2 className="mt-1 break-words font-bold text-zinc-950">{asset.ad}</h2>
                  <p className="mt-1 text-xs text-zinc-500">{asset.kategori}</p>
                </div>
              </div>
              <span className={`status-dot shrink-0 ${asset.durum === 'aktif' ? 'bg-emerald-50 text-emerald-700 before:bg-emerald-500' : asset.durum === 'bakımda' ? 'bg-amber-50 text-amber-700 before:bg-amber-500' : asset.durum === 'arızalı' ? 'bg-red-50 text-red-700 before:bg-red-500' : 'bg-zinc-100 text-zinc-600 before:bg-zinc-400'}`}>{asset.durum}</span>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 text-sm">
              <div className="min-w-0">
                <dt className="text-xs text-zinc-500">Konum</dt>
                <dd className="break-words font-medium text-zinc-800">{asset.konum || '—'}</dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs text-zinc-500">Zimmet</dt>
                <dd className="break-words font-medium text-zinc-800">{asset.zimmetSahibi || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Stok / Min. Stok</dt>
                <dd className={`mt-1 inline-flex rounded-full px-2.5 py-1 font-mono text-xs font-bold ${isCritical(asset) ? 'bg-red-50 text-red-700' : 'bg-zinc-100 text-zinc-700'}`}>{asset.stok} / {asset.minStok}</dd>
              </div>
            </dl>
            <div className="mt-4 border-t border-zinc-100 pt-3">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-zinc-500">İşlemler</p>
              {renderAssetActions(asset, true)}
            </div>
          </article>
        ))}
      </div>

      <div className="table-shell hidden lg:block">
        <table className="data-table min-w-[1020px]">
          <thead>
            <tr><th>Kod</th><th>Varlık Adı</th><th>Kategori</th><th>Konum</th><th>Zimmet</th><th className="text-right">Stok</th><th>Durum</th><th className="text-right">İşlemler</th></tr>
          </thead>
          <tbody>
            {assets.length === 0 ? (
              <tr><td colSpan="8" className="py-12 text-center text-zinc-400">Eşleşen varlık bulunamadı</td></tr>
            ) : assets.map((asset) => (
              <tr key={asset.id}>
                <td className="font-mono text-xs font-bold text-zinc-500">{asset.kod}</td>
                <td>
                  <div className="flex items-center gap-2.5">
                    <AssetThumbnail asset={asset} className="h-10 w-10 shrink-0" />
                    <span className="font-bold text-zinc-950">{asset.ad}</span>
                  </div>
                </td>
                <td className="text-zinc-600">{asset.kategori}</td>
                <td className="text-zinc-600">{asset.konum}</td>
                <td className="text-zinc-600">{asset.zimmetSahibi}</td>
                <td className="text-right">
                  <span className={`rounded-full px-2.5 py-1 font-mono text-xs font-bold ${isCritical(asset) ? 'bg-red-50 text-red-700' : 'bg-zinc-100 text-zinc-700'}`}>{asset.stok} / {asset.minStok}</span>
                </td>
                <td>
                  <span className={`status-dot ${asset.durum === 'aktif' ? 'bg-emerald-50 text-emerald-700 before:bg-emerald-500' : asset.durum === 'bakımda' ? 'bg-amber-50 text-amber-700 before:bg-amber-500' : asset.durum === 'arızalı' ? 'bg-red-50 text-red-700 before:bg-red-500' : 'bg-zinc-100 text-zinc-600 before:bg-zinc-400'}`}>{asset.durum}</span>
                </td>
                <td>
                  {renderAssetActions(asset)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isEditor && <AssetFormDialog
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingAsset(null);
          if (newAsset || editMode) navigate('/varliklar');
        }}
        onSave={handleSave}
        asset={editingAsset}
      />}
      {isEditor && <ConfirmDialog isOpen={showConfirm} onClose={() => setShowConfirm(false)} onConfirm={handleDelete} title="Varlığı Sil" message="Bu varlığı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz." confirmLabel="Evet, Sil" />}
    </div>
  );
}
