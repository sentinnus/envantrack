import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, CheckCircle2, ListChecks, X, Wrench, ClipboardList } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import AssetThumbnail from '../components/AssetThumbnail';
import {
  DEFAULT_CHECKLIST,
  normalizePeriod,
  periodLabel,
  periodDays,
  maintenanceStatus,
  formatDate,
  todayISO,
  uid
} from '../lib/format.js';

const FILTERS = [
  { id: 'all', label: 'Tümü' },
  { id: 'gecikmis', label: 'Geciken' },
  { id: 'yaklasan', label: 'Yaklaşan' },
  { id: 'haftalik', label: 'Haftalık' },
  { id: 'aylik', label: 'Aylık' }
];

function statusBadgeClass(kind) {
  if (kind === 'gecikmiş') return 'bg-red-50 text-red-700';
  if (kind === 'yaklaşıldı') return 'bg-amber-50 text-amber-700';
  if (kind === 'tamam') return 'bg-emerald-50 text-emerald-700';
  return 'bg-zinc-100 text-zinc-600';
}

export default function MaintenancePage() {
  const { db, isEditor, saveDb } = useAppContext();
  const [searchParams] = useSearchParams();
  const focusedAssetId = searchParams.get('varlik');
  const [filter, setFilter] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState('');
  const [plan, setPlan] = useState({ assetId: '', periyot: 'aylık', sonBakim: todayISO() });

  const assets = useMemo(() => db.assets || [], [db]);
  const checklists = db.checklists || {};
  const logs = useMemo(() => {
    const list = [...(db.maintenance || [])];
    list.sort((a, b) => String(b.tarih || '').localeCompare(String(a.tarih || '')));
    return list;
  }, [db]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!focusedAssetId) return;
    const timer = window.setTimeout(() => {
      document.getElementById(`maintenance-${focusedAssetId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [focusedAssetId]);

  const filtered = assets.filter((asset) => {
    const st = maintenanceStatus(asset);
    if (filter === 'gecikmis') return st.kind === 'gecikmiş';
    if (filter === 'yaklasan') return st.kind === 'yaklaşıldı';
    if (filter === 'haftalik') return normalizePeriod(asset.periyot) === 'haftalık';
    if (filter === 'aylik') return normalizePeriod(asset.periyot) === 'aylık';
    return true;
  });

  const toggleCheck = async (assetId, itemId) => {
    if (!isEditor) return;
    const current = checklists[assetId] || {};
    const nextForAsset = { ...current, [itemId]: !current[itemId] };
    const nextChecklists = { ...checklists, [assetId]: nextForAsset };
    await saveDb({ ...db, checklists: nextChecklists });
  };

  const handleComplete = async (asset) => {
    if (!isEditor) return;
    const today = todayISO();
    const checked = DEFAULT_CHECKLIST.filter((item) => (checklists[asset.id] || {})[item.id]);
    const note = checked.length
      ? `Kontrol listesi: ${checked.map((item) => item.label).join(', ')}`
      : 'Kontrol listesi işaretlenmeden tamamlandı';

    const nextAssets = (db.assets || []).map((a) => (
      a.id === asset.id ? { ...a, sonBakim: today, updatedAt: new Date().toISOString() } : a
    ));
    const nextMaintenance = [
      ...(db.maintenance || []),
      {
        id: uid(),
        assetId: asset.id,
        tarih: today,
        periyot: normalizePeriod(asset.periyot || 'aylık'),
        tamamlandi: true,
        notlar: note
      }
    ];
    const nextMovements = [
      ...(db.movements || []),
      {
        id: uid(),
        assetId: asset.id,
        tip: 'bakim',
        miktar: 0,
        tarih: today,
        aciklama: 'Rutin bakım tamamlandı',
        kullanici: 'Sistem'
      }
    ];
    const nextChecklists = { ...(db.checklists || {}) };
    delete nextChecklists[asset.id];

    const nextDb = {
      ...db,
      assets: nextAssets,
      maintenance: nextMaintenance,
      movements: nextMovements,
      checklists: nextChecklists
    };
    const saved = await saveDb(nextDb);
    if (!saved) return;

    const due = new Date();
    due.setDate(due.getDate() + periodDays(asset.periyot));
    setToast(`${asset.ad} bakımı tamamlandı. Sonraki bakım: ${formatDate(due.toISOString().slice(0, 10))}`);
  };

  const handleAddPlan = async (event) => {
    event.preventDefault();
    if (!plan.assetId || !isEditor) return;
    const nextAssets = (db.assets || []).map((a) => (
      a.id === plan.assetId
        ? {
            ...a,
            periyot: plan.periyot,
            sonBakim: plan.sonBakim || a.sonBakim,
            updatedAt: new Date().toISOString()
          }
        : a
    ));
    const saved = await saveDb({ ...db, assets: nextAssets });
    if (!saved) return;
    setShowAdd(false);
    setPlan({ assetId: '', periyot: 'aylık', sonBakim: todayISO() });
    setToast('Bakım planı kaydedildi.');
  };

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h1 className="page-title">Rutin Bakım Çizelgesi</h1>
          <p className="page-subtitle">Periyodik bakım takibi, kontrol listesi ve tamamlama</p>
        </div>
        {isEditor && (
          <button type="button" onClick={() => setShowAdd(true)} className="btn-primary self-start sm:self-auto">
            <Plus className="h-4 w-4" /> Yeni Bakım Planı
          </button>
        )}
      </div>

      {toast && (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {focusedAssetId && (
        <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-black text-amber-950">QR ile açılan bakım kaydı</p>
          <p className="mt-1 text-xs leading-5 text-amber-900">
            Taranan varlık bakım çizelgesinde işaretlendi ve ekrana odaklandı.
          </p>
        </div>
      )}

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {FILTERS.map((item) => {
          const count = assets.filter((asset) => {
            const st = maintenanceStatus(asset);
            if (item.id === 'gecikmis') return st.kind === 'gecikmiş';
            if (item.id === 'yaklasan') return st.kind === 'yaklaşıldı';
            if (item.id === 'haftalik') return normalizePeriod(asset.periyot) === 'haftalık';
            if (item.id === 'aylik') return normalizePeriod(asset.periyot) === 'aylık';
            return true;
          }).length;
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                active
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950'
              }`}
            >
              {item.label}
              <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${active ? 'bg-white/15 text-white' : 'bg-zinc-100 text-zinc-500'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="card flex min-h-[220px] flex-col items-center justify-center p-8 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-700">
            <Wrench className="h-5 w-5" />
          </div>
          <h2 className="text-base font-bold text-zinc-950">Bu filtrede bakım kaydı yok</h2>
          <p className="mt-1 text-sm text-zinc-500">Farklı bir filtre seçin veya yeni bakım planı ekleyin.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((asset) => {
            const st = maintenanceStatus(asset);
            const assetCheck = checklists[asset.id] || {};
            const doneCount = DEFAULT_CHECKLIST.filter((item) => assetCheck[item.id]).length;
            const progress = Math.round((doneCount / DEFAULT_CHECKLIST.length) * 100);
            const dueText = st.due ? formatDate(st.due.toISOString().slice(0, 10)) : '—';

            return (
              <div
                key={asset.id}
                id={`maintenance-${asset.id}`}
                className={`card scroll-mt-24 p-4 sm:p-5 ${focusedAssetId === asset.id ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-zinc-100' : ''}`}
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex items-center gap-3">
                      <AssetThumbnail asset={asset} className="h-14 w-14 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link to={`/varlik/${asset.id}`} className="text-base font-bold text-zinc-950 hover:underline">
                            {asset.ad}
                          </Link>
                          <span className="font-mono text-xs font-bold text-zinc-400">{asset.kod}</span>
                          <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusBadgeClass(st.kind)}`}>
                            {st.label}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-zinc-500">
                          {asset.kategori} · {asset.konum} · Zimmet: {asset.zimmetSahibi || '—'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-zinc-600">
                      <span>Son bakım: <b className="text-zinc-900">{formatDate(asset.sonBakim)}</b></span>
                      <span>Periyot: <b className="text-zinc-900">{periodLabel(asset.periyot)}</b></span>
                      <span>Sonraki bakım: <b className="text-zinc-900">{dueText}</b></span>
                    </div>

                    <div className="mt-4 rounded-xl border border-zinc-100 bg-zinc-50/70 p-3.5">
                      <div className="mb-2.5 flex items-center justify-between gap-3">
                        <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-zinc-500">
                          <ListChecks className="h-3.5 w-3.5" /> Kontrol Listesi
                        </span>
                        <span className="text-xs font-bold text-zinc-500">{doneCount}/{DEFAULT_CHECKLIST.length}</span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {DEFAULT_CHECKLIST.map((item) => {
                          const checked = Boolean(assetCheck[item.id]);
                          return (
                            <label
                              key={item.id}
                              className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition ${
                                checked
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                  : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleCheck(asset.id, item.id)}
                                disabled={!isEditor}
                                className="h-4 w-4 shrink-0 accent-emerald-600"
                              />
                              <span className="leading-5">{item.label}</span>
                            </label>
                          );
                        })}
                      </div>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-200">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-row items-center gap-3 lg:w-44 lg:flex-col lg:items-stretch">
                    {isEditor ? (
                      <button
                        type="button"
                        onClick={() => handleComplete(asset)}
                        className="btn-primary w-full whitespace-nowrap"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Bakımı Tamamla
                      </button>
                    ) : (
                      <p className="text-center text-xs text-zinc-500">Bakım işlemi için ekip girişi gerekir.</p>
                    )}
                    <p className="text-center text-[11px] leading-4 text-zinc-400">
                      {doneCount === DEFAULT_CHECKLIST.length
                        ? 'Tüm kontroller tamam'
                        : `${DEFAULT_CHECKLIST.length - doneCount} kontrol bekliyor`}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="card mt-6 p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-2 border-b border-zinc-100 pb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
            <ClipboardList className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-zinc-950">Son Bakım Kayıtları</h2>
            <p className="text-xs text-zinc-500">{logs.length} kayıt</p>
          </div>
        </div>
        {logs.length === 0 ? (
          <p className="py-6 text-center text-sm text-zinc-400">Henüz bakım kaydı yok.</p>
        ) : (
          <div className="space-y-2">
            {logs.slice(0, 15).map((log) => {
              const asset = assets.find((a) => a.id === log.assetId);
              return (
                <div key={log.id} className="flex flex-col gap-1 rounded-xl border border-zinc-100 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-zinc-900">{asset ? asset.ad : 'Silinmiş varlık'}</p>
                    <p className="mt-0.5 text-xs text-zinc-500">{log.notlar || '—'}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-xs text-zinc-500">
                    <span>{formatDate(log.tarih)}</span>
                    <span className={`rounded-full px-2 py-0.5 font-bold ${log.tamamlandi ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                      {log.tamamlandi ? 'Tamamlandı' : 'Bekliyor'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowAdd(false)} />
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-modal">
            <div className="mb-5 flex items-start gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
                <Plus className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-950">Yeni Bakım Planı</h3>
                <p className="text-sm text-zinc-500">Varlığın periyodunu ve son bakım tarihini belirleyin</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
            >
              <X className="h-4 w-4" />
            </button>
            <form onSubmit={handleAddPlan} className="space-y-4">
              <div>
                <label className="input-label">Varlık *</label>
                <select
                  className="field"
                  value={plan.assetId}
                  onChange={(event) => setPlan({ ...plan, assetId: event.target.value })}
                  required
                >
                  <option value="">Seçiniz</option>
                  {assets.map((asset) => (
                    <option key={asset.id} value={asset.id}>{asset.kod} - {asset.ad}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="input-label">Periyot</label>
                <select
                  className="field"
                  value={plan.periyot}
                  onChange={(event) => setPlan({ ...plan, periyot: event.target.value })}
                >
                  <option value="haftalık">Haftalık</option>
                  <option value="aylık">Aylık</option>
                </select>
              </div>
              <div>
                <label className="input-label">Son Bakım Tarihi</label>
                <input
                  type="date"
                  className="field"
                  value={plan.sonBakim}
                  onChange={(event) => setPlan({ ...plan, sonBakim: event.target.value })}
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowAdd(false)} className="btn-secondary">İptal</button>
                <button type="submit" className="btn-primary">Kaydet</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
